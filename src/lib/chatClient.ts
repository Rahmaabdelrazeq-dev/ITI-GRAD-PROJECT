import { StreamVideoClient } from "@stream-io/video-react-sdk";
import api from "./axios";
import { StreamChat } from "stream-chat";

export const initChatClient = async () => {
  const { token, user } = await getStreamChatCredentials();

  // const client = StreamChat.getInstance(import.meta.env.VITE_STREAM_API_KEY);
  const apiKey = import.meta.env.VITE_STREAM_API_KEY;
  const client = new StreamChat(apiKey);

  const videoClient = StreamVideoClient.getOrCreateInstance({
    apiKey,
    user: {
      id: String(user.id),
      name: user.name || "User",
      image: user.image,
    },
    token,
  });
  if (!client.userID) {
    await client.connectUser(
      {
        id: user.id,
        name: user.name,
        image: user.image,
      },
      token
    );
  }

  return { chatClient: client, videoClient, user, token, apiKey };
};

export const getStreamChatCredentials = async () => {
  const res = await api.get(`stream/token`);
  return res.data;
};
