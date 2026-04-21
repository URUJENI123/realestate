import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { colors as COLORS, spacing as SPACING } from '../constants/theme';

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
              name={showBack ? 'arrow-back' : (leftIcon || 'home') as any}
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
            <MaterialIcons name={rightIcon as any} size={24} color={COLORS.text} />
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
    backgroundColor: COLORS.surface,
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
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
    fontSize: 20,
    fontWeight: '600',
    color: COLORS.text,
  },
});
