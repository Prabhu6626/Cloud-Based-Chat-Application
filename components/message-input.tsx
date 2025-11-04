"use client"

import type React from "react"
import { useState, useRef } from "react"
import { useChat } from "@/context/chat-context"
import { Button } from "@/components/ui/button"

export default function MessageInput() {
  const { sendMessage, activeConversation } = useChat()
  const [message, setMessage] = useState("")
  const inputRef = useRef<HTMLInputElement>(null)

  const handleSend = () => {
    if (message.trim()) {
      sendMessage(message)
      setMessage("")
      inputRef.current?.focus()
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  if (!activeConversation) return null

  return (
    <div className="p-4 border-t border-border bg-card">
      <div className="flex gap-2">
        <input
          ref={inputRef}
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Type a message..."
          className="flex-1 px-4 py-2 rounded-full bg-muted text-foreground border border-input focus:outline-none focus:ring-2 focus:ring-ring placeholder-muted-foreground"
        />
        <Button
          onClick={handleSend}
          disabled={!message.trim()}
          className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-6"
        >
          Send
        </Button>
      </div>
    </div>
  )
}
