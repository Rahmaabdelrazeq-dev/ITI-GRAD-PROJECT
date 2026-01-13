import type { ProfileFormData } from "../../../lib/schemas/emp-profile-schema";
import type { EmployerProfileData } from "../../../type/employerprofile";

export const buildProfilePayload = (data: ProfileFormData,profileData: EmployerProfileData) => {
  return {
    company_name: data.company_name,
    industry: data.industry,
    about: data.about || "",
    website: data.website || "",
    email: sessionStorage.getItem("userEmail") || localStorage.getItem("userEmail") || "",
    country_id: profileData.location?.country_id,
    city_id: profileData.location?.city_id,
    address: data.address,
  };
};
