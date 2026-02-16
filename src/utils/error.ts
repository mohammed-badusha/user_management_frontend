import axios from "axios";

interface ApiErrorResponse {
  detail?: string;
}

export function getErrorMessage(err: unknown): string {
  if (axios.isAxiosError(err)) {
    const detail = (err.response?.data as ApiErrorResponse)?.detail;
    return detail || err.message || "Request failed";
  }

  if (err instanceof Error) return err.message;

  return "Something went wrong";
}