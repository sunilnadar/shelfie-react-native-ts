import { Image } from 'react-native';
import useUser from "../hooks/useUser";
// images
const LightLogo = require('../assets/img/logo_light.png');
const DarkLogo = require('../assets/img/logo_dark.png');

const ThemedLogo= ({ ...props}) => {
  const user = useUser();
  const logoSource = user.colorStyle === 'dark' ? DarkLogo : LightLogo;
  
  return (
    <Image source={logoSource} {...props} />
  );
};

export default ThemedLogo;