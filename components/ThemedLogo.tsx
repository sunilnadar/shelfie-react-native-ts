import { Image, useColorScheme } from 'react-native';
// images
const LightLogo = require('../assets/img/logo_light.png');
const DarkLogo = require('../assets/img/logo_dark.png');

const ThemedLogo= ({ ...props}) => {
  const colorScheme = useColorScheme();
  const logoSource = colorScheme === 'dark' ? DarkLogo : LightLogo;
  
  return (
    <Image source={logoSource} {...props} />
  );
};

export default ThemedLogo;