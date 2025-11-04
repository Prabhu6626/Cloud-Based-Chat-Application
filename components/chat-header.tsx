"use client"
import { useChat } from "@/context/chat-context"

export default function ChatHeader() {
  const { activeConversation } = useChat()

  if (!activeConversation) return null

  const getHeaderInfo = () => {
    if (activeConversation.type === "group") {
      return {
        title: activeConversation.name,
        subtitle: `${activeConversation.members.length} members`,
      }
    }

    const otherUser = activeConversation.members.find((m) => m.id !== activeConversation.members[0].id)
    return {
      title: otherUser?.name || "Unknown",
      subtitle: `${otherUser?.status || "offline"} • Joined ${otherUser?.joinedAt.toLocaleDateString()}`,
    }
  }

  const info = getHeaderInfo()

  return (
    <div className="p-4 border-b border-border bg-card flex items-center justify-between">
      <div>
        <h2 className="text-lg font-semibold text-foreground">{info.title}</h2>
        <p className="text-xs text-muted-foreground">{info.subtitle}</p>
      </div>
      <div className="flex gap-2">
        <button className="p-2 hover:bg-muted rounded-lg transition-colors text-foreground">📞</button>
        <button className="p-2 hover:bg-muted rounded-lg transition-colors text-foreground">📹</button>
        <button className="p-2 hover:bg-muted rounded-lg transition-colors text-foreground">⋮</button>
      </div>
    </div>
  )
}
