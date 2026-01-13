import {
  CallControls,
  CallingState,
  SpeakerLayout,
  StreamTheme,
  useCallStateHooks,
} from "@stream-io/video-react-sdk";
import "@stream-io/video-react-sdk/dist/css/styles.css";
import type { VideoLayoutProps } from "../../../type/chat";
import { Loader2 } from "lucide-react";

export const VideoLayout = ({ onLeave }: VideoLayoutProps) => {
  const { useCallCallingState } = useCallStateHooks();
  const callingState = useCallCallingState();

  if (callingState === CallingState.LEFT) return;

  if (callingState == CallingState.JOINING) {
    return (
      <div className="flex h-[85vh] justify-center items-center ">
        <Loader2 className="w-10 h-10 animate-spin text-red-800" />
      </div>
    );
  }

  return (
    <StreamTheme>
      <SpeakerLayout participantsBarPosition="bottom" />
      <CallControls onLeave={onLeave} />
    </StreamTheme>
  );
};
