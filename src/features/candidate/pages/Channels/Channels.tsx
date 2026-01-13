import { useEffect } from "react";
import { useChat } from "../../../../context/ChatContext";
import type { ChannelFilters } from "stream-chat";

const Channels = () => {
  const { client } = useChat();

  useEffect(() => {
    const getChannels = async () => {
      if (!client) return;

      const filters: ChannelFilters = {
        type: "team",
      } as ChannelFilters;

      const channels = await client.queryChannels(filters);
      console.log("channels", channels);
    };

    getChannels();
  }, [client]);

  return <div></div>;
};

export default Channels;
