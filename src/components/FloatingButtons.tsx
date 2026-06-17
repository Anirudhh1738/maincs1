import { Phone, Mail, MessageSquare } from "lucide-react";

export default function FloatingButtons() {
  return (
    <div id="floating-interaction-buttons-utilities" className="pointer-events-none fixed inset-x-0 bottom-0 z-30 p-4 flex justify-between items-end">
      
      {/* Bottom Left: Phone + Email Floating Anchors */}
      <div id="floating-left-anchors" className="pointer-events-auto flex flex-col gap-3">
        {/* Phone Button */}
        <a
          href="tel:08069029400"
          className="bg-emerald-600 hover:bg-emerald-500 text-white p-3.5 rounded-full shadow-2xl flex items-center justify-center transform hover:scale-110 active:scale-95 transition-all animate-bounce animate-duration-1000"
          title="Call Customer Care Hotline"
          id="floating-phone-dial-anchor"
        >
          <Phone className="w-5 h-5 fill-white" />
        </a>

        {/* Email Button */}
        <a
          href="mailto:info@onlinelegalindia.com?subject=Business%20Compliance%20Inquiry"
          className="bg-blue-600 hover:bg-blue-500 text-white p-3.5 rounded-full shadow-2xl flex items-center justify-center transform hover:scale-110 active:scale-95 transition-all"
          title="Send Business Compliance Email Inquiry"
          id="floating-email-inquiry-anchor"
        >
          <Mail className="w-5 h-5" />
        </a>
      </div>

      {/* Bottom Right: WhatsApp Chat Floating Anchor */}
      <div id="floating-right-anchors" className="pointer-events-auto">
        <a
          href="https://wa.me/918069029400?text=I%20want%2520to%2520know%2520more%2520about%2520Company%2520Registration%2520and%2520Trademark%252520services"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-green-500 hover:bg-green-400 text-white p-4 rounded-full shadow-2xl flex items-center justify-center transform hover:scale-110 active:scale-95 transition-all text-xs"
          title="Chat instantly with CA/CS expert agent on WhatsApp"
          id="floating-whatsapp-chat-anchor"
        >
          <MessageSquare className="w-5 h-5 fill-white" />
        </a>
      </div>

    </div>
  );
}
