import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react';

import {
  decodeUserIdFromToken,
  getUserById,
  loginUser,
  registerUser,
} from '../services/authService';
import {
  setAuthTokenProvider,
  setUnauthorizedHandler,
} from '../services/apiClient';
import { storage } from '../utils/storage';

export const AuthContext = createContext(undefined);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(storage.getToken());
  const [user, setUser] = useState(null);
  const [isLoadingSession, setIsLoadingSession] = useState(true);

  useEffect(() => {
    setAuthTokenProvider(() => storage.getToken());

    setUnauthorizedHandler(() => {
      storage.clearToken();
      setToken(null);
      setUser(null);
    });
  }, []);

  useEffect(() => {
    async function restoreSession(currentToken) {
      const userId = decodeUserIdFromToken(currentToken);

      if (!userId) {
        storage.clearToken();
        setToken(null);
        setUser(null);
        setIsLoadingSession(false);
        return;
      }

      try {
        const profile = await getUserById(userId);
        setUser(profile);
      } catch {
        storage.clearToken();
        setToken(null);
        setUser(null);
      } finally {
        setIsLoadingSession(false);
      }
    }

    if (!token) {
      setIsLoadingSession(false);
      return;
    }

    void restoreSession(token);
  }, [token]);

  const login = useCallback(async (payload) => {
    const response = await loginUser(payload);
    const accessToken = response.access_token;

    storage.setToken(accessToken);
    setToken(accessToken);

    const userId = decodeUserIdFromToken(accessToken);

    if (!userId) {
      storage.clearToken();
      setToken(null);
      throw new Error('Could not read the user session from token');
    }

    const profile = await getUserById(userId);
    setUser(profile);

    return profile;
  }, []);

  const register = useCallback(async (payload) => {
    return registerUser(payload);
  }, []);

  const logout = useCallback(() => {
    storage.clearToken();
    setToken(null);
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      token,
      user,
      isLoadingSession,
      login,
      register,
      logout,
    }),
    [isLoadingSession, login, logout, register, token, user],
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
