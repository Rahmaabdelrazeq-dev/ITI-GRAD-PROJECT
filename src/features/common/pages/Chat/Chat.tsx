import {
  Chat,
  Channel,
  Window,
  MessageList,
  MessageInput,
  Thread,
  ChannelList,
} from "stream-chat-react";
import "stream-chat-react/dist/css/v2/index.css";
import "./chat-theme.css";
import { Loader2 } from "lucide-react";
import { useChat } from "../../../../context/ChatContext";
import CustomChannelPreview from "../../components/CustomPreviewChannel";
import CustomChannelHeader from "../../components/ChannelHeader";
import { useEffect } from "react";

const ChatApp = () => {
  const { client, userInfo, incomingCall, setIncomingCall } = useChat();

  useEffect(() => {
    return () => {
      if (incomingCall) {
        incomingCall.leave();
        setIncomingCall(null);
      }
    };
  }, [incomingCall, setIncomingCall]);

  if (!client || !userInfo.id) {
    return (
      <div className="flex h-[80vh] justify-center items-center ">
        <Loader2 className="w-10 h-10 animate-spin text-red-800" />
      </div>
    );
  }
  const filters = {
    type: "messaging",
    members: { $in: [String(userInfo.id)] },
  };

  return (
    <div className="w-full">
      <div className="px-4 flex justify-center m-auto py-6">
        <div
          className={`max-w-6xl border border-gray-200 rounded-xl shadow-sm overflow-hidden bg-white`}
        >
          <Chat client={client} theme="str-chat my-chat-theme">
            <div className="flex md:flex-row flex-col h-[82vh]">
              <div className="min-w-[14vw] px-3">
                <ChannelList
                  filters={filters}
                  setActiveChannelOnMount
                  Preview={CustomChannelPreview}
                />
              </div>

              <Channel>
                <div className="flex flex-1 ">
                  <Window>
                    <CustomChannelHeader
                      onStartCall={(call) => setIncomingCall(call)}
                    />
                    <MessageList />
                    <MessageInput audioRecordingEnabled />
                  </Window>
                </div>
                <Thread />
              </Channel>
            </div>
          </Chat>
        </div>
      </div>
    </div>
  );
};
export default ChatApp;
