"use client"
import { useChat } from "@/context/chat-context"
import MessageBubble from "./message-bubble"

interface MessageListProps {
  setIsScrolling: (scrolling: boolean) => void
}

export default function MessageList({ setIsScrolling }: MessageListProps) {
  const { activeConversation, currentUser } = useChat()

  if (!activeConversation || !currentUser) return null

  return (
    <div
      className="flex-1 overflow-y-auto p-4 space-y-4"
      onScroll={(e) => {
        const element = e.currentTarget
        const isAtBottom = element.scrollHeight - element.scrollTop - element.clientHeight < 100
        setIsScrolling(!isAtBottom)
      }}
    >
      {activeConversation.messages.length === 0 ? (
        <div className="flex items-center justify-center h-full text-muted-foreground">
          <div className="text-center">
            <div className="text-4xl mb-2">👋</div>
            <p>Start a conversation!</p>
          </div>
        </div>
      ) : (
        activeConversation.messages.map((message) => (
          <MessageBubble key={message.id} message={message} isOwn={message.senderId === currentUser.id} />
        ))
      )}
    </div>
  )
}
