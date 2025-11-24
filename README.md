# Volunteer Helper 🤝

A comprehensive React Native application that connects people who need help with volunteers in their community. Built with Expo, TypeScript, and modern development practices.

## 🌟 Features

### For Users Needing Help
- **Create Help Requests**: Post detailed requests for assistance with location, category, and priority
- **Find Volunteers**: Browse and search for available volunteers by skills and location
- **Real-time Chat**: Communicate directly with volunteers through in-app messaging
- **Location Sharing**: Share your location safely with volunteers when needed
- **Review System**: Rate and review volunteers after completed help requests

### For Volunteers
- **Browse Requests**: Find help requests in your area matching your skills
- **Availability Management**: Set your status and availability for helping others
- **Profile Building**: Showcase your skills, bio, and volunteer history
- **Request Management**: Accept, track, and complete help requests
- **Reputation System**: Build your volunteer reputation through user reviews

### Universal Features
- **Role-based Authentication**: Secure sign-up for both users and volunteers using Clerk
- **Interactive Maps**: Visual map interface showing volunteers and help requests
- **AI Chatbot**: Built-in assistant to help navigate the app and answer questions
- **Push Notifications**: Stay updated on request status and new messages
- **Dark/Light Theme**: Material Design 3 theming with system preference support
- **Accessibility**: Full accessibility support with screen readers and keyboard navigation

## 🛠 Tech Stack

- **Framework**: React Native with Expo SDK 49+
- **Navigation**: Expo Router with TypeScript support
- **Authentication**: Clerk for secure, role-based auth
- **Database**: MongoDB with Prisma ORM
- **State Management**: Zustand for lightweight, scalable state
- **UI Library**: React Native Paper (Material Design 3)
- **Location Services**: Expo Location with real-time tracking
- **Maps**: React Native Maps integration
- **Styling**: TypeScript-first styling with design tokens
- **Development**: TypeScript, ESLint, Prettier

## 📱 Prerequisites

- **Node.js** 18.0.0 or later
- **npm** or **yarn**
- **Expo CLI** (`npm install -g @expo/cli`)
- **MongoDB** (local or cloud instance)
- **iOS Simulator** (macOS) or **Android Emulator**

### Required API Keys
- **Clerk** account for authentication
- **Google Maps API** key for maps functionality
- **MongoDB** connection string
- **Push notification** service keys (optional)

## 🚀 Getting Started

### 1. Clone and Install

```bash
git clone <repository-url>
cd volunteer-helper
npm install
```

### 2. Environment Setup

Copy the environment template and configure your keys:

```bash
cp .env.example .env.local
```

Edit `.env.local` with your actual API keys:

```env
# Required
EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_your_clerk_key_here
DATABASE_URL=mongodb://localhost:27017/volunteer-helper-dev
EXPO_PUBLIC_GOOGLE_MAPS_API_KEY=your_google_maps_key_here

# Optional
EXPO_PUBLIC_PUSH_NOTIFICATION_KEY=your_push_key_here
```

### 3. Database Setup

Start MongoDB and set up the database:

```bash
# If using local MongoDB
mongod

# Generate and push Prisma schema
npx prisma generate
npx prisma db push
```

### 4. Start Development Server

```bash
npx expo start
```

Choose your development option:
- Press `i` for iOS Simulator
- Press `a` for Android Emulator
- Scan QR code with Expo Go app

## 🏗 Project Structure

```
volunteer-helper/
├── app/                          # Expo Router pages
│   ├── (auth)/                   # Authentication screens
│   │   ├── sign-in.tsx
│   │   ├── sign-up.tsx
│   │   └── forgot-password.tsx
│   ├── (tabs)/                   # Main app tabs
│   │   ├── index.tsx            # Home/Maps screen
│   │   ├── explore.tsx          # Browse requests
│   │   ├── profile.tsx          # User profile
│   │   ├── settings.tsx         # App settings
│   │   └── chatbot.tsx          # AI assistant
│   ├── _layout.tsx              # Root layout
│   └── modal.tsx                # Example modal
├── src/
│   ├── components/              # Reusable components
│   │   ├── common/              # Common UI components
│   │   └── ui/                  # Specialized UI components
│   ├── providers/               # Context providers
│   │   ├── AuthProvider.tsx     # Authentication context
│   │   └── PaperProvider.tsx    # Theme provider
│   ├── services/                # API services
│   │   ├── api.ts              # Base API client
│   │   ├── userService.ts      # User management
│   │   ├── helpRequestService.ts
│   │   ├── messagingService.ts
│   │   └── locationService.ts
│   ├── stores/                  # Zustand stores
│   │   ├── userStore.ts        # User state
│   │   ├── volunteersStore.ts  # Volunteers state
│   │   └── appStore.ts         # App-wide state
│   └── types/                   # TypeScript definitions
├── assets/                      # Static assets
├── constants/                   # App constants
│   └── theme.ts                # Design system tokens
├── prisma/                      # Database schema
└── .env.example                # Environment template
```

## 🎨 Design System

The app follows Material Design 3 principles with a comprehensive design system:

### Theme Structure
- **Colors**: Primary, secondary, error, and surface colors for light/dark modes
- **Typography**: Hierarchical text styles with accessibility in mind
- **Spacing**: Consistent spacing scale (xs: 4px → xl: 32px)
- **Elevation**: Shadow system for depth and hierarchy
- **Border Radius**: Consistent corner radius scale

### Component Library
- **Button**: Multiple variants with loading states and accessibility
- **TextInput**: Form inputs with validation and error states
- **Card**: Content containers with elevation and interaction states
- **States**: Loading, error, and empty state components

## 📊 Database Schema

### Core Models
- **User**: Authentication and basic profile information
- **Profile**: Extended user details, preferences, and settings
- **HelpRequest**: Help requests with location, category, and status
- **Message**: Chat messages between users and volunteers
- **Review**: Rating and feedback system
- **Location**: Geographic data and address information

### Key Relationships
- Users can create multiple help requests
- Volunteers can accept multiple requests
- Users and volunteers can exchange messages
- Reviews link users, volunteers, and completed requests

## 🔐 Authentication Flow

1. **Sign Up**: Users choose role (user/volunteer) and create account
2. **Profile Setup**: Complete profile with skills, bio, and preferences
3. **Role-based Access**: Different features based on user role
4. **Session Management**: Secure token-based authentication with refresh
5. **Password Recovery**: Secure password reset via email

## 🗺 Location Features

### Privacy & Safety
- **Opt-in Location Sharing**: Users control when and with whom to share location
- **Approximate Locations**: Show general area rather than exact coordinates
- **Time-limited Sharing**: Automatic expiration of location sharing
- **Emergency Features**: Quick access to emergency location sharing

### Technical Implementation
- **Background Location**: Optional background location for volunteers
- **Geofencing**: Notifications when entering help request areas
- **Distance Calculation**: Accurate distance measurement between users
- **Address Geocoding**: Convert between addresses and coordinates

## 💬 Messaging System

### Features
- **Real-time Chat**: Instant messaging between users and volunteers
- **Media Sharing**: Support for images, files, and location sharing
- **Message Status**: Read receipts and delivery confirmations
- **Conversation Management**: Mute, archive, and delete conversations
- **Safety Features**: Report and block functionality

### Technical Details
- **WebSocket Integration**: Real-time message delivery
- **Offline Support**: Message queuing when offline
- **File Upload**: Secure file and image uploading
- **Push Notifications**: Background message notifications

## 🧪 Testing

### Running Tests
```bash
# Unit tests
npm test

# E2E tests
npm run test:e2e

# Type checking
npm run type-check

# Linting
npm run lint
```

### Testing Strategy
- **Unit Tests**: Component and utility function testing
- **Integration Tests**: API service and store testing
- **E2E Tests**: Critical user flow testing
- **Accessibility Tests**: Screen reader and keyboard navigation

## 🚀 Deployment

### Development Build
```bash
npx eas build --profile development --platform all
```

### Production Build
```bash
npx eas build --profile production --platform all
```

### Environment Configuration
- **Development**: Local development with hot reloading
- **Staging**: Testing environment with production-like data
- **Production**: Live environment with monitoring and analytics

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines
- Follow TypeScript best practices
- Use conventional commit messages
- Add tests for new features
- Update documentation as needed
- Follow accessibility guidelines

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

### Getting Help
- **Documentation**: Check this README and inline code comments
- **Issues**: Create GitHub issues for bugs and feature requests
- **Community**: Join our Discord for community support

### Common Issues
1. **Build Errors**: Ensure all dependencies are installed and environment variables are set
2. **Location Issues**: Check device permissions and GPS settings
3. **Authentication Issues**: Verify Clerk configuration and API keys
4. **Database Issues**: Ensure MongoDB is running and accessible

## 🎯 Roadmap

### Upcoming Features
- [ ] Video calling integration
- [ ] Advanced matching algorithms
- [ ] Community forums
- [ ] Volunteer recognition system
- [ ] Multi-language support
- [ ] Offline mode improvements

### Performance Optimization
- [ ] Image optimization and caching
- [ ] Bundle size optimization
- [ ] Database query optimization
- [ ] Real-time performance monitoring

---

**Built with ❤️ for the community by volunteers, for volunteers.**