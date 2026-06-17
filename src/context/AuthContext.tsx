import React, { createContext, useContext, useEffect, useState } from "react";
import { 
  onAuthStateChanged, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut, 
  sendPasswordResetEmail,
  User,
  updateProfile
} from "firebase/auth";
import { doc, getDoc, setDoc, updateDoc } from "firebase/firestore";
import { auth, db } from "../firebase";
import { UserProfile, UserRole } from "../types";

interface AuthContextType {
  user: User | null;
  profile: UserProfile | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, name: string, phone?: string, state?: string) => Promise<void>;
  logout: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  updateRole: (newRole: UserRole) => Promise<void>;
  updateUserProfile: (name: string, phone: string, state: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        // Fetch or create user profile from firestore
        const docRef = doc(db, "users", currentUser.uid);
        let docSnap = await getDoc(docRef);

        if (!docSnap.exists()) {
          // Create a new client profile
          const initialProfile: UserProfile = {
            uid: currentUser.uid,
            email: currentUser.email || "",
            displayName: currentUser.displayName || "User",
            role: "client",
            createdAt: new Date().toISOString(),
          };
          await setDoc(docRef, initialProfile);
          setProfile(initialProfile);
        } else {
          setProfile(docSnap.data() as UserProfile);
        }
      } else {
        setProfile(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const login = async (email: string, password: string) => {
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } finally {
      setLoading(false);
    }
  };

  const register = async (email: string, password: string, name: string, phone?: string, state?: string) => {
    setLoading(true);
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const currentUser = userCredential.user;

      // Update auth profile displayname
      await updateProfile(currentUser, { displayName: name });

      // Create profile in firestore
      const initialProfile: UserProfile = {
        uid: currentUser.uid,
        email: email,
        displayName: name,
        role: "client",
        createdAt: new Date().toISOString(),
        phoneNumber: phone || "",
        state: state || "",
      };

      await setDoc(doc(db, "users", currentUser.uid), initialProfile);
      setProfile(initialProfile);
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    setLoading(true);
    try {
      await signOut(auth);
    } finally {
      setLoading(false);
    }
  };

  const resetPassword = async (email: string) => {
    await sendPasswordResetEmail(auth, email);
  };

  const updateRole = async (newRole: UserRole) => {
    if (!user) return;
    const docRef = doc(db, "users", user.uid);
    await updateDoc(docRef, { role: newRole });
    setProfile(prev => prev ? { ...prev, role: newRole } : null);
  };

  const updateUserProfile = async (name: string, phone: string, state: string) => {
    if (!user) return;
    
    // Update visual auth display name
    await updateProfile(user, { displayName: name });
    
    const docRef = doc(db, "users", user.uid);
    const updates = { displayName: name, phoneNumber: phone, state };
    await updateDoc(docRef, updates);
    setProfile(prev => prev ? { ...prev, ...updates } : null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        loading,
        login,
        register,
        logout,
        resetPassword,
        updateRole,
        updateUserProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
