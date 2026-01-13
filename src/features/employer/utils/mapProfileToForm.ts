import type { EmployerProfileData } from "../../../type/employerprofile";

export const mapProfileToForm = (profile: EmployerProfileData) => ({
  company_name: profile.company_name || "",
  industry: profile.industry || "",
  about: profile.about || "",
  website: profile.website || "",
  address: profile.location?.address || "",
});