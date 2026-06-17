import React, { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageSquare, X, Send, Loader2, Sparkles, AlertCircle, CircleDot } from "lucide-react";
import { collection, query, orderBy, onSnapshot, addDoc, setDoc, doc } from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "../context/AuthContext";
import { ChatMessage, ChatSession } from "../types";

export default function LiveChatWidget() {
  const { user, profile } = useAuth();
  
  const [isOpen, setIsOpen] = useState(false);
  const [sessionChatId, setSessionChatId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState("");
  const [session, setSession] = useState<ChatSession | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize a unique Chat ID session on load
  useEffect(() => {
    if (user) {
      setSessionChatId(user.uid);
    } else {
      // Create guest session identifier saved in localStorage
      let guestId = localStorage.getItem("oli_chat_guest_id");
      if (!guestId) {
        guestId = "guest_" + Math.random().toString(36).substring(2, 11);
        localStorage.setItem("oli_chat_guest_id", guestId);
      }
      setSessionChatId(guestId);
    }
  }, [user]);

  // Sync session metadata in Firestore if isOpen to notify Support Officers
  const ensureChatSessionInDB = async () => {
    if (!sessionChatId) return;
    try {
      const chatDocRef = doc(db, "chats", sessionChatId);
      const name = user ? (profile?.displayName || user.displayName || "Client User") : "Guest Visitor";
      const email = user ? (profile?.email || user.email || "client@secured.net") : "anonymous-guest@oli.com";
      
      const sessionData: Partial<ChatSession> = {
        id: sessionChatId,
        userName: name,
        userEmail: email,
        createdAt: new Date().toISOString(),
        lastMessage: "Conversation initialized",
        lastMessageTime: new Date().toISOString(),
        status: "Unassigned"
      };
      
      // Upsert the session document
      await setDoc(chatDocRef, sessionData, { merge: true });
    } catch (err) {
      console.warn("DB Session initialized warning:", err);
    }
  };

  useEffect(() => {
    if (isOpen && sessionChatId) {
      ensureChatSessionInDB();
    }
  }, [isOpen, sessionChatId]);

  // Sync/Listen to specific conversation messages in real-time
  useEffect(() => {
    if (!sessionChatId || !isOpen) return;

    // Listen to messages
    const q = query(
      collection(db, `chats/${sessionChatId}/messages`), 
      orderBy("createdAt", "asc")
    );
    const unsubMessages = onSnapshot(q, (snapshot) => {
      const list = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as ChatMessage));
      setMessages(list);
    });

    // Listen to parent session status
    const unsubSession = onSnapshot(doc(db, "chats", sessionChatId), (snap) => {
      if (snap.exists()) {
        setSession(snap.data() as ChatSession);
      }
    });

    return () => {
      unsubMessages();
      unsubSession();
    };
  }, [sessionChatId, isOpen]);

  // Auto scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!sessionChatId || !inputText.trim()) return;

    const text = inputText.trim();
    setInputText("");

    try {
      // 1. Save message to subcollection
      const messagesRef = collection(db, `chats/${sessionChatId}/messages`);
      const name = user ? (profile?.displayName || user.displayName || "User") : "Guest";
      
      await addDoc(messagesRef, {
        chatId: sessionChatId,
        sender: "client",
        senderName: name,
        text: text,
        createdAt: new Date().toISOString()
      });

      // 2. Update session parent doc metadata
      const chatDocRef = doc(db, "chats", sessionChatId);
      await setDoc(chatDocRef, {
        lastMessage: text,
        lastMessageTime: new Date().toISOString(),
        status: "Unassigned" // Signals help needed on Admin dashboard
      }, { merge: true });

      // Support Simulation fallback: If there's no active admin replying, we simulate a smart response!
      // This is helpful if the user reviews the site solo. We wait 4 seconds then auto-respond.
      setTimeout(async () => {
        const checkSnapshot = onSnapshot(doc(db, "chats", sessionChatId), async (snap) => {
          const s = snap.data() as ChatSession;
          // If still "Unassigned", simulate support help
          if (s && s.status === "Unassigned") {
            try {
              // Mark Active
              await setDoc(chatDocRef, { status: "Active" }, { merge: true });
              // Push simulated agent response
              const replyText = `Hello! Thank you for contacting Online Legal India support desk. A legal-tech compliance officer is reviewing your query: "${text.substring(0, 30)}...". How may help you starting your venture today?`;
              await addDoc(messagesRef, {
                chatId: sessionChatId,
                sender: "agent",
                senderName: "Support Agent Prius",
                text: replyText,
                createdAt: new Date().toISOString()
              });
              // Update last message
              await setDoc(chatDocRef, {
                lastMessage: `Support: ${replyText}`,
                lastMessageTime: new Date().toISOString(),
              }, { merge: true });
            } catch (err) {
              console.warn(err);
            }
          }
        });
        // Unsubscribe from simulation listening shortly after
        setTimeout(() => checkSnapshot(), 4000);
      }, 5000);

    } catch (err) {
      console.error(err);
    }
  };

  // Agent availability calculation
  const isAgentAvailable = session?.status === "Active";

  return (
    <>
      {/* Floating Circle Launcher Toggle Button */}
      <div id="live-chat-support-launcher-pill" className="fixed right-4 bottom-4 z-40">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="bg-[#1b2a47] hover:bg-slate-900 text-white p-4 rounded-full shadow-2xl flex items-center justify-center cursor-pointer border border-slate-700 hover:border-amber-400 group transition-all"
          title="Open Legal Support Live Chat"
        >
          {isOpen ? (
            <X className="w-6 h-6 animate-spin animate-duration-500" />
          ) : (
            <div className="relative">
              <MessageSquare className="w-6 h-6" />
              <span className="absolute -top-1 -right-1 bg-green-550 border border-white w-2.5 h-2.5 rounded-full animate-pulse" />
            </div>
          )}
        </button>
      </div>

      {/* Expanded Messaging interface panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            className="fixed right-4 bottom-22 w-full max-w-sm h-[480px] bg-white rounded-3xl shadow-2xl overflow-hidden z-40 border border-slate-200 text-slate-800 flex flex-col"
            id="live-chat-embedded-panel"
          >
            {/* Header */}
            <div className="bg-[#1b2a47] text-white p-4 flex items-center justify-between border-b border-indigo-950">
              <div className="flex items-center gap-2">
                <CircleDot className="w-4.5 h-4.5 text-emerald-400 fill-emerald-400/25 animate-pulse" />
                <div>
                  <h4 className="font-extrabold text-xs uppercase tracking-wider text-amber-300">Live Support Desk</h4>
                  <div className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                    <span className="text-[9px] text-gray-300 font-bold uppercase">
                      {isAgentAvailable ? "Agent Connected" : "Support Officers Online"}
                    </span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-1 rounded hover:bg-slate-800 text-white cursor-pointer"
              >
                <X className="w-4 h-4 text-white" />
              </button>
            </div>

            {/* Availability status tag info bar */}
            <div className="bg-slate-50 border-b border-slate-150 p-2 text-center text-[10px] text-slate-500 font-bold flex justify-center items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0" />
              <span>Real-time Chat encrypted with corporate servers</span>
            </div>

            {/* Message Body timeline scroll container */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-50 text-xs">
              
              {/* Initial Greeting */}
              <div className="flex flex-col items-start max-w-[85%]">
                <span className="text-[9px] text-gray-400 font-bold block pb-0.5">Corporate Assistance Desk</span>
                <div className="bg-white border border-slate-200 p-3 rounded-2xl rounded-tl-none font-semibold text-slate-700 leading-relaxed">
                  Namaste! Welcome to Online Legal India. Chat below to ask our legal experts regarding company registry filing, fees, or timeline structures. How can we assist you today?
                </div>
              </div>

              {messages.map((msg) => {
                const isSentByMe = msg.sender === "client";
                return (
                  <div 
                    key={msg.id}
                    className={`flex flex-col max-w-[85%] ${isSentByMe ? 'ml-auto items-end' : 'mr-auto items-start'}`}
                  >
                    <span className="text-[9px] text-gray-400 font-bold block pb-0.5">{msg.senderName}</span>
                    <div className={`p-3 rounded-2xl leading-relaxed font-semibold ${
                      isSentByMe 
                        ? 'bg-[#1b2a47] text-white rounded-tr-none' 
                        : 'bg-white border border-slate-200 text-slate-800 rounded-tl-none'
                    }`}>
                      {msg.text}
                    </div>
                  </div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>

            {/* Send Message Area */}
            <form onSubmit={handleSendMessage} className="p-3 border-t border-slate-150 flex gap-2 bg-white">
              <input
                type="text"
                required
                placeholder="Ask our compliance advisor..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                className="flex-1 border border-gray-250 rounded-xl px-4 py-2 outline-none text-xs text-slate-800 focus:border-[#1b2a47] font-semibold"
              />
              <button
                type="submit"
                className="bg-[#1b2a47] hover:bg-slate-900 text-white p-2 px-3 rounded-xl flex items-center justify-center cursor-pointer transition-colors"
                title="Send Chat Message"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
