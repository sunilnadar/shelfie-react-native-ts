import { useState } from 'react';
import { Appearance, View, Text, Pressable, StyleSheet } from 'react-native';
import useUser from '../hooks/useUser';
import { Colors } from '../constants/Colors';
import { InterfaceStyle } from '../lib/types';
import Spacer from "../components/Spacer";

interface StyleRadioOption {
  label: string;
  id: InterfaceStyle;
}
const STYLEOPTIONS: StyleRadioOption[] = [
  { label: 'Dark', id: 'dark' },
  { label: 'Light', id: 'light' }
];

const Settings = () => {
  const user = useUser();
  const theme = Colors[user.colorStyle];

  const styles = StyleSheet.create({
    container: {
      backgroundColor: theme.background,
      alignItems: 'center',
      justifyContent: 'center',
      flex: 1,
      gap: 12
    },
    title: {
      color: theme.text,
      fontWeight: 'bold',
      fontSize: 18
    },
    radioRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'flex-start'
    },
    outerCircle: {
      height: 22,
      width: 22,
      borderRadius: 11,
      borderWidth: 2,
      borderColor: '#666',
      alignItems: 'center',
      justifyContent: 'center',
    },
    selectedOuter: { borderColor: '#007AFF' },
    innerCircle: {
      height: 12,
      width: 12,
      borderRadius: 6,
      backgroundColor: '#007AFF',
    },
    label: {
      color: theme.text,
      marginLeft: 10,
      fontSize: 16
    }
  });

  const [selectedStyle, setSelectedStyle] = useState<InterfaceStyle>(user.colorStyle);
  const handleThemeChange = (style: InterfaceStyle) => {
    setSelectedStyle(style);
    console.info('> Settings > Theme > ', style);
    user.setColorStyle(style);
    Appearance.setColorScheme(style === 'dark' ? 'light' : 'dark');
  };
  
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Choose Theme</Text>
      {STYLEOPTIONS.map((option) => {
        const isSelected = selectedStyle === option.id;
        return (
          <Pressable
            key={option.id}
            style={styles.radioRow}
            onPress={() => handleThemeChange(option.id)}
            accessibilityRole="radio"
            accessibilityState={{ checked: isSelected }}
          >
            <View style={[styles.outerCircle, isSelected && styles.selectedOuter]}>
              {isSelected && <View style={styles.innerCircle} />}
            </View>
            <Text style={styles.label}>{option.label}</Text>
          </Pressable>
        );
      })}
      <Spacer />
    </View>
  );
};

export default Settings;

