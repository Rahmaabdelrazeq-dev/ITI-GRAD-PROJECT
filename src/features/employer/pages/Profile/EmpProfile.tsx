import { useEmployerProfile } from "../../hooks/useEmployerProfile";
import { useUpdateEmployerProfile } from "../../hooks/useUpdateEmployerProfile";
import {  type ProfileFormData } from "../../../../lib/schemas/emp-profile-schema";
import { useState } from "react";
import { buildProfilePayload } from "../../utils/profilePayload";
import { mapProfileToForm } from "../../utils/mapProfileToForm";
import { MainCard } from "./MainCard";
import { EditProfileModal } from "../../pages/Profile/EditProfileModal";
import { DetailsCard } from "./DetailsCard";


export default function EmployerProfilePage() {
  const { data: profile, isPending } = useEmployerProfile();
  const { mutate: updateProfile, isPending: isUpdating } = useUpdateEmployerProfile();
  const [openModal, setOpenModal] = useState(false);

  if (isPending) return <p>Loading...</p>;

  const handleSubmitProfile = (data: ProfileFormData) => {
    if (!profile) return;
    const payload = buildProfilePayload(data, profile);
    updateProfile(payload, { onSuccess: () => setOpenModal(false) });
  };

  return (
    <>
    <div className="max-w-4xl mx-auto px-6 py-2">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Account Settings</h1>
      <MainCard profile={profile} onEdit={() => setOpenModal(true)} />
      {profile && <DetailsCard profile={profile}/>}
      <EditProfileModal
        open={openModal}
        onClose={() => setOpenModal(false)}
        onSubmit={handleSubmitProfile}
        defaultValues={profile ? mapProfileToForm(profile) : {} as ProfileFormData}
        isUpdating={isUpdating}/>
    </div>
    </>
  );
}

