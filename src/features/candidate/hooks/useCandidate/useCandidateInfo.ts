import { useEffect, useState } from "react";
import type { CandidateInfo } from "../../../../type/candidate";
import {
  getCandidateInfo,
  updateCandidateInfo,
  uploadResume,
  type UpdateCandidatePayload,
} from "../../../../lib/candidate";

export function useCandidateInfo() {
  const [data, setData] = useState<CandidateInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);
      const info = await getCandidateInfo();
      setData(info.data);
      setError(null);
      console.log(" Data loaded:", info);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to load profile";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("token") || sessionStorage.getItem("token");

    if (!token) {
      setLoading(false);
      setError("No authentication token found. Please log in.");
      return;
    }

    loadData();
  }, []);

  const save = async (payload: UpdateCandidatePayload) => {
    const token = localStorage.getItem("token") || sessionStorage.getItem("token");

    if (!token) {
      throw new Error("No authentication token found.");
    }

    try {
      setUpdating(true);
      console.log(" Saving payload:", payload);

      // Save the data
      await updateCandidateInfo(payload);

      // FORCE REFRESH - Fetch fresh data from backend
      console.log(" Force refreshing data...");
      const freshData = await getCandidateInfo();
      setData(freshData.data);
      setError(null);

      console.log(" Save complete! Fresh data:", freshData);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to update profile";
      setError(message);
      throw err;
    } finally {
      setUpdating(false);
    }
  };

  const handleResumeUpload = async (file: File, skillIds?: number[]) => {
    const token = localStorage.getItem("token") || sessionStorage.getItem("token");
    console.log("📤 useCandidateInfo: Received skill IDs:", skillIds);

    if (!token) {
      throw new Error("No authentication token found.");
    }

    try {
      setUpdating(true);
      await uploadResume(file, skillIds);

      const freshData = await getCandidateInfo();
      setData(freshData.data);
      setError(null);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to upload resume";
      setError(message);
      throw err;
    } finally {
      setUpdating(false);
    }
  };

  return { data, loading, updating, error, save, handleResumeUpload };
}
