import type { Call } from "@stream-io/video-react-sdk";
import { Video } from "lucide-react";

const IncomingCall = ({
  call,
  onReject,
}: {
  call: Call;
  onReject: () => void;
}) => {
  return (
    <div className="fixed inset-0 z-9999 flex items-center justify-center bg-black/80 backdrop-blur-md">
      <div className="bg-white p-10 rounded-3xl shadow-2xl flex flex-col items-center max-w-sm w-full">
        <div className="relative mb-6">
          <div className="absolute inset-0 rounded-full bg-red-500 animate-ping opacity-20" />
          <div className="w-24 h-24 bg-red-800 rounded-full flex items-center justify-center">
            <Video className="w-12 h-12 text-white" />
          </div>
        </div>
        <h3 className="text-2xl font-bold text-gray-900 mb-1">Incoming Call</h3>
        <p className="text-gray-500 mb-8 text-center">
          {call.state.createdBy?.name || "User"} is calling you…
        </p>
        <div className="flex gap-4 w-full">
          <button
            onClick={() => call.join()}
            className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white py-2 rounded-lg font-bold"
          >
            Accept
          </button>
          <button
            onClick={onReject}
            className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 rounded-lg font-bold"
          >
            Decline
          </button>
        </div>
      </div>
    </div>
  );
};
export default IncomingCall;
