"use client"
import { useChat } from "@/context/chat-context"
import { Button } from "@/components/ui/button"
import ConversationItem from "./conversation-item"
import NewConversationModal from "./new-conversation-modal"

interface ConversationListProps {
  showNewConversation: boolean
  setShowNewConversation: (show: boolean) => void
}

export default function ConversationList({ showNewConversation, setShowNewConversation }: ConversationListProps) {
  const { conversations, activeConversation } = useChat()

  return (
    <>
      <div className="p-4 border-b border-border">
        <Button
          onClick={() => setShowNewConversation(true)}
          className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
        >
          + New Chat
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto">
        {conversations.length === 0 ? (
          <div className="p-4 text-center text-muted-foreground text-sm">No conversations yet</div>
        ) : (
          conversations.map((conv) => (
            <ConversationItem key={conv.id} conversation={conv} isActive={activeConversation?.id === conv.id} />
          ))
        )}
      </div>

      {showNewConversation && <NewConversationModal onClose={() => setShowNewConversation(false)} />}
    </>
  )
}
