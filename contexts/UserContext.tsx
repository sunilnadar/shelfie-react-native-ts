import { createContext, useEffect, useState, ReactNode } from 'react';
import { TypeUser } from '../lib/types';
import { APPWRITE_ACCOUNT } from '../lib/appwrite';
import {copyUserfromAccount} from '../helpers/accountHelper';
import { ID, AppwriteException } from 'react-native-appwrite';

interface UserContextType {
  user: TypeUser | null;
  setUser: (user: TypeUser) => void;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: (email: string) => Promise<void>;
  authChecked: boolean
}

export const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<TypeUser | null>(null);
  const [authChecked, setAuthhecked] = useState(false);

  const register = async (name = '', email = '', password = '') => {
    try {
      await APPWRITE_ACCOUNT.create({
        userId: ID.unique(),
        email,
        password,
        name
      });
    } catch (error) {
      // Appwrite returns code 409 or type 'user_already_exists'
      if (error.code === 409 || error.type === 'user_already_exists') {
        console.error('An account with this email already exists.');
      } else {
        throw new Error(`Signup failed: ${error.message} || Error Code: ${error.code}`);
      }
    }
  };
  const login = async (email = '', password = '') => {
    try {
      const session = await APPWRITE_ACCOUNT.createEmailPasswordSession({
        email,
        password
      });
      console.log("session data", session);
      const userAccount = await APPWRITE_ACCOUNT.get();
      console.log("user data", userAccount);
      setUser(copyUserfromAccount(userAccount));
    } catch (error) {
      if (error instanceof AppwriteException) {
        switch (error.type) {
          case 'user_invalid_credentials':
            throw new Error('Invalid email or password.');
          case 'user_blocked':
            throw new Error('Your account has been suspended.');
          case 'general_argument_invalid':
            throw new Error('Please enter a valid email address and password.');
          case 'general_rate_limit_exceeded':
            throw new Error('Too many login attempts. Please try again later.');
          case 'user_session_already_exists': {
            // Optional: delete current session and retry, or fetch current user
            console.warn(error.message);
            throw new Error('A session is already active.');
            //await logout();
          }
          default: {
            console.warn(`Error Type: ${error.type}, Message: ${error.message}`);
            throw new Error(error.message || 'Login failed. Please try again.');
          }
        }
      }
      // Fallback for network or unexpected errors
      // throw new Error('Network error. Check your internet connection.');
    }
  };
  const logout = async () => {
    try {
      await APPWRITE_ACCOUNT.deleteSession({
        sessionId: 'current'
      });
      console.info('Session deleted');
      setUser(null);
    } catch (error) {
      // Note: If no session exists, Appwrite throws a 401 ('general_unauthorized_scope')
      console.error('Logout error:', error.message);
    }
  };

  const getInitialUserValue = async () => {
    try {
      const userAccount = await APPWRITE_ACCOUNT.get();
      setUser(copyUserfromAccount(userAccount));
    } catch (error) {
      console.warn("Warn:", error.message);
      setUser(null);
    } finally {
      setAuthhecked(true);
    }
  };

  useEffect(()=> {
    const fetchUser = async() => {
      await getInitialUserValue();
    };
    fetchUser();
  }, []);

  const contextProperties = {
    user: user || null,
    setUser,
    login,
    register,
    logout,
    authChecked
  };

  return (
    <UserContext.Provider value={contextProperties}>
      {children}
    </UserContext.Provider>
  );
};