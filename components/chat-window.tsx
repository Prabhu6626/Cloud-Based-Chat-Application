"use client"

import { useEffect, useRef, useState } from "react"
import { useChat } from "@/context/chat-context"
import MessageList from "./message-list"
import MessageInput from "./message-input"
import ChatHeader from "./chat-header"

export default function ChatWindow() {
  const { activeConversation } = useChat()
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const [isScrolling, setIsScrolling] = useState(false)

  useEffect(() => {
    if (!isScrolling) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
    }
  }, [activeConversation?.messages, isScrolling])

  return (
    <div className="flex flex-col h-full bg-background">
      <ChatHeader />
      <MessageList setIsScrolling={setIsScrolling} />
      <div ref={messagesEndRef} />
      <MessageInput />
    </div>
  )
}
