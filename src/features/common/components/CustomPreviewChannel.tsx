import {
  Avatar,
  type ChannelPreviewUIComponentProps,
  useChatContext,
} from "stream-chat-react";

const CustomChannelPreview = ({
  channel,
  active,
  setActiveChannel,
}: ChannelPreviewUIComponentProps) => {
  const { client } = useChatContext();

  const channelName = Object.values(channel.state.members)
    .filter((m) => m.user?.id !== client.userID)
    .map((m) => m.user?.name)
    .join(", ");

  const lastMessage = channel.state.messages.at(-1)?.text ?? "";

  return (
    <button
      onClick={() => setActiveChannel?.(channel)}
      className={` w-full flex items-center gap-3 px-4 py-3 text-left
        hover:bg-gray-100 transition
        ${active ? "bg-gray-200 border-l-4 border-red-800  shadow-xl" : ""}
      `}
    >
      <Avatar name={channelName} />

      <div className="flex-1 ">
        <p className="font-semibold text-sm text-gray-900 truncate">
          {channelName}
        </p>
        <p className="text-xs text-gray-500 truncate">{lastMessage}</p>
      </div>
    </button>
  );
};

export default CustomChannelPreview;
