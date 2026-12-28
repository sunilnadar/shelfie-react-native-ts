import { createContext, useEffect, useState, ReactNode } from 'react';
import { Appearance, useColorScheme } from "react-native";
import { InterfaceStyle, TypeUser } from '../lib/types';
import { APPWRITE_ACCOUNT } from '../lib/appwrite';
import {copyUserfromAccount} from '../helpers/dtHelper';
import { ID, AppwriteException } from 'react-native-appwrite';

/** Authentication state and actions made available to the app through UserProvider. */
interface UserContextType {
  user: TypeUser | null;
  setUser: (user: TypeUser) => void;
  /** Starts a session and loads the corresponding Appwrite account. */
  login: (email: string, password: string) => Promise<void>;
  /** Creates an account without starting a session. */
  register: (name: string, email: string, password: string) => Promise<void>;
  /** Deletes the current Appwrite session and clears the local user. */
  logout: (email: string) => Promise<void>;
  /** Becomes true after the initial persisted-session lookup completes. */
  authChecked: boolean,
  colorStyle: InterfaceStyle,
  setColorStyle: (colorStyle: InterfaceStyle) => void
}

/** Undefined until the component is rendered beneath UserProvider. */
export const UserContext = createContext<UserContextType | undefined>(undefined);

/** Restores the current Appwrite session once, then provides auth state and actions. */
export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<TypeUser | null>(null);
  const [authChecked, setAuthhecked] = useState(false);
  const [colorStyle, setColorStyle] = useState<InterfaceStyle>(useColorScheme() || 'light');
  Appearance.setColorScheme(colorStyle === 'dark' ? 'light' : 'dark');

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
        console.warn(`> contexts > UserContext > UserProvider > register > An account with this email already exists.`);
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
      console.info(`> contexts > UserContext > UserProvider > login > session data > ${JSON.stringify(session, null, 2)}`);
      const userAccount = await APPWRITE_ACCOUNT.get();
      console.info(`> contexts > UserContext > UserProvider > login > userAccount data > ${JSON.stringify(userAccount, null, 2)}`);
      setUser(copyUserfromAccount(userAccount));
    } catch (error) {
      if (error instanceof AppwriteException) {
        switch (error.type) {
          case 'user_invalid_credentials':
          case 'user_blocked':
          case 'general_argument_invalid':
          case 'general_rate_limit_exceeded':
          case 'user_session_already_exists':
            throw new Error(`Login Failed >> ${error.type} >> ${error.message}`);
          default: {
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
      console.warn(`> contexts > UserContext > UserProvider > logout > Session deleted`);
      setUser(null);
    } catch (error) {
      // Note: If no session exists, Appwrite throws a 401 ('general_unauthorized_scope')
      console.error('Logout error:', error.message);
    }
  };

  // Resolve the persisted session before auth guards choose which routes to show.
  const getInitialUserValue = async () => {
    try {
      const userAccount = await APPWRITE_ACCOUNT.get();
      console.info(`> contexts > UserContext > UserProvider > getInitialUserValue > ${JSON.stringify(userAccount, null, 2)}`);
      setUser(copyUserfromAccount(userAccount));
    } catch (error) {
      console.warn(`> contexts > UserContext > UserProvider > getInitialUserValue > ${error.message}`);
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
    authChecked,
    colorStyle,
    setColorStyle
  };

  return (
    <UserContext.Provider value={contextProperties}>
      {children}
    </UserContext.Provider>
  );
};