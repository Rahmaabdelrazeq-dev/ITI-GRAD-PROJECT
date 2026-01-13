import { useEffect, useState } from "react";
import type { StreamChat, Event } from "stream-chat";
import type { ChatMsg } from "../../../../type/chat";

export const useUnreadCount = (client: StreamChat | null) => {
  const [msgs, setMsgs] = useState<ChatMsg[]>(() => {
    const saved = localStorage.getItem("msgs");
    return saved ? JSON.parse(saved) : [];
  });

  const [unreadMsgsCount, setUnreadMsgsCount] = useState<number>(0);

  useEffect(() => {
    localStorage.setItem("msgs", JSON.stringify(msgs));
  }, [msgs]);

  useEffect(() => {
    if (!client?.userID) return;

    const syncUnreadCount = async () => {
      try {
        const response = await client.getUnreadCount(client.userID!);
        setUnreadMsgsCount(response.total_unread_count);
      } catch (err) {
        console.error("Error fetching unread count:", err);
      }
    };

    syncUnreadCount();

    const listener = client.on((event: Event) => {
      if (typeof event.total_unread_count === "number") {
        setUnreadMsgsCount(event.total_unread_count);
      }

      if (event.type === "notification.message_new") {
        const newMsg: ChatMsg = {
          msg: event.message?.text || "New Message",
          sender: event.user?.name || "Candidate",
          time: event.received_at ? new Date(event.received_at) : new Date(),
        };
        setMsgs((prev) => [newMsg, ...prev]);
      }

      if (
        event.type === "notification.mark_read" ||
        event.type === "message.read"
      ) {
        syncUnreadCount();
      }
    });

    return () => {
      listener.unsubscribe();
    };
  }, [client]);

  return { unreadMsgsCount, msgs, setMsgs };
};
