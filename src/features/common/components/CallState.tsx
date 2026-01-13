import {
  CallingState,
  useCalls,
  useCallStateHooks,
} from "@stream-io/video-react-sdk";
import { VideoLayout } from "./VideoLayout";
import { useEffect, useRef, useState } from "react";
import IncomingCall from "./IncomingCall";
import { Video } from "lucide-react";
import { useChat } from "../../../context/ChatContext";

const CallStateRouter = () => {
  const { useCallCallingState } = useCallStateHooks();
  const callingState = useCallCallingState();
  const { incomingCall, setIncomingCall } = useChat();
  const calls = useCalls();
  const call = incomingCall || calls[0];
  const incomingAudioRef = useRef<HTMLAudioElement | null>(null);
  const outcomingAudioRef = useRef<HTMLAudioElement | null>(null);
  const [isCleaning, setIsCleaning] = useState(false);

  const handleEndCall = async () => {
    try {
      if (call.state.callingState === CallingState.RINGING) {
        await call.reject();
      } else {
        await call.leave();
      }
    } catch (err) {
      console.warn("Call cleanup skipped:", err);
    } finally {
      cleanup();
    }
  };

  const cleanup = () => {
    setIsCleaning(true);
    setIncomingCall(null);
  };

  //important when delete it call not work in second time
  useEffect(() => {
    if (!call) return;
    const onEnded = () => cleanup();
    call.on("call.ended", onEnded);
    call.on("call.rejected", onEnded);
    return () => {
      call.off("call.ended", onEnded);
      call.off("call.rejected", onEnded);
    };
  }, [call]);

  useEffect(() => {
    if (!incomingAudioRef.current) {
      incomingAudioRef.current = new Audio("/ringtone.mp3");
    }
    if (!outcomingAudioRef.current) {
      outcomingAudioRef.current = new Audio("/ringback.mp3");
    }

    if (callingState === CallingState.RINGING && !call?.isCreatedByMe) {
      incomingAudioRef.current.play();
    } else if (callingState === CallingState.RINGING && call?.isCreatedByMe) {
      outcomingAudioRef.current.play();
    } else {
      incomingAudioRef.current.pause();
      incomingAudioRef.current.currentTime = 0;
      outcomingAudioRef.current.pause();
      outcomingAudioRef.current.currentTime = 0;
    }

    return () => {
      incomingAudioRef.current?.pause();
      outcomingAudioRef.current?.pause();
    };
  }, [callingState, call, isCleaning]);

  if (
    !call ||
    isCleaning ||
    callingState === CallingState.LEFT ||
    callingState === CallingState.IDLE
  )
    return null;

  if (callingState === CallingState.RINGING && call.isCreatedByMe) {
    return (
      <div className="fixed inset-0 z-9999 flex items-center justify-center bg-black/80 backdrop-blur-md">
        <div className="bg-white p-10 rounded-3xl shadow-2xl flex flex-col items-center max-w-sm w-full">
          <div className="relative mb-6">
            <div className="absolute inset-0 rounded-full bg-red-500 animate-ping opacity-20" />
            <div className="w-24 h-24 bg-red-800 rounded-full flex items-center justify-center">
              <Video className="w-12 h-12 text-white" />
            </div>
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-1">Ringing...</h3>
        </div>
      </div>
    );
  }

  if (callingState === CallingState.RINGING) {
    return <IncomingCall call={call} onReject={handleEndCall} />;
  }

  if (
    callingState === CallingState.JOINED ||
    callingState === CallingState.JOINING
  ) {
    return (
      <div className="fixed inset-0 z-9999 bg-black/80 flex items-center justify-center">
        <div className="w-full h-full max-w-6xl max-h-[95vh] bg-black rounded-3xl overflow-hidden">
          <VideoLayout onLeave={handleEndCall} />
        </div>
      </div>
    );
  }

  return null;
};

export default CallStateRouter;
