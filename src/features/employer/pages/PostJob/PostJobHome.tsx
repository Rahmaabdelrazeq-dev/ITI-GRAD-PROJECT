import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import { Button } from "../../../common/components/Button";
import { Link } from "react-router-dom";

export const PostJobHome = () => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-center gap-12 p-8 md:p-16 min-h-[70vh] mt-7">
      {/* TEXT */}
      <div className="md:w-1/2 flex flex-col items-center text-center space-y-6">
        <h1 className="text-4xl md:text-5xl font-bold leading-snug">
          Let's make your next great hire. Fast.
        </h1>

        <Link to="/employerlayout/createnew">
          <Button className="h-10 px-10 text-white font-bold rounded-2xl bg-linear-to-r hover:bg-red-900 active:bg-red-950 whitespace-nowrap shadow-xl hover:shadow-2xl">
            Post a Job
          </Button>
        </Link>
      </div>

      {/* ANIMATION */}
      <div className="md:w-1/2 flex justify-center">
        <DotLottieReact
          src="/icons/post.lottie"
          loop
          autoplay
          className="w-80 h-80 md:w-96 md:h-96"
        />
      </div>
    </div>
  );
};
