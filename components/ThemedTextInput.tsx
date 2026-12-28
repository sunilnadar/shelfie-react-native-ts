import { TextInput } from 'react-native';
import { Colors } from '../constants/Colors';
import useUser from "../hooks/useUser";

const ThemedTextInput = ({ style = {}, ...props }) => {
  const user = useUser();
  const theme = Colors[user.colorStyle];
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