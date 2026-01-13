import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCandidateInfo } from "./useCandidateInfo";
import type { UpdateCandidatePayload } from "../../../../type/candidate";
import type { EditField } from "../../../../type/profile";
import { getLocationAddress } from "../../../../utils/profile";
import { useAppliedJobs } from "../job/useAppliedJobs";

export const useProfilePage = () => {
  const navigate = useNavigate();
  const {
    data,
    loading,
    error,
    save,
    updating,
    handleResumeUpload: uploadResume,
  } = useCandidateInfo();

  const [editField, setEditField] = useState<EditField | null>(null);
  const [showResumeUpload, setShowResumeUpload] = useState(false);
  const [displayLocation, setDisplayLocation] = useState("");
  const [displaySkills, setDisplaySkills] = useState<string[]>([]);
  const { data: appliedJobsData } = useAppliedJobs();

  useEffect(() => {
    if (data) {
      const location = getLocationAddress(data.location);
      setDisplayLocation(location);

      const skills =
        data.skills_details?.map((skill) =>
          typeof skill === "string" ? skill : skill.name
        ) || [];
      setDisplaySkills(skills);
    }
  }, [data]);

  useEffect(() => {
    const token = localStorage.getItem("token") || sessionStorage.getItem("token");
    if (!token) {
      navigate("/auth/signin");
    }
  }, [navigate]);

  const handleEdit = (field: EditField) => {
    setEditField(field);
  };

  const handleSave = async (payload: UpdateCandidatePayload) => {
    await save(payload);
    setEditField(null);
  };

  const getEditTitle = (field: EditField): string => {
    const titles: Record<EditField, string> = {
      bio: "Edit Summary",
      job_title: "Edit Job Title",
      phone: "Edit Phone Number",
      location: "Edit Location",
      education: "Edit Education",
      experience: "Edit Work Experience",
      skills: "Edit Skills",
    };
    return titles[field];
  };

  const getCurrentValue = (field: EditField): string => {
    if (field === "skills") return displaySkills.join(", ");
    if (field === "location") return displayLocation;
    return (data as any)?.[field] || "";
  };

  const displayName = data?.user?.name || "User";
  const displayEmail = data?.user?.email || "";
  const displayAvatar = data?.user?.avatar || "";
  const displayJobTitle = data?.job_title || "Add your job title";
  const displayPhone = data?.phone || "Add your phone number";
  const displayBio =
    data?.bio ||
    "Tell employers about your experience, skills, and what you are looking for.";
  const displayEducation = data?.education || "";
  const displayExperience = data?.experience || "";
  const displayResumeUrl = data?.resume_url || "";

  const displayApplicationsCount = appliedJobsData?.meta?.total ?? 0;

  const handleResumeUpload = async (file: File, skillIds?: number[]) => {
    console.log("📤 useProfilePage: Received skill IDs:", skillIds);
    await uploadResume(file, skillIds);
  };

  return {
    data,
    loading,
    error,
    updating,
    editField,
    showResumeUpload,
    displayLocation,
    displaySkills,
    displayName,
    displayEmail,
    displayAvatar,
    displayJobTitle,
    displayPhone,
    displayBio,
    displayEducation,
    displayExperience,
    displayResumeUrl,
    displayApplicationsCount,
    handleEdit,
    handleSave,
    setEditField,
    setShowResumeUpload,
    getEditTitle,
    getCurrentValue,
    handleResumeUpload,
  };
};
