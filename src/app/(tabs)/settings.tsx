import React, { useState } from 'react';
import { View, ScrollView, StyleSheet, Alert } from 'react-native';
import { 
  List, 
  Switch, 
  Divider, 
  Title,
  Card,
  Button,
  Portal,
  Modal,
  Text
} from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Spacing, BorderRadius } from '@/constants/theme';

interface Settings {
  notifications: {
    push: boolean;
    email: boolean;
    sms: boolean;
    newRequests: boolean;
    messages: boolean;
    reviews: boolean;
  };
  privacy: {
    showLocation: boolean;
    showPhone: boolean;
    showEmail: boolean;
    publicProfile: boolean;
  };
  preferences: {
    darkMode: boolean;
    language: string;
    maxDistance: number;
  };
}

export default function SettingsScreen() {
  const [settings, setSettings] = useState<Settings>({
    notifications: {
      push: true,
      email: true,
      sms: false,
      newRequests: true,
      messages: true,
      reviews: true,
    },
    privacy: {
      showLocation: false,
      showPhone: false,
      showEmail: false,
      publicProfile: true,
    },
    preferences: {
      darkMode: false,
      language: 'English',
      maxDistance: 10,
    },
  });

  const [showAbout, setShowAbout] = useState(false);

  const updateSetting = (category: keyof Settings, key: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [key]: value,
      },
    }));
  };

  const handleSignOut = () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Sign Out', 
          style: 'destructive',
          onPress: () => {
            // Implement sign out logic
            Alert.alert('Signed Out', 'You have been signed out successfully.');
          },
        },
      ]
    );
  };

  const handleDeleteAccount = () => {
    Alert.alert(
      'Delete Account',
      'This action cannot be undone. All your data will be permanently deleted.',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive',
          onPress: () => {
            Alert.alert('Account Deleted', 'Your account has been deleted.');
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <Title style={styles.screenTitle}>Settings</Title>

        {/* Notifications Settings */}
        <Card style={styles.card}>
          <Card.Content>
            <Title style={styles.sectionTitle}>Notifications</Title>
            
            <List.Item
              title="Push Notifications"
              description="Receive notifications on your device"
              right={() => (
                <Switch
                  value={settings.notifications.push}
                  onValueChange={(value) => updateSetting('notifications', 'push', value)}
                />
              )}
            />
            
            <Divider />
            
            <List.Item
              title="Email Notifications"
              description="Receive notifications via email"
              right={() => (
                <Switch
                  value={settings.notifications.email}
                  onValueChange={(value) => updateSetting('notifications', 'email', value)}
                />
              )}
            />
            
            <Divider />
            
            <List.Item
              title="New Help Requests"
              description="Get notified about new requests in your area"
              right={() => (
                <Switch
                  value={settings.notifications.newRequests}
                  onValueChange={(value) => updateSetting('notifications', 'newRequests', value)}
                />
              )}
            />
            
            <Divider />
            
            <List.Item
              title="Messages"
              description="Get notified about new messages"
              right={() => (
                <Switch
                  value={settings.notifications.messages}
                  onValueChange={(value) => updateSetting('notifications', 'messages', value)}
                />
              )}
            />
          </Card.Content>
        </Card>

        {/* Privacy Settings */}
        <Card style={styles.card}>
          <Card.Content>
            <Title style={styles.sectionTitle}>Privacy</Title>
            
            <List.Item
              title="Show Location"
              description="Make your location visible to others"
              right={() => (
                <Switch
                  value={settings.privacy.showLocation}
                  onValueChange={(value) => updateSetting('privacy', 'showLocation', value)}
                />
              )}
            />
            
            <Divider />
            
            <List.Item
              title="Show Phone Number"
              description="Display phone number in your profile"
              right={() => (
                <Switch
                  value={settings.privacy.showPhone}
                  onValueChange={(value) => updateSetting('privacy', 'showPhone', value)}
                />
              )}
            />
            
            <Divider />
            
            <List.Item
              title="Public Profile"
              description="Make your profile visible to all users"
              right={() => (
                <Switch
                  value={settings.privacy.publicProfile}
                  onValueChange={(value) => updateSetting('privacy', 'publicProfile', value)}
                />
              )}
            />
          </Card.Content>
        </Card>

        {/* App Preferences */}
        <Card style={styles.card}>
          <Card.Content>
            <Title style={styles.sectionTitle}>Preferences</Title>
            
            <List.Item
              title="Dark Mode"
              description="Use dark theme"
              right={() => (
                <Switch
                  value={settings.preferences.darkMode}
                  onValueChange={(value) => updateSetting('preferences', 'darkMode', value)}
                />
              )}
            />
            
            <Divider />
            
            <List.Item
              title="Language"
              description={settings.preferences.language}
              left={(props) => <List.Icon {...props} icon="translate" />}
              onPress={() => Alert.alert('Coming Soon', 'Language selection will be available soon')}
            />
            
            <Divider />
            
            <List.Item
              title="Search Radius"
              description={`${settings.preferences.maxDistance} km`}
              left={(props) => <List.Icon {...props} icon="map-marker-radius" />}
              onPress={() => Alert.alert('Coming Soon', 'Distance settings will be available soon')}
            />
          </Card.Content>
        </Card>

        {/* Support & Info */}
        <Card style={styles.card}>
          <Card.Content>
            <Title style={styles.sectionTitle}>Support & Information</Title>
            
            <List.Item
              title="Help Center"
              description="Get help and support"
              left={(props) => <List.Icon {...props} icon="help-circle" />}
              onPress={() => Alert.alert('Help Center', 'Contact us at help@volunteerapp.com')}
            />
            
            <Divider />
            
            <List.Item
              title="About"
              description="App version and information"
              left={(props) => <List.Icon {...props} icon="information" />}
              onPress={() => setShowAbout(true)}
            />
            
            <Divider />
            
            <List.Item
              title="Terms of Service"
              description="Read our terms and conditions"
              left={(props) => <List.Icon {...props} icon="file-document" />}
              onPress={() => Alert.alert('Terms of Service', 'Terms will be displayed here')}
            />
            
            <Divider />
            
            <List.Item
              title="Privacy Policy"
              description="Read our privacy policy"
              left={(props) => <List.Icon {...props} icon="shield-account" />}
              onPress={() => Alert.alert('Privacy Policy', 'Privacy policy will be displayed here')}
            />
          </Card.Content>
        </Card>

        {/* Account Actions */}
        <Card style={styles.card}>
          <Card.Content>
            <Title style={styles.sectionTitle}>Account</Title>
            
            <List.Item
              title="Sign Out"
              description="Sign out of your account"
              left={(props) => <List.Icon {...props} icon="logout" />}
              onPress={handleSignOut}
            />
            
            <Divider />
            
            <List.Item
              title="Delete Account"
              description="Permanently delete your account"
              titleStyle={styles.dangerText}
              left={(props) => <List.Icon {...props} icon="delete" color="#F44336" />}
              onPress={handleDeleteAccount}
            />
          </Card.Content>
        </Card>
      </ScrollView>

      {/* About Modal */}
      <Portal>
        <Modal
          visible={showAbout}
          onDismiss={() => setShowAbout(false)}
          contentContainerStyle={styles.modalContent}
        >
          <Title style={styles.modalTitle}>About Volunteer Helper</Title>
          <Text style={styles.modalText}>
            Version: 1.0.0{'\n\n'}
            Volunteer Helper connects people who need assistance with volunteers 
            in their community. Together, we make our neighborhoods stronger and 
            more supportive.
          </Text>
          <Button
            mode="contained"
            onPress={() => setShowAbout(false)}
            style={styles.modalButton}
          >
            Close
          </Button>
        </Modal>
      </Portal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
    padding: Spacing.md,
  },
  screenTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: Spacing.lg,
    textAlign: 'center',
  },
  card: {
    marginBottom: Spacing.md,
    borderRadius: BorderRadius.lg,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: Spacing.sm,
  },
  dangerText: {
    color: '#F44336',
  },
  modalContent: {
    backgroundColor: 'white',
    padding: Spacing.lg,
    margin: Spacing.lg,
    borderRadius: BorderRadius.lg,
  },
  modalTitle: {
    textAlign: 'center',
    marginBottom: Spacing.md,
  },
  modalText: {
    lineHeight: 22,
    marginBottom: Spacing.lg,
  },
  modalButton: {
    marginTop: Spacing.sm,
  },
});