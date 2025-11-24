import { Spacing } from '@/constants/theme';
import { Button, Card, TextInput } from '@/src/components/common';
import { useAuth } from '@/src/providers/AuthProvider';
import { Link, router } from 'expo-router';
import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, View } from 'react-native';
import {
  Divider,
  TextInput as PaperTextInput,
  Paragraph,
  RadioButton,
  SegmentedButtons,
  Text,
  Title
} from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';

type UserRole = 'VOLUNTEER' | 'USER';

export default function SignUpScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [role, setRole] = useState<UserRole>('USER');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  
  const { signUp, isLoading } = useAuth();

  const validateForm = () => {
    if (!firstName.trim()) {
      Alert.alert('Validation Error', 'First name is required');
      return false;
    }
    if (!lastName.trim()) {
      Alert.alert('Validation Error', 'Last name is required');
      return false;
    }
    if (!email.trim()) {
      Alert.alert('Validation Error', 'Email is required');
      return false;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      Alert.alert('Validation Error', 'Please enter a valid email address');
      return false;
    }
    if (password.length < 8) {
      Alert.alert('Validation Error', 'Password must be at least 8 characters long');
      return false;
    }
    if (password !== confirmPassword) {
      Alert.alert('Validation Error', 'Passwords do not match');
      return false;
    }
    if (!acceptedTerms) {
      Alert.alert('Validation Error', 'Please accept the terms and conditions');
      return false;
    }
    return true;
  };

  const handleSignUp = async () => {
    if (!validateForm()) return;

    try {
      await signUp(email.trim(), password, role);
      router.replace('/(tabs)');
    } catch (error) {
      Alert.alert('Sign Up Failed', 'Please try again or contact support if the problem persists');
    }
  };

  const roleOptions = [
    { value: 'USER', label: 'I need help' },
    { value: 'VOLUNTEER', label: 'I want to help' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Title style={styles.title}>Join Our Community</Title>
          <Paragraph style={styles.subtitle}>
            Connect with volunteers and make a difference in your community
          </Paragraph>
        </View>

        <Card style={styles.formCard}>
          {/* Role Selection */}
          <View style={styles.roleSection}>
            <Text style={styles.sectionTitle}>I am signing up because:</Text>
            <SegmentedButtons
              value={role}
              onValueChange={(value) => setRole(value as UserRole)}
              buttons={roleOptions}
              style={styles.roleButtons}
            />
            <Paragraph style={styles.roleDescription}>
              {role === 'VOLUNTEER' 
                ? '🌟 Help others in your community by offering your skills and time'
                : '🙋‍♀️ Get help from volunteers in your area when you need it'
              }
            </Paragraph>
          </View>

          <Divider style={styles.divider} />

          {/* Personal Information */}
          <View style={styles.formSection}>
            <Text style={styles.sectionTitle}>Personal Information</Text>
            
            <View style={styles.nameRow}>
              <TextInput
                label="First Name"
                value={firstName}
                onChangeText={setFirstName}
                style={[styles.input, styles.nameInput]}
                disabled={isLoading}
                autoCapitalize="words"
                                left={<PaperTextInput.Icon icon="account" />}
              />
              <TextInput
                label="Last Name"
                value={lastName}
                onChangeText={setLastName}
                style={[styles.input, styles.nameInput]}
                disabled={isLoading}
                autoCapitalize="words"
              />
            </View>

            <TextInput
              label="Email"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              disabled={isLoading}
              left={<PaperTextInput.Icon icon="email" />}
            />

            <TextInput
              label="Password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
              disabled={isLoading}
              helperText="Minimum 8 characters"
              left={<PaperTextInput.Icon icon="lock" />}
              right={
                <PaperTextInput.Icon
                  icon={showPassword ? "eye-off" : "eye"}
                  onPress={() => setShowPassword(!showPassword)}
                />
              }
            />

            <TextInput
              label="Confirm Password"
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              secureTextEntry={!showConfirmPassword}
              disabled={isLoading}
              error={confirmPassword !== '' && password !== confirmPassword}
              errorText={confirmPassword !== '' && password !== confirmPassword ? "Passwords don't match" : undefined}
              left={<PaperTextInput.Icon icon="lock-check" />}
              right={
                <PaperTextInput.Icon
                  icon={showConfirmPassword ? "eye-off" : "eye"}
                  onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                />
              }
            />
          </View>

          {/* Terms and Conditions */}
          <View style={styles.termsSection}>
            <View style={styles.termsRow}>
              <RadioButton
                value="accepted"
                status={acceptedTerms ? 'checked' : 'unchecked'}
                onPress={() => setAcceptedTerms(!acceptedTerms)}
                disabled={isLoading}
              />
              <Text style={styles.termsText}>
                I agree to the{' '}
                <Text style={styles.linkText}>Terms of Service</Text>
                {' '}and{' '}
                <Text style={styles.linkText}>Privacy Policy</Text>
              </Text>
            </View>
          </View>

          <Button
            mode="contained"
            onPress={handleSignUp}
            loading={isLoading}
            disabled={!firstName || !lastName || !email || !password || !confirmPassword || !acceptedTerms}
            style={styles.signUpButton}
          >
            Create Account
          </Button>
        </Card>

        <Divider style={styles.divider} />

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Already have an account?{' '}
          </Text>
          <Link href="./sign-in" asChild>
            <Button mode="text" compact>
              Sign In
            </Button>
          </Link>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    padding: Spacing.md,
  },
  header: {
    alignItems: 'center',
    marginBottom: Spacing.xl,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: Spacing.sm,
  },
  subtitle: {
    textAlign: 'center',
    opacity: 0.7,
    lineHeight: 20,
  },
  formCard: {
    marginBottom: Spacing.lg,
  },
  roleSection: {
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: Spacing.md,
  },
  roleButtons: {
    marginBottom: Spacing.sm,
  },
  roleDescription: {
    fontSize: 14,
    opacity: 0.8,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  divider: {
    marginVertical: Spacing.lg,
  },
  formSection: {
    marginBottom: Spacing.lg,
  },
  nameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: Spacing.md,
  },
  input: {
    marginBottom: Spacing.md,
  },
  nameInput: {
    flex: 1,
  },
  termsSection: {
    marginBottom: Spacing.lg,
  },
  termsRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingRight: Spacing.md,
  },
  termsText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
    marginTop: 8,
  },
  linkText: {
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
  signUpButton: {
    marginTop: Spacing.sm,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  footerText: {
    opacity: 0.7,
  },
});