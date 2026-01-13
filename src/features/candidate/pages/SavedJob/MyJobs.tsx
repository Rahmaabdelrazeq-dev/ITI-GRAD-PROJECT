import { Button } from "../../../common/components/Button";
import { Outlet, useLocation, useNavigate } from "react-router-dom";

export default function MyJobsLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const activeTab = location.pathname.includes("/applied")
    ? "applied"
    : "saved";

  const handleTabChange = (tab: "saved" | "applied") => {
    navigate(tab === "saved" ? "/app/myjobs/saved" : "/app/myjobs/applied");
  };

  return (
    <main className="py-3 bg-gray-50 min-h-[85vh]">
      <div className="max-w-6xl mx-auto pt-8 px-4 sm:px-6 lg:px-8 py-15">
        <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center">
          My Jobs
        </h1>

        {/* Tabs */}
        <div className=" mb-6">
          <div className="flex justify-center">
            <Button
              onClick={() => handleTabChange("saved")}
              className={`font-medium transition-colors w-sm rounded-e-none
                ${
                  activeTab === "saved"
                    ? " text-white bg-red-900"
                    : " text-gray-500 hover:text-red-900"
                }`}
            >
              Saved
            </Button>

            <Button
              onClick={() => handleTabChange("applied")}
              className={`font-medium transition-colors w-sm rounded-s-none
                ${
                  activeTab === "applied"
                    ? " text-white bg-red-900"
                    : " bg-white hover:text-red-900"
                }`}
            >
              Applied
            </Button>
          </div>

          <div className="mt-2 h-80 overflow-y-auto pr-2">
            <Outlet />
          </div>
        </div>
      </div>
    </main>
  );
}
