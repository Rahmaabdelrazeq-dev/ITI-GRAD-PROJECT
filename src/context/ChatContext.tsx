import React, { createContext, useContext, useEffect, useState } from "react";
import { StreamChat } from "stream-chat";
import type { ChatContextType } from "../type/chat";
import { initChatClient } from "../lib/chatClient";
import {
  Call,
  StreamVideo,
  StreamVideoClient,
} from "@stream-io/video-react-sdk";
import { useAuth } from "./AuthContext";
import { useUnreadCount } from "../features/common/hooks/chat/useUnReadCount";
import { GlobalCallUI } from "../features/common/components/GlobalCallUi";

const ChatContext = createContext<ChatContextType>({
  client: null,
  videoChatClient: null,
  userInfo: { id: 0 },
  unreadMsgsCount: 0,
  incomingCall: null,
  setIncomingCall: () => {},
});

// eslint-disable-next-line react-refresh/only-export-components
export const useChat = () => useContext(ChatContext);

export const ChatProvider = ({ children }: { children: React.ReactNode }) => {
  const [client, setClient] = useState<StreamChat | null>(null);
  const [videoChatClient, setVideoChatClient] =
    useState<StreamVideoClient | null>(null);
  const [userInfo, setUserInfo] = useState({ id: 0 });
  const { isAuthenticated } = useAuth();
  const { unreadMsgsCount } = useUnreadCount(client);
  const [incomingCall, setIncomingCall] = useState<Call | null>(null);

  useEffect(() => {
    let mounted = true;

    const init = async () => {
      if (!isAuthenticated()) {
        if (client) {
          await client.disconnectUser();
          setClient(null);
        }
        if (videoChatClient) {
          await videoChatClient.disconnectUser();
          setVideoChatClient(null);
        }
        setUserInfo({ id: 0 });
        return;
      }

      const { chatClient, videoClient, user } = await initChatClient();
      if (!mounted) return;

      setClient(chatClient);
      setVideoChatClient(videoClient);
      setUserInfo(user);
    };

    init();
    return () => {
      mounted = false;
    };
  }, [isAuthenticated]);

  if (!client || !videoChatClient) return <>{children}</>;

  return (
    <ChatContext.Provider
      value={{
        client,
        videoChatClient,
        userInfo,
        unreadMsgsCount,
        incomingCall,
        setIncomingCall,
      }}
    >
      <StreamVideo client={videoChatClient}>
        {children}
        <GlobalCallUI />
      </StreamVideo>
    </ChatContext.Provider>
  );
};
