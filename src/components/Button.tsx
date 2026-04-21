import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  GestureResponderEvent,
  ViewStyle,
  TextStyle,
  ActivityIndicator,
} from 'react-native';
import { colors as COLORS, spacing as SPACING } from '../constants/theme';

interface ButtonProps {
  title: string;
  onPress?: (event: GestureResponderEvent) => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  style?: ViewStyle | ViewStyle[];
  textStyle?: TextStyle | TextStyle[];
  fullWidth?: boolean;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
  loading?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  disabled = false,
  style,
  textStyle,
  fullWidth = false,
  iconLeft,
  iconRight,
  loading = false,
}) => {
  const getButtonStyle = () => {
    const baseStyle: ViewStyle = {
      borderRadius: SPACING.md,
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'row',
      paddingHorizontal: SPACING.md,
      ...(fullWidth && { flex: 1 }),
    };

    const variantStyles: { [key: string]: ViewStyle } = {
      primary: {
        backgroundColor: COLORS.primary,
        borderWidth: 0,
      },
      secondary: {
        backgroundColor: COLORS.secondary,
        borderWidth: 0,
      },
      outline: {
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor: COLORS.primary,
      },
      ghost: {
        backgroundColor: 'transparent',
        borderWidth: 0,
      },
    };

    const sizeStyles: { [key: string]: ViewStyle } = {
      sm: {
        paddingVertical: SPACING.sm,
        minHeight: 36,
      },
      md: {
        paddingVertical: SPACING.md,
        minHeight: 44,
      },
      lg: {
        paddingVertical: SPACING.lg,
        minHeight: 52,
      },
    };

    return [baseStyle, variantStyles[variant], sizeStyles[size], disabled && styles.disabled, style];
  };

  const getTextStyle = () => {
    const baseStyle: TextStyle = {
      fontWeight: '600',
      textAlign: 'center',
    };

    const sizeStyles: { [key: string]: TextStyle } = {
      sm: {
        fontSize: 14,
      },
      md: {
        fontSize: 16,
      },
      lg: {
        fontSize: 18,
      },
    };

    const variantStyles: { [key: string]: TextStyle } = {
      primary: {
        color: 'white',
      },
      secondary: {
        color: COLORS.primary,
      },
      outline: {
        color: COLORS.primary,
      },
      ghost: {
        color: COLORS.text,
      },
    };

    return [
      baseStyle,
      sizeStyles[size],
      variantStyles[variant],
      disabled && styles.disabledText,
      textStyle,
    ];
  };

  return (
    <TouchableOpacity
      style={getButtonStyle()}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
    >
      {loading ? (
        <ActivityIndicator color="white" size="small" />
      ) : (
        <>
          {iconLeft}
          <Text style={getTextStyle()}>{title}</Text>
          {iconRight}
        </>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  disabled: {
    opacity: 0.5,
  },
  disabledText: {
    color: COLORS.textSecondary,
  },
});

export { Button };
export default Button;

