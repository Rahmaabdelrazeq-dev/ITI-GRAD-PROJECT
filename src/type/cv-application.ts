export interface CVApplicationData {
  name: string;
  email: string;
  phone: string;
  bio: string;
  skills: number[];
  country_id: number;
  city_id: number;
  address: string;
}

export interface CVApplicationResponse {
  name: string;
  email: string;
  phone: string;
  bio: string;
  skills: number[];
  country_id: number;
  city_id: number;
  address: string;
}

export interface CVApplicationResult {
  success: boolean;
  data: CVApplicationResponse;
  message: string;
}
