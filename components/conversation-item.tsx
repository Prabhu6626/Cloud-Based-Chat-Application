"use client"
import { useChat, type Conversation } from "@/context/chat-context"
import { formatDistanceToNow } from "date-fns"

interface ConversationItemProps {
  conversation: Conversation
  isActive: boolean
}

export default function ConversationItem({ conversation, isActive }: ConversationItemProps) {
  const { setActiveConversation } = useChat()
  const lastMessage = conversation.messages[conversation.messages.length - 1]

  const getPreview = () => {
    if (!lastMessage) return "No messages yet"
    return lastMessage.content.length > 40 ? `${lastMessage.content.substring(0, 40)}...` : lastMessage.content
  }

  const getOtherUser = () => {
    if (conversation.type === "group") {
      return conversation.members
        .slice(0, 3)
        .map((m) => m.name.split(" ")[0])
        .join(", ")
    }
    return conversation.name
  }

  return (
    <button
      onClick={() => setActiveConversation(conversation)}
      className={`w-full p-3 text-left border-b border-border transition-colors ${
        isActive ? "bg-primary/10 text-primary" : "hover:bg-muted text-foreground"
      }`}
    >
      <div className="flex items-center gap-2 mb-1">
        <div className="font-semibold truncate text-sm">{getOtherUser()}</div>
        {conversation.type === "group" && (
          <span className="text-xs px-2 py-1 bg-muted text-muted-foreground rounded-full">
            {conversation.members.length}
          </span>
        )}
      </div>
      <div className="text-xs text-muted-foreground truncate">{getPreview()}</div>
      {lastMessage && (
        <div className="text-xs text-muted-foreground mt-1">
          {formatDistanceToNow(lastMessage.timestamp, { addSuffix: true })}
        </div>
      )}
    </button>
  )
}
