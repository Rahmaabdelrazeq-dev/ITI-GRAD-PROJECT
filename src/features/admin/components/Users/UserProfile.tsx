import { useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import Skeleton from "react-loading-skeleton";
import { toast } from "react-toastify";
import { useUserInfo } from "../../hooks/Users/useUserInfo";
import CandidateProfileView from "./CandidateProfile";
import EmployerProfileView from "./EmployerProfile";


const UserProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { fetchUser, user, isPending, error } = useUserInfo();

  useEffect(() => {
    if (id) {
      fetchUser(Number(id));
    }
  }, [id]);

  useEffect(() => {
    if (user?.type === "admin") {
      toast.info("Admin doesn't have a profile. Redirecting...");
      const timer = setTimeout(() => {
        navigate("/adminlayout/users");
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [user, navigate]);

  if (isPending)
    return (
      <div className="min-h-[85vh] flex items-center justify-center">
        <Skeleton count={5} />
      </div>
    );

  if (error)
    return (
      <div className="min-h-[85vh] flex items-center justify-center">
        <h1>Can't load user profile</h1>
      </div>
    );

  if (user?.type === "admin") {
    return (
      <div className="min-h-[85vh] flex items-center justify-center">
        <p className="text-gray-500">Admin profile not available</p>
      </div>
    );
  }

  if (user?.type === "candidate") {
    return <CandidateProfileView user={user} />;
  }

  if (user?.type === "employer") {
    return <EmployerProfileView user={user} />;
  }

  return null;
};

export default UserProfile;
