import { TextInput, useColorScheme } from 'react-native';
import { Colors } from '../constants/Colors';

const ThemedTextInput = ({ style = {}, ...props }) => {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme === 'dark' ? 'dark' : 'light'];
  const inputStyle = {
    backgroundColor: theme.uiBackground,
    color: theme.text,
    padding: 20,
    borderRadius: 6
  };

  return (
    <TextInput
      style={[inputStyle, style]}
      {...props}
    />
  );

};
export default ThemedTextInput;