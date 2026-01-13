import api from "../axios";

export const fetchAnalytics = async () => {
  const res = await api.get(`dashboard/stats/employer`);
  return res.data.data;
};
