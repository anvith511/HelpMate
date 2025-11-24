import { Spacing } from '@/constants/theme';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { HelperText, TextInput as PaperTextInput } from 'react-native-paper';

interface TextInputProps {
  label?: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  mode?: 'flat' | 'outlined';
  disabled?: boolean;
  error?: boolean;
  errorText?: string;
  helperText?: string;
  secureTextEntry?: boolean;
  keyboardType?: 'default' | 'email-address' | 'numeric' | 'phone-pad' | 'url';
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
  autoComplete?: 
    | 'off'
    | 'name'
    | 'username'
    | 'password'
    | 'email'
    | 'tel'
    | 'street-address'
    | 'postal-code'
    | 'cc-number'
    | 'cc-exp'
    | 'cc-csc'
    | 'cc-exp-month'
    | 'cc-exp-year'
    | 'country-name'
    | 'birthdate-day'
    | 'birthdate-month'
    | 'birthdate-year'
    | 'birthdate-full'
    | 'additional-name'
    | 'address-line1'
    | 'address-line2'
    | 'address-line3'
    | 'family-name'
    | 'given-name'
    | 'honorific-prefix'
    | 'honorific-suffix'
    | 'organization'
    | 'url'
    | undefined;
  autoCorrect?: boolean;
  multiline?: boolean;
  numberOfLines?: number;
  maxLength?: number;
  left?: React.ReactNode;
  right?: React.ReactNode;
  style?: any;
  contentStyle?: any;
  outlineStyle?: any;
  accessibilityLabel?: string;
  testID?: string;
}

export function TextInput({
  label,
  value,
  onChangeText,
  placeholder,
  mode = 'outlined',
  disabled = false,
  error = false,
  errorText,
  helperText,
  secureTextEntry = false,
  keyboardType = 'default',
  autoCapitalize = 'sentences',
  autoComplete,
  autoCorrect = true,
  multiline = false,
  numberOfLines,
  maxLength,
  left,
  right,
  style,
  contentStyle,
  outlineStyle,
  accessibilityLabel,
  testID,
}: TextInputProps) {
  return (
    <View style={styles.container}>
      <PaperTextInput
        label={label}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        mode={mode}
        disabled={disabled}
        error={error}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        autoCapitalize={autoCapitalize}
        // autoComplete={autoComplete}
        autoCorrect={autoCorrect}
        multiline={multiline}
        numberOfLines={numberOfLines}
        maxLength={maxLength}
        left={left}
        right={right}
        style={[styles.input, style]}
        contentStyle={contentStyle}
        outlineStyle={outlineStyle}
        accessibilityLabel={accessibilityLabel}
        testID={testID}
      />
      {(errorText || helperText) && (
        <HelperText type={error ? 'error' : 'info'} visible={!!(errorText || helperText)}>
          {error ? errorText : helperText}
        </HelperText>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: Spacing.sm,
  },
  input: {
    // Add any default input styles here
  },
});