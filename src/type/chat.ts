import type { StreamChat } from "stream-chat";
import type { Call, StreamVideoClient } from "@stream-io/video-react-sdk";

export interface ChatContextType {
  client: StreamChat | null;
  videoChatClient: StreamVideoClient | null;
  unreadMsgsCount: number;
  userInfo: { id: number };
  incomingCall: Call | null;
  setIncomingCall: (call: Call | null) => void;
}

export interface ChatProps {
  type: string;
}

export interface ChatMsg {
  msg: string;
  sender: string;
  time: Date;
}

export interface UnreadChat {
  unreadMsgCount: number;
  msgs: ChatMsg[];
}

export interface MsgListProps {
  msgs: ChatMsg[];
  setShowMsgs: () => void;
}

export interface VideoLayoutProps {
  onLeave: () => void;
}
