import { api, authStorage } from "./api.js";

export interface LoginPayload {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user?: {
    id?: string;
    email?: string;
    name?: string;
    role?: string;
  };
}

export async function loginAdmin(payload: LoginPayload): Promise<LoginResponse> {
  const { data } = await api.post<LoginResponse>("/auth/login", payload);

  if (data.token) {
    authStorage.setToken(data.token);
  }

  return data;
}

export function logoutAdmin(): void {
  authStorage.clearToken();
}