# CloudChat - Professional Cloud-Based Chat Application

A modern, scalable real-time messaging platform built with Next.js, React, and TypeScript. CloudChat demonstrates enterprise-grade chat architecture with features like user authentication, conversation management, real-time messaging, and user presence tracking.

## 🚀 Features

### Core Messaging
- **Real-time Messaging**: Instant message delivery with optimistic updates
- **Direct & Group Conversations**: Support for both 1-on-1 and group chats
- **Message Editing**: Edit sent messages with edit history
- **Message Deletion**: Remove messages from conversations
- **Message Persistence**: All messages stored and retrievable from conversation history

### User Management
- **User Profiles**: Display user information and avatars
- **Online Status**: Track user presence (online, away, offline)
- **User Directory**: View all connected users and their status
- **Multiple User Support**: Seamless management of multiple users in conversations

### Conversation Management
- **Conversation List**: Quick access to all active conversations
- **New Conversation Creation**: Start direct chats or create group conversations
- **Conversation Details**: Display member count, conversation type, and last activity
- **Conversation Switching**: Easy navigation between different chats

### User Interface
- **Professional Design**: Clean, modern UI following design best practices
- **Responsive Layout**: Three-panel layout (conversations, chat window, users)
- **Real-time Updates**: Instant UI updates for all chat actions
- **Accessibility**: Semantic HTML and keyboard navigation support

## 🛠️ Tech Stack

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **State Management**: React Context API + Hooks
- **Styling**: Tailwind CSS v4
- **Components**: shadcn/ui
- **Date Handling**: date-fns
- **Runtime**: Next-lite (Browser-based execution)

## 📁 Project Structure

\`\`\`
cloudchat/
├── app/
│   ├── layout.tsx          # Root layout with ChatProvider
│   ├── page.tsx            # Main chat page
│   └── globals.css         # Global styles and design tokens
├── components/
│   ├── chat-interface.tsx  # Main chat layout container
│   ├── conversation-list.tsx    # List of all conversations
│   ├── conversation-item.tsx    # Individual conversation item
│   ├── chat-window.tsx     # Active conversation view
│   ├── chat-header.tsx     # Conversation header
│   ├── message-list.tsx    # Message display area
│   ├── message-bubble.tsx  # Individual message component
│   ├── message-input.tsx   # Message input area
│   ├── user-panel.tsx      # Online/offline users panel
│   └── new-conversation-modal.tsx # Create conversation dialog
├── context/
│   └── chat-context.tsx    # Chat state management
├── README.md               # This file
└── .gitignore             # Git ignore configuration
\`\`\`

## 🚦 Getting Started

### Installation

1. **Clone or Download the Project**
   \`\`\`bash
   git clone <repository-url>
   cd cloudchat
   # or download and extract the ZIP file
   \`\`\`

2. **Install Dependencies**
   \`\`\`bash
   npm install
   # or
   yarn install
   \`\`\`

3. **Run Development Server**
   \`\`\`bash
   npm run dev
   # or
   yarn dev
   \`\`\`

4. **Open in Browser**
   Navigate to `http://localhost:3000` to see the application

## 💡 Core Concepts Demonstrated

### Real-time Database Simulation
- **In-Memory State**: Conversations and messages stored in React Context
- **Instant Updates**: UseCallback hooks ensure real-time state propagation
- **Data Persistence**: Demo data included with sample conversations and users

### Authentication (Scaffolded)
- **Current User Context**: User profile management via ChatProvider
- **Status Tracking**: Online/offline/away status for each user
- **User Isolation**: Messages attributed to specific users

### Scalability Architecture
- **Modular Components**: Reusable, composable React components
- **Separation of Concerns**: Context for state, components for UI
- **Efficient Re-rendering**: Optimized component updates with React hooks
- **Extensible Design**: Easy to integrate with real backend services

## 🔧 Main Features Implementation

### Message Management
\`\`\`typescript
// Send a message
sendMessage(content: string)

// Edit a message
editMessage(messageId: string, content: string)

// Delete a message
deleteMessage(messageId: string)
\`\`\`

### Conversation Management
\`\`\`typescript
// Create new conversation
createConversation(name: string, type: 'direct' | 'group', members: User[])

// Switch active conversation
setActiveConversation(conversation: Conversation)

// Add user to group conversation
addUserToConversation(conversationId: string, user: User)
\`\`\`

### User Management
\`\`\`typescript
// Update user online status
setUserOnlineStatus(userId: string, status: 'online' | 'offline' | 'away')

// Get all online users
getOnlineUsers(): User[]
\`\`\`

## 🎨 UI/UX Features

- **Three-Panel Layout**: Conversations sidebar, chat window, and user directory
- **Real-time Status Indicators**: Green dot for online, yellow for away, gray for offline
- **Message Timestamps**: "X minutes ago" format with relative time
- **User Avatars**: Display pictures for all users
- **Inline Message Actions**: Edit and delete options for own messages
- **New Conversation Modal**: Streamlined interface to start new chats

## 🔌 Integration Points

The application is structured to easily integrate with:

- **Backend Database**: Replace in-memory state with API calls (Supabase, Firebase, etc.)
- **Real-time WebSocket**: Add live updates using Socket.io or similar
- **Authentication Service**: Integrate with Auth0, Supabase Auth, or similar
- **File Upload Service**: Add message attachments via cloud storage
- **Push Notifications**: Add desktop/mobile notifications

## 📊 Data Models

### User
\`\`\`typescript
interface User {
  id: string
  name: string
  email: string
  avatar: string
  status: 'online' | 'offline' | 'away'
  joinedAt: Date
}
\`\`\`

### Message
\`\`\`typescript
interface Message {
  id: string
  senderId: string
  senderName: string
  senderAvatar: string
  content: string
  timestamp: Date
  conversationId: string
  edited?: boolean
  editedAt?: Date
}
\`\`\`

### Conversation
\`\`\`typescript
interface Conversation {
  id: string
  name: string
  type: 'direct' | 'group'
  members: User[]
  messages: Message[]
  createdAt: Date
  lastMessageAt?: Date
}
\`\`\`

## 🎯 Future Enhancements

- **Real Database Integration**: Connect to Supabase, Firebase, or custom backend
- **WebSocket Support**: Add live updates across multiple clients
- **File Sharing**: Upload and share documents, images, and media
- **Message Search**: Full-text search across all messages
- **Typing Indicators**: Show when other users are typing
- **Read Receipts**: Display when messages are read
- **Message Reactions**: Add emoji reactions to messages
- **Thread Conversations**: Create message threads for organized discussions
- **Voice/Video Calls**: Integrate calling functionality
- **Message Encryption**: End-to-end encryption for sensitive conversations
- **User Blocking**: Ability to block or mute users
- **Mobile App**: React Native version for iOS/Android

## 📝 Development Notes

- The application uses Tailwind CSS v4 with semantic design tokens
- All components follow React best practices and TypeScript strict mode
- The chat context uses the observer pattern for state management
- Message updates are optimistic to provide instant feedback
- The application is fully responsive and works on desktop and tablet devices

## 🤝 Contributing

To extend CloudChat:

1. Create new feature branches
2. Follow the existing component structure
3. Add TypeScript types for all props and state
4. Test thoroughly before deployment
5. Keep components focused and single-responsibility

## 📄 License

This project is open source and available under the MIT License.

## 🚀 Deployment

The application can be deployed to Vercel, Netlify, or any Node.js hosting:

\`\`\`bash
# Build for production
npm run build

# Start production server
npm start
\`\`\`

For Vercel deployment, simply connect your repository and it will auto-deploy on every push.

---

**CloudChat** - Built for professional real-time communication. Scale your messaging infrastructure with confidence.
