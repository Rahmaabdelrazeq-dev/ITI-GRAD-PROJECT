import { ChannelHeader, useChannelStateContext } from "stream-chat-react";
import { Call } from "@stream-io/video-react-sdk";
import { Video } from "lucide-react";
import { useChat } from "../../../context/ChatContext";

const CustomChannelHeader = ({
  onStartCall,
}: {
  onStartCall: (call: Call) => void;
}) => {
  const { channel } = useChannelStateContext();
  const { videoChatClient, setIncomingCall } = useChat();

  const startVideoCall = async () => {
    if (!videoChatClient || !channel) return;

    try {
      const shortId = Math.random().toString(36).substring(2, 8);
      const callId = `${channel.id?.substring(0, 50)}-${shortId}`;
      const call = videoChatClient.call("default", callId);

      await call.getOrCreate({
        ring: true,
        data: {
          custom: { channelCid: channel.cid },
          members: Object.values(channel.state.members).map((member) => ({
            user_id: member.user_id!,
            role: "call_member",
          })),
        },
      });
      setIncomingCall(call);

      //await call.join();
      onStartCall(call);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="flex items-center bg-linear-to-l from-red-950 to-red-800 justify-between w-full bg-white pr-4 -mt-4 h-18">
      <ChannelHeader />
      <button
        onClick={() => startVideoCall()}
        className="p-2 w-fit bg-transparent rounded-full transition-colors text-white hover:bg-red-900"
        title="Start Video Call"
      >
        <Video className="w-6 h-6" />
      </button>
    </div>
  );
};
export default CustomChannelHeader;
