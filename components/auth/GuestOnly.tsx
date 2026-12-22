import { ReactNode, useEffect } from 'react';
import { useRouter } from 'expo-router';
import useUser from '../../hooks/useUser';
import ThemedLoader from '../ThemedLoader';

/** Keeps authenticated users out of guest-only routes while session state is resolved. */
const GuestOnly = ({ children }: { children: ReactNode }) => {
  const {user, authChecked} = useUser();
  const router = useRouter();

  useEffect(() => {
    console.info('> components > auth > GuestOnly > user >', user);
    if (user?.email) {
      router.replace('/profile');
    }
  }, [user, authChecked, router]);

  if (!authChecked || user) {
    return <ThemedLoader/>;
  }

  return children;
};

export default GuestOnly;