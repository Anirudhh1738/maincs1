import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  projectId: "gen-lang-client-0729362428",
  appId: "1:878076421532:web:941901d4a393ccc72e5459",
  apiKey: "AIzaSyCs9MJ1TM-_-YFbgJO4emUWU_S1HetPpD8",
  authDomain: "gen-lang-client-0729362428.firebaseapp.com",
  storageBucket: "gen-lang-client-0729362428.firebasestorage.app",
  messagingSenderId: "878076421532",
};

// Initialize Firebase client
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);

// Use the specific firestoreDatabaseId from configuration
export const db = getFirestore(app, "ai-studio-1ff55dcd-d506-4007-9443-bb27617108c8");
