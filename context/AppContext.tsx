import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, UserRole } from '../types';
import { api } from '../services/api';

interface AppContextType {
  user: User | null;
  isLoading: boolean;
  isWalletConnected: boolean;
  walletAddress: string | null;
  connectWallet: () => Promise<void>;
  disconnectWallet: () => void;
  refreshUser: () => Promise<void>;
  login: (email: string, role: UserRole) => Promise<void>;
  register: (email: string, role: UserRole) => Promise<void>;
  logout: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

interface AppProviderProps {
  children: ReactNode;
}

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isWalletConnected, setIsWalletConnected] = useState(false);
  const [walletAddress, setWalletAddress] = useState<string | null>(null);

  useEffect(() => {
    refreshUser();
  }, []);

  const refreshUser = async () => {
    try {
      setIsLoading(true);
      const userData = await api.user.getProfile();
      setUser(userData);
      
      // Auto-connect wallet if user has one stored (mock convenience)
      if (userData?.walletAddress) {
          setIsWalletConnected(true);
          setWalletAddress(userData.walletAddress);
      }
    } catch (error) {
      console.error("Failed to fetch user", error);
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (email: string, role: UserRole) => {
    setIsLoading(true);
    try {
        const user = await api.auth.login(email, role);
        setUser(user);
    } finally {
        setIsLoading(false);
    }
  };

  const register = async (email: string, role: UserRole) => {
    setIsLoading(true);
    try {
        const user = await api.auth.register(email, role);
        setUser(user);
    } finally {
        setIsLoading(false);
    }
  };

  const logout = () => {
    api.auth.logout();
    setUser(null);
    disconnectWallet();
  };

  const connectWallet = async () => {
    // Mocking Nami/Lace wallet connection
    // In prod: await window.cardano.nami.enable();
    setIsLoading(true);
    setTimeout(() => {
      setIsWalletConnected(true);
      setWalletAddress('addr1qx...8s4k9'); // Mock address
      setIsLoading(false);
    }, 1000);
  };

  const disconnectWallet = () => {
    setIsWalletConnected(false);
    setWalletAddress(null);
  };

  return (
    <AppContext.Provider value={{ 
      user, 
      isLoading, 
      isWalletConnected, 
      walletAddress, 
      connectWallet, 
      disconnectWallet,
      refreshUser,
      login,
      register,
      logout
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within AppProvider");
  return context;
};