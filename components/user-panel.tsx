"use client"
import { useChat } from "@/context/chat-context"

export default function UserPanel() {
  const { currentUser, conversations, getOnlineUsers } = useChat()
  const onlineUsers = getOnlineUsers()

  const getAllUsers = () => {
    const userMap = new Map()
    conversations.forEach((conv) => {
      conv.members.forEach((member) => {
        if (member.id !== currentUser?.id) {
          userMap.set(member.id, member)
        }
      })
    })
    return Array.from(userMap.values())
  }

  const allUsers = getAllUsers()

  return (
    <div className="w-64 bg-card border-l border-border flex flex-col">
      {/* Current User */}
      <div className="p-4 border-b border-border">
        <h3 className="text-xs font-semibold text-muted-foreground uppercase mb-3">You</h3>
        <div className="flex items-center gap-2">
          <img
            src={currentUser?.avatar || "/placeholder.svg"}
            alt={currentUser?.name}
            className="w-10 h-10 rounded-full"
          />
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-sm text-foreground truncate">{currentUser?.name}</p>
            <div className="flex items-center gap-1">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              <p className="text-xs text-muted-foreground">{currentUser?.status}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Online Users */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="p-4 border-b border-border">
          <h3 className="text-xs font-semibold text-muted-foreground uppercase">Online ({onlineUsers.length})</h3>
        </div>

        <div className="flex-1 overflow-y-auto">
          {onlineUsers.length === 0 ? (
            <div className="p-4 text-center text-muted-foreground text-sm">No users online</div>
          ) : (
            onlineUsers.map((user) => (
              <div key={user.id} className="p-3 border-b border-border hover:bg-muted transition-colors cursor-pointer">
                <div className="flex items-center gap-2">
                  <img src={user.avatar || "/placeholder.svg"} alt={user.name} className="w-8 h-8 rounded-full" />
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm text-foreground truncate">{user.name}</p>
                    <div className="flex items-center gap-1">
                      <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                      <p className="text-xs text-muted-foreground">{user.status}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* All Users */}
      {allUsers.length > onlineUsers.length && (
        <div className="flex-1 flex flex-col overflow-hidden border-t border-border">
          <div className="p-4 border-b border-border">
            <h3 className="text-xs font-semibold text-muted-foreground uppercase">All Users</h3>
          </div>

          <div className="flex-1 overflow-y-auto">
            {allUsers.map((user) => (
              <div key={user.id} className="p-3 border-b border-border hover:bg-muted transition-colors cursor-pointer">
                <div className="flex items-center gap-2">
                  <img src={user.avatar || "/placeholder.svg"} alt={user.name} className="w-8 h-8 rounded-full" />
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm text-foreground truncate">{user.name}</p>
                    <div className="flex items-center gap-1">
                      <span
                        className={`w-2 h-2 rounded-full ${
                          user.status === "online"
                            ? "bg-green-500"
                            : user.status === "away"
                              ? "bg-yellow-500"
                              : "bg-gray-400"
                        }`}
                      ></span>
                      <p className="text-xs text-muted-foreground">{user.status}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
