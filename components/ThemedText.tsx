import { Text } from "react-native";
import { Colors } from "../constants/Colors";
import useUser from "../hooks/useUser";

const ThemedText = ({ style = {}, title = false, ...props }) => {
  const user = useUser();
  const theme = Colors[user.colorStyle];
  const textColor = title ? theme.title : theme.text;

  return (
    <Text style={[style, { color: textColor }]} {...props} />
  );
};

export default ThemedText;