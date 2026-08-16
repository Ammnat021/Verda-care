import { createContext, useContext, useEffect, useState } from "react";
import {
  onAuthStateChanged, signInWithEmailAndPassword,
  createUserWithEmailAndPassword, updateProfile, signOut,
} from "firebase/auth";
import { auth } from "@/lib/firebase";

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(undefined);
  const [authOpen, setAuthOpen] = useState(false);

  useEffect(() => {
    return onAuthStateChanged(auth, (fbUser) => {
      setUser(fbUser ? { id: fbUser.uid, name: fbUser.displayName || fbUser.email, email: fbUser.email } : null);
    });
  }, []);

  const login = async (email, password) => {
    await signInWithEmailAndPassword(auth, email, password);
    setAuthOpen(false);
  };

  const register = async (name, email, password) => {
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(cred.user, { displayName: name });
    setUser({ id: cred.user.uid, name, email });
    setAuthOpen(false);
  };

  const logout = async () => { await signOut(auth); };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, authOpen, setAuthOpen }}>
      {children}
    </AuthContext.Provider>
  );
}