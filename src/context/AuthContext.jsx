import React, { createContext, useState, useEffect, useContext } from 'react';
import { auth } from '../services/firebase';
import { onAuthStateChanged, signOut as firebaseSignOut } from 'firebase/auth';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!auth) {
      setLoading(false);
      return;
    }
    try {
      const unsubscribe = onAuthStateChanged(auth, (user) => {
        setUser(user);
        setLoading(false);
      }, (err) => {
        console.error("onAuthStateChanged error:", err);
        setError(err);
        setLoading(false);
      });

      return unsubscribe;
    } catch (err) {
      console.error("Auth initialization failed:", err);
      setError(err);
      setLoading(false);
    }
  }, []);

  const logout = () => {
    return auth ? firebaseSignOut(auth) : Promise.resolve();
  };

  return (
    <AuthContext.Provider value={{ user, loading, logout, error }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};
