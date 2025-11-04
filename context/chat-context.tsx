"use client"

import type React from "react"
import { createContext, useContext, useState, useCallback, useEffect } from "react"

export interface User {
  id: string
  name: string
  email: string
  avatar: string
  status: "online" | "offline" | "away"
  joinedAt: Date
}

export interface Message {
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

export interface Conversation {
  id: string
  name: string
  type: "direct" | "group"
  members: User[]
  messages: Message[]
  createdAt: Date
  lastMessageAt?: Date
}

interface ChatContextType {
  currentUser: User | null
  setCurrentUser: (user: User | null) => void
  conversations: Conversation[]
  activeConversation: Conversation | null
  setActiveConversation: (conversation: Conversation) => void
  createConversation: (name: string, type: "direct" | "group", members: User[]) => Conversation
  sendMessage: (content: string) => void
  editMessage: (messageId: string, content: string) => void
  deleteMessage: (messageId: string) => void
  addUserToConversation: (conversationId: string, user: User) => void
  setUserOnlineStatus: (userId: string, status: "online" | "offline" | "away") => void
  getOnlineUsers: () => User[]
}

const ChatContext = createContext<ChatContextType | undefined>(undefined)

export function ChatProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null)
  const [conversations, setConversations] = useState<Conversation[]>([])
  const [activeConversation, setActiveConversation] = useState<Conversation | null>(null)

  // Initialize with demo data on client side
  useEffect(() => {
    const demoUser: User = {
      id: "1",
      name: "You",
      email: "user@example.com",
      avatar: "/diverse-user-avatars.png",
      status: "online",
      joinedAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
    }
    setCurrentUser(demoUser)

    // Create demo conversations
    const demoUsers: User[] = [
      {
        id: "2",
        name: "Alice Johnson",
        email: "alice@example.com",
        avatar: "/female-professional.png",
        status: "online",
        joinedAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000),
      },
      {
        id: "3",
        name: "Bob Smith",
        email: "bob@example.com",
        avatar: "/male-professional.png",
        status: "away",
        joinedAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
      },
      {
        id: "4",
        name: "Carol White",
        email: "carol@example.com",
        avatar: "/professional-woman-diverse.png",
        status: "offline",
        joinedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
      },
    ]

    const demoMessages: Message[] = [
      {
        id: "1",
        senderId: "2",
        senderName: "Alice Johnson",
        senderAvatar: "/female-professional.png",
        content: "Hey! How are you doing today?",
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
        conversationId: "conv-1",
      },
      {
        id: "2",
        senderId: "1",
        senderName: "You",
        senderAvatar: "/diverse-user-avatars.png",
        content: "Great! Just finished the project proposal. How about you?",
        timestamp: new Date(Date.now() - 90 * 60 * 1000),
        conversationId: "conv-1",
      },
      {
        id: "3",
        senderId: "2",
        senderName: "Alice Johnson",
        senderAvatar: "/female-professional.png",
        content: "Awesome! Let's discuss it in the team meeting tomorrow",
        timestamp: new Date(Date.now() - 30 * 60 * 1000),
        conversationId: "conv-1",
      },
    ]

    const demoConversations: Conversation[] = [
      {
        id: "conv-1",
        name: "Alice Johnson",
        type: "direct",
        members: [demoUser, demoUsers[0]],
        messages: demoMessages,
        createdAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000),
        lastMessageAt: demoMessages[2].timestamp,
      },
      {
        id: "conv-2",
        name: "Bob Smith",
        type: "direct",
        members: [demoUser, demoUsers[1]],
        messages: [
          {
            id: "4",
            senderId: "3",
            senderName: "Bob Smith",
            senderAvatar: "/male-professional.png",
            content: "Meeting at 3 PM?",
            timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
            conversationId: "conv-2",
          },
        ],
        createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
        lastMessageAt: new Date(Date.now() - 4 * 60 * 60 * 1000),
      },
      {
        id: "conv-3",
        name: "Team Project",
        type: "group",
        members: [demoUser, demoUsers[0], demoUsers[1], demoUsers[2]],
        messages: [],
        createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
      },
    ]

    setConversations(demoConversations)
    setActiveConversation(demoConversations[0])
  }, [])

  const createConversation = useCallback(
    (name: string, type: "direct" | "group", members: User[]): Conversation => {
      const newConversation: Conversation = {
        id: `conv-${Date.now()}`,
        name,
        type,
        members: [currentUser!, ...members],
        messages: [],
        createdAt: new Date(),
      }
      setConversations((prev) => [...prev, newConversation])
      return newConversation
    },
    [currentUser],
  )

  const sendMessage = useCallback(
    (content: string) => {
      if (!activeConversation || !currentUser || !content.trim()) return

      const newMessage: Message = {
        id: `msg-${Date.now()}`,
        senderId: currentUser.id,
        senderName: currentUser.name,
        senderAvatar: currentUser.avatar,
        content: content.trim(),
        timestamp: new Date(),
        conversationId: activeConversation.id,
      }

      setConversations((prev) =>
        prev.map((conv) =>
          conv.id === activeConversation.id
            ? { ...conv, messages: [...conv.messages, newMessage], lastMessageAt: new Date() }
            : conv,
        ),
      )

      setActiveConversation((prev) =>
        prev ? { ...prev, messages: [...prev.messages, newMessage], lastMessageAt: new Date() } : null,
      )
    },
    [activeConversation, currentUser],
  )

  const editMessage = useCallback(
    (messageId: string, content: string) => {
      if (!activeConversation || !content.trim()) return

      setConversations((prev) =>
        prev.map((conv) =>
          conv.id === activeConversation.id
            ? {
                ...conv,
                messages: conv.messages.map((msg) =>
                  msg.id === messageId ? { ...msg, content: content.trim(), edited: true, editedAt: new Date() } : msg,
                ),
              }
            : conv,
        ),
      )

      setActiveConversation((prev) =>
        prev
          ? {
              ...prev,
              messages: prev.messages.map((msg) =>
                msg.id === messageId ? { ...msg, content: content.trim(), edited: true, editedAt: new Date() } : msg,
              ),
            }
          : null,
      )
    },
    [activeConversation],
  )

  const deleteMessage = useCallback(
    (messageId: string) => {
      if (!activeConversation) return

      setConversations((prev) =>
        prev.map((conv) =>
          conv.id === activeConversation.id
            ? { ...conv, messages: conv.messages.filter((msg) => msg.id !== messageId) }
            : conv,
        ),
      )

      setActiveConversation((prev) =>
        prev ? { ...prev, messages: prev.messages.filter((msg) => msg.id !== messageId) } : null,
      )
    },
    [activeConversation],
  )

  const addUserToConversation = useCallback((conversationId: string, user: User) => {
    setConversations((prev) =>
      prev.map((conv) =>
        conv.id === conversationId && !conv.members.find((m) => m.id === user.id)
          ? { ...conv, members: [...conv.members, user] }
          : conv,
      ),
    )
  }, [])

  const setUserOnlineStatus = useCallback(
    (userId: string, status: "online" | "offline" | "away") => {
      setConversations((prev) =>
        prev.map((conv) => ({
          ...conv,
          members: conv.members.map((member) => (member.id === userId ? { ...member, status } : member)),
        })),
      )

      if (currentUser?.id === userId) {
        setCurrentUser((prev) => (prev ? { ...prev, status } : null))
      }
    },
    [currentUser?.id],
  )

  const getOnlineUsers = useCallback(() => {
    const allUsers = new Map<string, User>()
    conversations.forEach((conv) => {
      conv.members.forEach((member) => {
        if (!allUsers.has(member.id)) {
          allUsers.set(member.id, member)
        }
      })
    })
    return Array.from(allUsers.values()).filter((u) => u.status === "online")
  }, [conversations])

  const value: ChatContextType = {
    currentUser,
    setCurrentUser,
    conversations,
    activeConversation,
    setActiveConversation,
    createConversation,
    sendMessage,
    editMessage,
    deleteMessage,
    addUserToConversation,
    setUserOnlineStatus,
    getOnlineUsers,
  }

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>
}

export function useChat() {
  const context = useContext(ChatContext)
  if (context === undefined) {
    throw new Error("useChat must be used within a ChatProvider")
  }
  return context
}
