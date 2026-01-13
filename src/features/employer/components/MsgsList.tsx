import { useNavigate } from "react-router";
import ReactTimeAgo from "react-time-ago";
import NavContainer from "./NavContainer";
import type { MsgListProps } from "../../../type/chat";

const MsgsList = ({ msgs, setShowMsgs }: MsgListProps) => {
  const navigator = useNavigate();
  return (
    <div>
      <NavContainer
        title="Messages"
        children={
          <>
            {msgs?.length ? (
              msgs.map((msg, index) => (
                <div
                  key={index}
                  className={`notification-item px-4 py-3 border-b border-gray-200  last:border-b-0 bg-red-50 `}
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <div className="flex justify-between items-start gap-3">
                    <div className="flex-1 cursor-pointer">
                      <div className="flex justify-between items-center gap-2">
                        <p className="text-sm font-semibold text-gray-800">
                          {msg.sender}
                        </p>
                        <span className="h-2 w-2 bg-red-700 rounded-full shrink-0"></span>
                      </div>
                      <p className="text-xs text-gray-600 mt-1.5 leading-relaxed">
                        {msg.msg}
                      </p>
                      <p className="text-xs text-gray-400 mt-2">
                        {<ReactTimeAgo date={msg.time} locale="en-US" />}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-8 text-center"></div>
            )}
            <button
              onClick={() => {
                navigator("/employerlayout/chat");
                setShowMsgs();
              }}
            >
              <div className="p-4 bg-white">
                <p className="font-semibold text-sm text-cneter hover:text-red-800">
                  View All Messages
                </p>
              </div>
            </button>
          </>
        }
      />
    </div>
  );
};

export default MsgsList;
