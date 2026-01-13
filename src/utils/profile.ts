// src/utils/profile.ts
export const getLocationAddress = (location: unknown): string => {
  if (!location) return "";

  if (
    typeof location === "object" &&
    !Array.isArray(location) &&
    location !== null
  ) {
    const loc = location as { address?: string };
    return loc.address || "";
  }

  if (typeof location === "string") return location;

  return "";
};
