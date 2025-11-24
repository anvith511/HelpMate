import { BorderRadius, Shadows, Spacing } from '@/constants/theme';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Card as PaperCard, Paragraph, Title } from 'react-native-paper';

interface CardProps {
  children: React.ReactNode;
  style?: any;
  contentStyle?: any;
  elevation?: number;
  mode?: 'elevated' | 'outlined' | 'contained';
  onPress?: () => void;
  onLongPress?: () => void;
  disabled?: boolean;
  accessibilityLabel?: string;
  testID?: string;
}

export function Card({
  children,
  style,
  contentStyle,
  elevation = 2,
  mode = 'elevated',
  onPress,
  onLongPress,
  disabled = false,
  accessibilityLabel,
  testID,
}: CardProps) {
  return (
    <PaperCard
      style={[styles.card, style]}
      contentStyle={[styles.content, contentStyle]}
      elevation={elevation}
      mode={mode}
      onPress={onPress}
      onLongPress={onLongPress}
      disabled={disabled}
      accessibilityLabel={accessibilityLabel}
      testID={testID}
    >
      {children}
    </PaperCard>
  );
}

interface CardHeaderProps {
  title: string;
  subtitle?: string;
  left?: React.ReactNode;
  right?: React.ReactNode;
  style?: any;
}

export function CardHeader({ title, subtitle, left, right, style }: CardHeaderProps) {
  return (
    <View style={[styles.header, style]}>
      {left && <View style={styles.headerLeft}>{left}</View>}
      <View style={styles.headerContent}>
        <Title style={styles.headerTitle}>{title}</Title>
        {subtitle && <Paragraph style={styles.headerSubtitle}>{subtitle}</Paragraph>}
      </View>
      {right && <View style={styles.headerRight}>{right}</View>}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.md,
    ...Shadows.medium,
  },
  content: {
    padding: Spacing.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingBottom: Spacing.sm,
  },
  headerLeft: {
    marginRight: Spacing.md,
  },
  headerContent: {
    flex: 1,
  },
  headerRight: {
    marginLeft: Spacing.md,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  headerSubtitle: {
    fontSize: 14,
    opacity: 0.7,
    marginTop: 2,
  },
});