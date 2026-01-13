import { useQuery } from "@tanstack/react-query";
import { getStreamChatCredentials } from "../../../../lib/chatClient";

export const useInitChatClient = () => {
  return useQuery({
    queryKey: ["initChatClient"],
    queryFn: getStreamChatCredentials,
  });
};
