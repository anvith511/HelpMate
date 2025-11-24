import { Spacing } from '@/constants/theme';
import React from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { Text, Title } from 'react-native-paper';

interface LoadingSpinnerProps {
  size?: 'small' | 'large' | number;
  color?: string;
  text?: string;
  style?: any;
}

export function LoadingSpinner({
  size = 'large',
  color,
  text,
  style,
}: LoadingSpinnerProps) {
  return (
    <View style={[styles.container, style]}>
      <ActivityIndicator size={size} color={color} />
      {text && (
        <Text style={styles.text}>{text}</Text>
      )}
    </View>
  );
}

interface EmptyStateProps {
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
  action?: React.ReactNode;
  style?: any;
}

export function EmptyState({
  title,
  subtitle,
  icon,
  action,
  style,
}: EmptyStateProps) {
  return (
    <View style={[styles.emptyContainer, style]}>
      {icon && <View style={styles.emptyIcon}>{icon}</View>}
      <Title style={styles.emptyTitle}>{title}</Title>
      {subtitle && <Text style={styles.emptySubtitle}>{subtitle}</Text>}
      {action && <View style={styles.emptyAction}>{action}</View>}
    </View>
  );
}

interface ErrorStateProps {
  title: string;
  subtitle?: string;
  onRetry?: () => void;
  retryText?: string;
  style?: any;
}

export function ErrorState({
  title,
  subtitle,
  onRetry,
  retryText = 'Try Again',
  style,
}: ErrorStateProps) {
  return (
    <View style={[styles.errorContainer, style]}>
      <Text style={styles.errorEmoji}>⚠️</Text>
      <Title style={styles.errorTitle}>{title}</Title>
      {subtitle && <Text style={styles.errorSubtitle}>{subtitle}</Text>}
      {onRetry && (
        <View style={styles.errorAction}>
          {/* Add retry button here when needed */}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.lg,
  },
  text: {
    marginTop: Spacing.md,
    textAlign: 'center',
    opacity: 0.7,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.xl,
  },
  emptyIcon: {
    marginBottom: Spacing.lg,
  },
  emptyTitle: {
    textAlign: 'center',
    marginBottom: Spacing.sm,
    fontSize: 20,
    fontWeight: '600',
  },
  emptySubtitle: {
    textAlign: 'center',
    marginBottom: Spacing.lg,
    opacity: 0.7,
    lineHeight: 20,
  },
  emptyAction: {
    marginTop: Spacing.md,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.xl,
  },
  errorEmoji: {
    fontSize: 48,
    marginBottom: Spacing.lg,
  },
  errorTitle: {
    textAlign: 'center',
    marginBottom: Spacing.sm,
    fontSize: 18,
    fontWeight: '600',
  },
  errorSubtitle: {
    textAlign: 'center',
    marginBottom: Spacing.lg,
    opacity: 0.7,
    lineHeight: 20,
  },
  errorAction: {
    marginTop: Spacing.md,
  },
});