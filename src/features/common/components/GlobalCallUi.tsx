import { StreamCall, useCalls } from "@stream-io/video-react-sdk";

import CallState from "./CallState";

export const GlobalCallUI = () => {
  const calls = useCalls();
  const call = calls[0];

  if (!call) return null;

  return (
    <StreamCall call={call}>
      <CallState />
    </StreamCall>
  );
};
