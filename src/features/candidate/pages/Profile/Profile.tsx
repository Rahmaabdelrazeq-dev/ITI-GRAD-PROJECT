import ProfileCard from "./profile/ProfileCard";
import ProfileSummarySection from "./profile/ProfileSummarySection";
import ProfileExperienceSection from "./profile/ProfileExperienceSection";
import ProfileEducationSection from "./profile/ProfileEducationSection";
import ProfileSkillsSection from "./profile/ProfileSkillsSection";
import ProfileSidebar from "./profile/ProfileSidebar";
import EditProfileModal from "../../component/application/EditProfileModal";
import ResumeUploadModal from "../../component/application/ResumeUploadModal";
import { useProfilePage } from "../../hooks/useCandidate/useProfilePage";

const Profile = () => {
  const {
    loading,
    error,
    updating,
    editField,
    showResumeUpload,
    displayName,
    displayEmail,
    displayAvatar,
    displayJobTitle,
    displayLocation,
    displayPhone,
    displayBio,
    displayEducation,
    displayExperience,
    displaySkills,
    displayResumeUrl,
    displayApplicationsCount,
    handleEdit,
    handleSave,
    setEditField,
    setShowResumeUpload,
    getEditTitle,
    getCurrentValue,
    handleResumeUpload,
  } = useProfilePage();

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="h-12 w-12 mx-auto animate-spin rounded-full border-4 border-fecaca border-t-991b1b" />
          <p className="mt-4 text-sm text-gray-600">Loading your profile...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="max-w-md text-center px-6">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-100 mx-auto">
            <svg
              className="h-6 w-6 text-red-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Unable to load profile
          </h3>
          <p className="text-sm text-gray-600 mb-6">
            Failed to load your profile data. Please try again.
          </p>
          <div className="flex gap-3 justify-center">
            <button
              onClick={() => window.location.reload()}
              className="rounded-full border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Retry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <main className="mx-auto flex max-w-6xl flex-col lg:flex-row gap-6 px-4 sm:px-6 pb-8 pt-6">
        <section className="flex-1 space-y-4 mb-6 lg:mb-0">
          <ProfileCard
            name={displayName}
            email={displayEmail}
            avatar={displayAvatar}
            jobTitle={displayJobTitle}
            location={displayLocation}
            phone={displayPhone}
            resumeUrl={displayResumeUrl}
            onEdit={handleEdit}
            onUploadResume={() => setShowResumeUpload(true)}
          />

          <ProfileSummarySection bio={displayBio} onEdit={handleEdit} />

          <ProfileExperienceSection
            experience={displayExperience}
            onEdit={handleEdit}
          />

          <ProfileEducationSection
            education={displayEducation}
            onEdit={handleEdit}
          />

          <ProfileSkillsSection skills={displaySkills} />
        </section>

        <ProfileSidebar
          applicationsCount={displayApplicationsCount}
          phone={displayPhone}
          location={displayLocation}
          onEdit={handleEdit}
        />
      </main>

      {editField && (
        <EditProfileModal
          isOpen={true}
          onClose={() => setEditField(null)}
          onSave={handleSave}
          field={editField}
          currentValue={getCurrentValue(editField)}
          title={getEditTitle(editField)}
        />
      )}

      {showResumeUpload && (
        <ResumeUploadModal
          isOpen={showResumeUpload}
          onClose={() => setShowResumeUpload(false)}
          onUpload={handleResumeUpload}
        />
      )}

      {updating && (
        <div className="fixed inset-0 bg-black/20 flex items-center justify-center z-40">
          <div className="bg-white rounded-lg px-6 py-4 shadow-xl flex items-center gap-3">
            <div className="h-5 w-5 animate-spin rounded-full border-2 border-fecaca border-t-991b1b" />
            <span className="text-sm font-medium text-gray-900">
              Updating profile...
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
