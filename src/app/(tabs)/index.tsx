import { router } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Button, Card, Chip, FAB, Paragraph, Title } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';

enum UserRole {
  VOLUNTEER = 'volunteer',
  USER = 'user'
}

enum HelpCategory {
  MEDICAL = 'medical',
  TRANSPORT = 'transport',
  GROCERIES = 'groceries',
  ELDERLY_CARE = 'elderly_care',
  TECH_SUPPORT = 'tech_support',
  EDUCATION = 'education'
}

// Mock data - in real app, this would come from your API/database
// Change this to UserRole.VOLUNTEER to see volunteer view
const mockUserRole: UserRole = UserRole.USER;
const mockNearbyVolunteers = [
  { id: '1', name: 'Priya Sharma', skills: ['Medical', 'Elderly Care'], distance: '0.5 km', rating: 4.8, isAvailable: true },
  { id: '2', name: 'Rajesh Kumar', skills: ['Transport', 'Groceries'], distance: '1.2 km', rating: 4.9, isAvailable: true },
  { id: '3', name: 'Anita Desai', skills: ['Education', 'Tech Support'], distance: '2.1 km', rating: 4.7, isAvailable: false },
];

const mockActiveRequests = [
  { id: '1', category: 'Medical', title: 'Need help with medicine pickup', location: 'Koramangala', timeAgo: '5 min ago', urgency: 'high' },
  { id: '2', category: 'Groceries', title: 'Weekly grocery shopping assistance', location: 'Indiranagar', timeAgo: '15 min ago', urgency: 'medium' },
  { id: '3', category: 'Transport', title: 'Hospital visit support needed', location: 'Whitefield', timeAgo: '30 min ago', urgency: 'high' },
];

export default function HomeScreen() {
  const [selectedCategories, setSelectedCategories] = useState<HelpCategory[]>([]);
  const [currentUserRole, setCurrentUserRole] = useState<UserRole>(mockUserRole);

  const toggleCategory = (category: HelpCategory) => {
    setSelectedCategories(prev => 
      prev.includes(category) 
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  const toggleUserRole = () => {
    setCurrentUserRole(prev => 
      prev === UserRole.USER ? UserRole.VOLUNTEER : UserRole.USER
    );
  };

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      'Medical': '#FF6B6B',
      'Transport': '#4ECDC4',
      'Groceries': '#45B7D1',
      'Elderly Care': '#96CEB4',
      'Tech Support': '#FFEAA7',
      'Education': '#DDA0DD'
    };
    return colors[category] || '#6C5CE7';
  };

  const getUrgencyColor = (urgency: string) => {
    return urgency === 'high' ? '#FF6B6B' : urgency === 'medium' ? '#FFB347' : '#90EE90';
  };

  if (currentUserRole === UserRole.VOLUNTEER) {
    return (
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          {/* Header */}
          <View style={styles.header}>
            <View>
              <Title style={styles.greeting}>Good Morning, Volunteer! 👋</Title>
              <Paragraph style={styles.subtitle}>Ready to make a difference today?</Paragraph>
            </View>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              <Button mode="outlined" onPress={toggleUserRole}>
                Switch to {currentUserRole === UserRole.VOLUNTEER ? 'User' : 'Volunteer'}
              </Button>
              <Button mode="outlined" onPress={() => router.push('/settings')}>
                Profile
              </Button>
            </View>
          </View>

          {/* Quick Stats */}
          <Card style={styles.statsCard}>
            <Card.Content>
              <View style={styles.statsRow}>
                <View style={styles.statItem}>
                  <Title>24</Title>
                  <Paragraph>People Helped</Paragraph>
                </View>
                <View style={styles.statItem}>
                  <Title>4.9</Title>
                  <Paragraph>Rating</Paragraph>
                </View>
                <View style={styles.statItem}>
                  <Title>12</Title>
                  <Paragraph>Hours This Week</Paragraph>
                </View>
              </View>
            </Card.Content>
          </Card>

          {/* Help Categories Filter */}
          <Card style={styles.card}>
            <Card.Content>
              <Title style={styles.cardTitle}>Your Skills</Title>
              <View style={styles.chipContainer}>
                {Object.values(HelpCategory).map((category) => (
                  <Chip
                    key={category}
                    selected={selectedCategories.includes(category)}
                    onPress={() => toggleCategory(category)}
                    style={[styles.chip, { backgroundColor: getCategoryColor(category.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())) }]}
                    textStyle={styles.chipText}
                  >
                    {category.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                  </Chip>
                ))}
              </View>
            </Card.Content>
          </Card>

          {/* Active Help Requests */}
          <Card style={styles.card}>
            <Card.Content>
              <Title style={styles.cardTitle}>Active Help Requests Near You</Title>
              {mockActiveRequests.map((request) => (
                <Card key={request.id} style={styles.requestCard}>
                  <Card.Content>
                    <View style={styles.requestHeader}>
                      <View style={styles.requestInfo}>
                        <Title style={styles.requestTitle}>{request.title}</Title>
                        <Paragraph>{request.location} • {request.timeAgo}</Paragraph>
                      </View>
                      <Chip 
                        style={[styles.urgencyChip, { backgroundColor: getUrgencyColor(request.urgency) }]}
                        textStyle={styles.urgencyText}
                      >
                        {request.urgency.toUpperCase()}
                      </Chip>
                    </View>
                    <View style={styles.requestActions}>
                      <Button mode="contained" style={styles.acceptButton}>
                        Accept Help Request
                      </Button>
                      <Button mode="outlined">
                        View Details
                      </Button>
                    </View>
                  </Card.Content>
                </Card>
              ))}
            </Card.Content>
          </Card>
        </ScrollView>

        <FAB
          icon="map"
          style={styles.fab}
          onPress={() => router.push('/explore')}
          label="View Map"
        />
      </SafeAreaView>
    );
  }

  // USER VIEW
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Title style={styles.greeting}>Hello! How can we help? 🤝</Title>
            <Paragraph style={styles.subtitle}>Connect with volunteers in Bangalore</Paragraph>
          </View>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            <Button mode="outlined" onPress={toggleUserRole}>
              Switch to {currentUserRole === UserRole.USER ? 'Volunteer' : 'User'}
            </Button>
            <Button mode="outlined" onPress={() => router.push('/settings')}>
              Profile
            </Button>
          </View>
        </View>

        {/* Quick Help Categories */}
        <Card style={styles.card}>
          <Card.Content>
            <Title style={styles.cardTitle}>What do you need help with?</Title>
            <View style={styles.chipContainer}>
              {Object.values(HelpCategory).map((category) => (
                <Chip
                  key={category}
                  onPress={() => console.log(`Selected ${category}`)}
                  style={[styles.chip, { backgroundColor: getCategoryColor(category.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())) }]}
                  textStyle={styles.chipText}
                >
                  {category.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                </Chip>
              ))}
            </View>
          </Card.Content>
        </Card>

        {/* Nearby Volunteers */}
        <Card style={styles.card}>
          <Card.Content>
            <Title style={styles.cardTitle}>Volunteers Near You</Title>
            {mockNearbyVolunteers.map((volunteer) => (
              <Card key={volunteer.id} style={styles.volunteerCard}>
                <Card.Content>
                  <View style={styles.volunteerHeader}>
                    <View style={styles.volunteerInfo}>
                      <Title style={styles.volunteerName}>{volunteer.name}</Title>
                      <Paragraph>⭐ {volunteer.rating} • {volunteer.distance}</Paragraph>
                      <View style={styles.skillsContainer}>
                        {volunteer.skills.map((skill, index) => (
                          <Chip key={index} style={styles.skillChip} textStyle={styles.skillText}>
                            {skill}
                          </Chip>
                        ))}
                      </View>
                    </View>
                    <Chip 
                      style={[
                        styles.availabilityChip, 
                        { backgroundColor: volunteer.isAvailable ? '#90EE90' : '#FFB347' }
                      ]}
                      textStyle={styles.availabilityText}
                    >
                      {volunteer.isAvailable ? 'Available' : 'Busy'}
                    </Chip>
                  </View>
                  <View style={styles.volunteerActions}>
                    <Button 
                      mode="contained" 
                      style={styles.connectButton}
                      disabled={!volunteer.isAvailable}
                    >
                      Request Help
                    </Button>
                    <Button mode="outlined">
                      View Profile
                    </Button>
                  </View>
                </Card.Content>
              </Card>
            ))}
          </Card.Content>
        </Card>

        {/* Emergency Help */}
        <Card style={[styles.card, styles.emergencyCard]}>
          <Card.Content>
            <Title style={[styles.cardTitle, styles.emergencyTitle]}>Need Immediate Help?</Title>
            <Paragraph style={styles.emergencyText}>
              For urgent assistance, tap the button below to notify nearby volunteers immediately.
            </Paragraph>
            <Button 
              mode="contained" 
              buttonColor="#FF6B6B"
              style={styles.emergencyButton}
              icon="alert-circle"
            >
              Emergency Help Request
            </Button>
          </Card.Content>
        </Card>
      </ScrollView>

      <FAB
        icon="map"
        style={styles.fab}
        onPress={() => router.push('/explore')}
        label="View Map"
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 80, // Space for FAB
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginTop: 4,
  },
  card: {
    marginBottom: 16,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#333',
  },
  statsCard: {
    marginBottom: 16,
    elevation: 2,
    backgroundColor: '#6200EE',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    marginRight: 8,
    marginBottom: 8,
  },
  chipText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  volunteerCard: {
    marginBottom: 12,
    backgroundColor: '#fff',
  },
  volunteerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  volunteerInfo: {
    flex: 1,
  },
  volunteerName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  skillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 8,
  },
  skillChip: {
    marginRight: 6,
    marginBottom: 4,
    backgroundColor: '#e3f2fd',
  },
  skillText: {
    fontSize: 12,
    color: '#1976d2',
  },
  availabilityChip: {
    alignSelf: 'flex-start',
  },
  availabilityText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  volunteerActions: {
    flexDirection: 'row',
    gap: 12,
  },
  connectButton: {
    flex: 1,
  },
  requestCard: {
    marginBottom: 12,
    backgroundColor: '#fff',
  },
  requestHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  requestInfo: {
    flex: 1,
  },
  requestTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  urgencyChip: {
    alignSelf: 'flex-start',
  },
  urgencyText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#fff',
  },
  requestActions: {
    flexDirection: 'row',
    gap: 12,
  },
  acceptButton: {
    flex: 1,
    backgroundColor: '#4CAF50',
  },
  emergencyCard: {
    backgroundColor: '#fff5f5',
    borderLeftWidth: 4,
    borderLeftColor: '#FF6B6B',
  },
  emergencyTitle: {
    color: '#FF6B6B',
  },
  emergencyText: {
    color: '#666',
    marginBottom: 12,
    lineHeight: 20,
  },
  emergencyButton: {
    backgroundColor: '#FF6B6B',
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
    backgroundColor: '#6200EE',
  },
});
