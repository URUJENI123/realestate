import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Platform,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { COLORS, SPACING, TYPOGRAPHY } from '../constants/theme';

interface HeaderProps {
  title: string;
  leftIcon?: keyof typeof MaterialIcons.glyphMap;
  rightIcon?: keyof typeof MaterialIcons.glyphMap;
  onLeftPress?: () => void;
  onRightPress?: () => void;
  showBack?: boolean;
}

export default function Header({
  title,
  leftIcon,
  rightIcon,
  onLeftPress,
  onRightPress,
  showBack = false,
}: HeaderProps) {
  const navigation = useNavigation();

  const handleLeftPress = () => {
    if (showBack) {
      navigation.goBack();
    } else if (onLeftPress) {
      onLeftPress();
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <TouchableOpacity
          style={styles.leftButton}
          onPress={handleLeftPress}
          disabled={!showBack && !leftIcon}
        >
          {showBack || leftIcon ? (
            <MaterialIcons
              name={showBack ? 'arrow-back' : (leftIcon || 'home')}
              size={24}
              color={COLORS.text}
            />
          ) : (
            <View style={styles.placeholder} />
          )}
        </TouchableOpacity>

        <Text style={styles.title}>{title}</Text>

        <TouchableOpacity
          style={styles.rightButton}
          onPress={onRightPress}
          disabled={!rightIcon}
        >
          {rightIcon ? (
            <MaterialIcons name={rightIcon} size={24} color={COLORS.text} />
          ) : (
            <View style={styles.placeholder} />
          )}
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: COLORS.white,
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING,
    paddingVertical: SPACING,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  leftButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  rightButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholder: {
    width: 24,
    height: 24,
  },
  title: {
    flex: 1,
    textAlign: 'center',
    fontSize: TYPOGRAPHY.heading2.fontSize,
    fontWeight: '600',
    color: COLORS.text,
  },
});
