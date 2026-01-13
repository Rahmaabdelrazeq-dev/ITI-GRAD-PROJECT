import { useEffect, useState } from "react";
import { Channel as StreamChannel } from "stream-chat";
import {
  Chat,
  Channel,
  Window,
  MessageList,
  MessageInput,
  Thread,
} from "stream-chat-react";
import "stream-chat-react/dist/css/v2/index.css";
import { useParams } from "react-router";
import { Loader2 } from "lucide-react";
import { useChat } from "../../../../context/ChatContext";
import "./chat-theme.css";
import CustomChannelHeader from "../../../common/components/ChannelHeader";
import type { Call } from "@stream-io/video-client";

const ChatCandidate = () => {
  const { client, userInfo } = useChat();
  const [channel, setChannel] = useState<StreamChannel | null>(null);
  const [activeCall, setActiveCall] = useState<Call | null>(null);
  const { id: candidateId } = useParams<{ id: string }>();

  useEffect(() => {
    if (!client || !userInfo?.id || !candidateId) return;

    const init = async () => {
      try {
        const newChannel = client.channel("messaging", {
          members: [String(userInfo.id), String(candidateId)],
        });

        await newChannel.watch();
        setChannel(newChannel);
      } catch (error) {
        console.error("Failed to init Stream Chat channel", error);
      }
    };

    init();
    return () => {
      activeCall?.leave();
      setActiveCall(null);
    };
  }, [candidateId, client, userInfo]);

  if (!client || !userInfo || !channel) {
    return (
      <div className="flex h-[85vh] justify-center items-center ">
        <Loader2 className="w-10 h-10 animate-spin text-red-800" />
      </div>
    );
  }

  return (
    <div className="relative w-full h-[82vh]">
      {/* {activeCall && (
        <div className="absolute inset-0 z-999 bg-black flex flex-col">
          <StreamCall call={activeCall}>
            <VideoLayout
              onLeave={() => {
                activeCall.leave();
                setActiveCall(null);
              }}
            />
          </StreamCall>
        </div>
      )} */}
      <div className="max-w-4xl border border-gray-200 bg-white m-auto rounded-xl pb-4 shadow-sm overflow-hidden ">
        <Chat client={client} theme="str-chat-candidate">
          <div className="flex w-full md:h-[83vh] h-screen justify-center items-center overflow-hidden my-chat-theme">
            <Channel channel={channel}>
              <div className="flex flex-row flex-1 h-full">
                <Window>
                  <CustomChannelHeader
                    onStartCall={(call) => setActiveCall(call)}
                  />
                  <MessageList />
                  <MessageInput audioRecordingEnabled />
                </Window>
                <Thread />
              </div>
            </Channel>
          </div>
        </Chat>
      </div>
    </div>
  );
};
export default ChatCandidate;
