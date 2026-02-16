import { api } from "./client";
import type { User, PaginatedUsersResponse } from "../types/user";

export async function fetchUsers(params?: { page?: number; limit?: number }) {
  const res = await api.get<PaginatedUsersResponse>("/api/v1/users", {
    params: {
      page: params?.page ?? 1,
      page_size: params?.limit ?? 10, // backend expects page_size
    },
  });
  return res.data;
}

export async function fetchUserById(id: string) {
  const res = await api.get<User>(`/api/v1/users/${id}`);
  return res.data;
}

export async function createUser(payload: Partial<User>) {
  const res = await api.post<User>("/api/v1/users", payload);
  return res.data;
}

export async function updateUser(id: string, payload: Partial<User>) {
  const res = await api.put<User>(`/api/v1/users/${id}`, payload);
  return res.data;
}
