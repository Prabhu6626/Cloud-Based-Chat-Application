"use client"

import { useState } from "react"
import { useChat, type User } from "@/context/chat-context"
import { Button } from "@/components/ui/button"

interface NewConversationModalProps {
  onClose: () => void
}

export default function NewConversationModal({ onClose }: NewConversationModalProps) {
  const { createConversation, conversations, setActiveConversation } = useChat()
  const [conversationType, setConversationType] = useState<"direct" | "group">("direct")
  const [selectedUsers, setSelectedUsers] = useState<string[]>([])
  const [conversationName, setConversationName] = useState("")

  // Get all available users
  const getAllAvailableUsers = (): User[] => {
    const userMap = new Map()
    conversations.forEach((conv) => {
      conv.members.forEach((member) => {
        if (!userMap.has(member.id)) {
          userMap.set(member.id, member)
        }
      })
    })
    return Array.from(userMap.values())
  }

  const availableUsers = getAllAvailableUsers()

  const handleCreate = () => {
    if (conversationType === "direct" && selectedUsers.length !== 1) {
      alert("Please select exactly one user for direct messages")
      return
    }

    if (conversationType === "group" && (selectedUsers.length < 2 || !conversationName.trim())) {
      alert("Group needs at least 2 members and a name")
      return
    }

    const selectedMembers = availableUsers.filter((u) => selectedUsers.includes(u.id))
    const conv = createConversation(
      conversationType === "direct" ? selectedMembers[0].name : conversationName,
      conversationType,
      selectedMembers,
    )
    setActiveConversation(conv)
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-card rounded-lg shadow-lg p-6 w-full max-w-md">
        <h2 className="text-lg font-semibold text-foreground mb-4">New Conversation</h2>

        {/* Conversation Type */}
        <div className="mb-6">
          <label className="text-sm font-medium text-foreground mb-2 block">Type</label>
          <div className="flex gap-2">
            <button
              onClick={() => setConversationType("direct")}
              className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                conversationType === "direct"
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              Direct
            </button>
            <button
              onClick={() => setConversationType("group")}
              className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                conversationType === "group"
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              Group
            </button>
          </div>
        </div>

        {/* Group Name */}
        {conversationType === "group" && (
          <div className="mb-6">
            <label className="text-sm font-medium text-foreground mb-2 block">Group Name</label>
            <input
              type="text"
              value={conversationName}
              onChange={(e) => setConversationName(e.target.value)}
              placeholder="Enter group name"
              className="w-full px-3 py-2 rounded-lg bg-muted text-foreground border border-input focus:outline-none focus:ring-2 focus:ring-ring placeholder-muted-foreground"
            />
          </div>
        )}

        {/* User Selection */}
        <div className="mb-6">
          <label className="text-sm font-medium text-foreground mb-2 block">
            Select {conversationType === "direct" ? "a" : "at least 2"} User{conversationType === "direct" ? "" : "s"}
          </label>
          <div className="space-y-2 max-h-48 overflow-y-auto border border-input rounded-lg p-2">
            {availableUsers.map((user) => (
              <label key={user.id} className="flex items-center gap-2 cursor-pointer hover:bg-muted p-2 rounded">
                <input
                  type={conversationType === "direct" ? "radio" : "checkbox"}
                  name={conversationType === "direct" ? "user" : undefined}
                  checked={selectedUsers.includes(user.id)}
                  onChange={(e) => {
                    if (conversationType === "direct") {
                      setSelectedUsers(e.target.checked ? [user.id] : [])
                    } else {
                      setSelectedUsers((prev) =>
                        e.target.checked ? [...prev, user.id] : prev.filter((id) => id !== user.id),
                      )
                    }
                  }}
                  className="cursor-pointer"
                />
                <img src={user.avatar || "/placeholder.svg"} alt={user.name} className="w-6 h-6 rounded-full" />
                <span className="text-sm text-foreground">{user.name}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-2">
          <Button onClick={onClose} className="flex-1 bg-muted text-muted-foreground hover:bg-muted/80">
            Cancel
          </Button>
          <Button onClick={handleCreate} className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90">
            Create
          </Button>
        </div>
      </div>
    </div>
  )
}
