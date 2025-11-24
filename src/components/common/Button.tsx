import { BorderRadius, Spacing } from '@/constants/theme';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { ActivityIndicator, Button as PaperButton } from 'react-native-paper';

interface ButtonProps {
  mode?: 'text' | 'outlined' | 'contained' | 'elevated' | 'contained-tonal';
  onPress?: () => void;
  disabled?: boolean;
  loading?: boolean;
  children: React.ReactNode;
  style?: any;
  contentStyle?: any;
  labelStyle?: any;
  icon?: string;
  compact?: boolean;
  uppercase?: boolean;
  accessibilityLabel?: string;
  testID?: string;
}

export function Button({
  mode = 'contained',
  onPress,
  disabled = false,
  loading = false,
  children,
  style,
  contentStyle,
  labelStyle,
  icon,
  compact = false,
  uppercase = false,
  accessibilityLabel,
  testID,
}: ButtonProps) {
  return (
    <PaperButton
      mode={mode}
      onPress={loading ? undefined : onPress}
      disabled={disabled || loading}
      style={[styles.defaultStyle, style]}
      contentStyle={[styles.contentStyle, contentStyle]}
      labelStyle={labelStyle}
      icon={loading ? undefined : icon}
      compact={compact}
      uppercase={uppercase}
      accessibilityLabel={accessibilityLabel}
      testID={testID}
    >
      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="small" color="white" />
        </View>
      ) : (
        children
      )}
    </PaperButton>
  );
}

const styles = StyleSheet.create({
  defaultStyle: {
    borderRadius: BorderRadius.md,
  },
  contentStyle: {
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
});