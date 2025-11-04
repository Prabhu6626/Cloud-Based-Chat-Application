"use client"

import { useState } from "react"
import { useChat, type Message } from "@/context/chat-context"
import { formatDistanceToNow } from "date-fns"

interface MessageBubbleProps {
  message: Message
  isOwn: boolean
}

export default function MessageBubble({ message, isOwn }: MessageBubbleProps) {
  const { editMessage, deleteMessage } = useChat()
  const [isEditing, setIsEditing] = useState(false)
  const [editContent, setEditContent] = useState(message.content)
  const [showMenu, setShowMenu] = useState(false)

  const handleEdit = () => {
    if (editContent.trim()) {
      editMessage(message.id, editContent)
      setIsEditing(false)
    }
  }

  const handleDelete = () => {
    deleteMessage(message.id)
  }

  return (
    <div className={`flex gap-2 ${isOwn ? "justify-end" : "justify-start"}`}>
      {!isOwn && (
        <img
          src={message.senderAvatar || "/placeholder.svg"}
          alt={message.senderName}
          className="w-8 h-8 rounded-full"
        />
      )}

      <div className={`flex flex-col ${isOwn ? "items-end" : "items-start"}`}>
        <div className="flex items-center gap-2 mb-1">
          {!isOwn && <span className="text-xs font-semibold text-foreground">{message.senderName}</span>}
          <span className="text-xs text-muted-foreground">
            {formatDistanceToNow(message.timestamp, { addSuffix: true })}
          </span>
          {message.edited && <span className="text-xs text-muted-foreground italic">(edited)</span>}
          {isOwn && (
            <div className="relative">
              <button
                onClick={() => setShowMenu(!showMenu)}
                className="text-muted-foreground hover:text-foreground text-lg"
              >
                ⋮
              </button>
              {showMenu && (
                <div className="absolute right-0 mt-1 bg-card border border-border rounded-lg shadow-lg z-10">
                  <button
                    onClick={() => {
                      setIsEditing(true)
                      setShowMenu(false)
                    }}
                    className="block w-full text-left px-4 py-2 hover:bg-muted text-sm text-foreground"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => {
                      handleDelete()
                      setShowMenu(false)
                    }}
                    className="block w-full text-left px-4 py-2 hover:bg-muted text-sm text-destructive"
                  >
                    Delete
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {isEditing ? (
          <div className="flex gap-2 mb-2">
            <input
              type="text"
              value={editContent}
              onChange={(e) => setEditContent(e.target.value)}
              className="px-3 py-2 rounded-lg bg-muted text-foreground border border-input focus:outline-none focus:ring-2 focus:ring-ring text-sm"
              autoFocus
            />
            <button
              onClick={handleEdit}
              className="px-3 py-2 bg-primary text-primary-foreground rounded-lg text-sm hover:bg-primary/90"
            >
              Save
            </button>
            <button
              onClick={() => {
                setIsEditing(false)
                setEditContent(message.content)
              }}
              className="px-3 py-2 bg-muted text-foreground rounded-lg text-sm hover:bg-muted/80"
            >
              Cancel
            </button>
          </div>
        ) : (
          <div
            className={`px-4 py-2 rounded-2xl max-w-sm break-words ${
              isOwn ? "bg-primary text-primary-foreground" : "bg-muted text-foreground"
            }`}
          >
            <p className="text-sm">{message.content}</p>
          </div>
        )}
      </div>

      {isOwn && (
        <img src={message.senderAvatar || "/placeholder.svg"} alt="Your avatar" className="w-8 h-8 rounded-full" />
      )}
    </div>
  )
}
