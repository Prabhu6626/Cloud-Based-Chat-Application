"use client"

import { useState } from "react"
import { useChat } from "@/context/chat-context"
import ConversationList from "./conversation-list"
import ChatWindow from "./chat-window"
import UserPanel from "./user-panel"

export default function ChatInterface() {
  const { currentUser, conversations, activeConversation } = useChat()
  const [showNewConversation, setShowNewConversation] = useState(false)

  if (!currentUser) {
    return (
      <div className="flex items-center justify-center h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="text-center">
          <div className="text-4xl font-bold text-gray-800 mb-4">CloudChat</div>
          <p className="text-gray-600">Real-time Cloud Messaging Platform</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar - Conversations */}
      <div className="w-64 bg-card border-r border-border flex flex-col">
        <div className="p-4 border-b border-border">
          <h1 className="text-xl font-bold text-foreground">CloudChat</h1>
          <p className="text-xs text-muted-foreground">Professional Messaging</p>
        </div>
        <ConversationList showNewConversation={showNewConversation} setShowNewConversation={setShowNewConversation} />
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {activeConversation ? (
          <ChatWindow />
        ) : (
          <div className="flex-1 flex items-center justify-center bg-background">
            <div className="text-center">
              <div className="text-6xl mb-4">💬</div>
              <p className="text-lg text-muted-foreground">Select a conversation to start</p>
            </div>
          </div>
        )}
      </div>

      {/* User Panel */}
      <UserPanel />
    </div>
  )
}
