import { useEffect } from "react";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import NavBar from "./features/candidate/component/NavBar";
import { Footer } from "./features/common/components/Footer";
import { useCandidateInfo } from "./features/candidate/hooks/useCandidate/useCandidateInfo";

const App = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { data, loading } = useCandidateInfo();

  useEffect(() => {
    if (!loading && data) {
      const hasResume = !!data.resume_url;
      const onboardingDone = sessionStorage.getItem("onboardingDone") === "true";
      const isOnOnboardingPage = location.pathname === "/app/onboarding";

      if (!hasResume && !onboardingDone && !isOnOnboardingPage) {
        navigate("/app/onboarding", { replace: true });
      }
    }
  }, [data, loading, navigate, location.pathname]);

  return (
    <div className="flex flex-col min-h-screen">
      <NavBar />
      <main className="flex-1 bg-gray-50">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default App;
