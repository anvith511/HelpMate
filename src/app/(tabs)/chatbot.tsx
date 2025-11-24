import React, { useState, useRef, useEffect } from 'react';
import { View, ScrollView, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { 
  Text, 
  Title, 
  Card,
  Button,
  Chip,
  Divider
} from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TextInput } from '@/src/components/common';
import { Spacing, BorderRadius } from '@/constants/theme';

interface ChatMessage {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

interface QuickAction {
  id: string;
  label: string;
  prompt: string;
  icon: string;
}

export default function ChatbotScreen() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      text: 'Hello! I\'m your volunteer assistant. I can help you find volunteers, understand how the app works, or answer questions about volunteering in your community. How can I help you today?',
      isUser: false,
      timestamp: new Date(),
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollViewRef = useRef<ScrollView>(null);

  const quickActions: QuickAction[] = [
    {
      id: '1',
      label: 'Find Volunteers',
      prompt: 'I need help finding volunteers in my area',
      icon: '🔍',
    },
    {
      id: '2',
      label: 'How It Works',
      prompt: 'How does this app work?',
      icon: '❓',
    },
    {
      id: '3',
      label: 'Safety Tips',
      prompt: 'What safety measures should I take?',
      icon: '🛡️',
    },
    {
      id: '4',
      label: 'Volunteer Guide',
      prompt: 'How can I become a volunteer?',
      icon: '🌟',
    },
  ];

  const botResponses: Record<string, string> = {
    'find volunteers': 'To find volunteers in your area:\n\n1. Go to the Maps tab\n2. Use the search filters to select the type of help you need\n3. View available volunteers on the map\n4. Tap on a volunteer marker to see their profile\n5. Tap "Request Help" to create a help request\n\nWould you like me to explain any of these steps in more detail?',
    'how does this app work': 'Here\'s how Volunteer Helper works:\n\n👤 **For Users needing help:**\n• Create help requests\n• Browse available volunteers\n• Chat with volunteers\n• Rate and review after completion\n\n🌟 **For Volunteers:**\n• Browse help requests in your area\n• Accept requests you can help with\n• Chat with users\n• Build your volunteer reputation\n\nThe app prioritizes safety and community building!',
    'safety tips': '🛡️ **Important Safety Guidelines:**\n\n• Meet in public places when possible\n• Let someone know your plans\n• Use the in-app messaging system\n• Check volunteer ratings and reviews\n• Trust your instincts\n• Report any concerns immediately\n\nYour safety is our top priority. If you ever feel unsafe, contact local authorities.',
    'volunteer guide': '🌟 **Becoming a Volunteer:**\n\n1. **Sign up** with a volunteer account\n2. **Complete your profile** with skills you can offer\n3. **Set your availability** status\n4. **Browse help requests** in your area\n5. **Accept requests** you can help with\n6. **Build your reputation** through reviews\n\nVolunteering is a great way to make a positive impact in your community!',
    'default': 'I understand you\'re looking for help with that. While I can provide general guidance about using the app, for specific requests I\'d recommend:\n\n• Using the Maps tab to find volunteers\n• Posting a help request with details\n• Contacting our support team for technical issues\n\nIs there something specific about the app I can help explain?',
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 100);
  };

  const generateResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase();
    
    if (message.includes('volunteer') || message.includes('find')) {
      return botResponses['find volunteers'];
    } else if (message.includes('work') || message.includes('how')) {
      return botResponses['how does this app work'];
    } else if (message.includes('safety') || message.includes('safe')) {
      return botResponses['safety tips'];
    } else if (message.includes('become') || message.includes('guide')) {
      return botResponses['volunteer guide'];
    } else {
      return botResponses['default'];
    }
  };

  const sendMessage = async (text: string) => {
    if (!text.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now() + '_user',
      text: text.trim(),
      isUser: true,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    // Simulate bot thinking time
    setTimeout(() => {
      const botResponse: ChatMessage = {
        id: Date.now() + '_bot',
        text: generateResponse(text),
        isUser: false,
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  const handleQuickAction = (action: QuickAction) => {
    sendMessage(action.prompt);
  };

  const renderMessage = (message: ChatMessage, index: number) => (
    <View
      key={message.id}
      style={[
        styles.messageContainer,
        message.isUser ? styles.userMessageContainer : styles.botMessageContainer,
      ]}
    >
      <Card
        style={[
          styles.messageCard,
          message.isUser ? styles.userMessageCard : styles.botMessageCard,
        ]}
      >
        <Card.Content style={styles.messageContent}>
          <Text style={[
            styles.messageText,
            message.isUser ? styles.userMessageText : styles.botMessageText,
          ]}>
            {message.text}
          </Text>
          <Text style={[
            styles.timestamp,
            message.isUser ? styles.userTimestamp : styles.botTimestamp,
          ]}>
            {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </Text>
        </Card.Content>
      </Card>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        style={styles.container} 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        {/* Header */}
        <View style={styles.header}>
          <Title style={styles.headerTitle}>Volunteer Assistant</Title>
          <Text style={styles.headerSubtitle}>🤖 Here to help you navigate the app</Text>
        </View>

        {/* Messages */}
        <ScrollView
          ref={scrollViewRef}
          style={styles.messagesContainer}
          contentContainerStyle={styles.messagesContent}
          showsVerticalScrollIndicator={false}
        >
          {messages.map(renderMessage)}
          
          {isTyping && (
            <View style={[styles.messageContainer, styles.botMessageContainer]}>
              <Card style={[styles.messageCard, styles.botMessageCard]}>
                <Card.Content style={styles.messageContent}>
                  <Text style={styles.typingIndicator}>Assistant is typing...</Text>
                </Card.Content>
              </Card>
            </View>
          )}
        </ScrollView>

        {/* Quick Actions */}
        {messages.length <= 1 && (
          <View style={styles.quickActionsContainer}>
            <Text style={styles.quickActionsTitle}>Quick Actions:</Text>
            <View style={styles.quickActionsGrid}>
              {quickActions.map((action) => (
                <Chip
                  key={action.id}
                  mode="outlined"
                  onPress={() => handleQuickAction(action)}
                  style={styles.quickActionChip}
                  compact
                >
                  {action.icon} {action.label}
                </Chip>
              ))}
            </View>
          </View>
        )}

        {/* Input Area */}
        <View style={styles.inputContainer}>
          <Divider />
          <View style={styles.inputRow}>
            <TextInput
              value={inputText}
              onChangeText={setInputText}
              placeholder="Type your question..."
              multiline
              style={styles.textInput}
              disabled={isTyping}
            />
            <Button
              mode="contained"
              onPress={() => sendMessage(inputText)}
              disabled={!inputText.trim() || isTyping}
              style={styles.sendButton}
              compact
            >
              Send
            </Button>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: Spacing.md,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
  },
  headerSubtitle: {
    fontSize: 14,
    opacity: 0.7,
    marginTop: 4,
  },
  messagesContainer: {
    flex: 1,
  },
  messagesContent: {
    padding: Spacing.md,
    paddingBottom: Spacing.lg,
  },
  messageContainer: {
    marginBottom: Spacing.md,
  },
  userMessageContainer: {
    alignItems: 'flex-end',
  },
  botMessageContainer: {
    alignItems: 'flex-start',
  },
  messageCard: {
    maxWidth: '85%',
    borderRadius: BorderRadius.lg,
  },
  userMessageCard: {
    backgroundColor: '#6200EE',
  },
  botMessageCard: {
    backgroundColor: '#F5F5F5',
  },
  messageContent: {
    padding: Spacing.sm,
  },
  messageText: {
    fontSize: 16,
    lineHeight: 22,
  },
  userMessageText: {
    color: 'white',
  },
  botMessageText: {
    color: '#333',
  },
  timestamp: {
    fontSize: 12,
    marginTop: Spacing.xs,
    opacity: 0.7,
  },
  userTimestamp: {
    color: 'white',
    textAlign: 'right',
  },
  botTimestamp: {
    color: '#666',
  },
  typingIndicator: {
    fontSize: 14,
    fontStyle: 'italic',
    opacity: 0.7,
  },
  quickActionsContainer: {
    padding: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },
  quickActionsTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: Spacing.sm,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  quickActionChip: {
    marginBottom: Spacing.xs,
  },
  inputContainer: {
    backgroundColor: 'white',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    padding: Spacing.md,
    gap: Spacing.sm,
  },
  textInput: {
    flex: 1,
    maxHeight: 120,
  },
  sendButton: {
    alignSelf: 'flex-end',
  },
});