import { clearTokens, getAccessToken, getRefreshToken, setTokens } from "./auth";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export type User = {
  id: number;
  username: string;
  email: string;
  display_name: string;
};

export type Meeting = {
  id: number;
  title: string;
  room_name: string;
  host: number;
  host_name: string;
  is_active: boolean;
  created_at: string;
};

export type JoinResponse = {
  token: string;
  url: string;
  room_name: string;
  identity: string;
  name: string;
  meeting?: Meeting;
};

class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

function parseApiError(data: Record<string, unknown>): string {
  if (typeof data.detail === "string") {
    return data.detail;
  }

  if (Array.isArray(data.detail) && data.detail.length > 0) {
    const first = data.detail[0];
    if (typeof first === "string") return first;
  }

  for (const value of Object.values(data)) {
    if (Array.isArray(value) && value.length > 0 && typeof value[0] === "string") {
      return value[0];
    }
    if (typeof value === "string") {
      return value;
    }
  }

  if (typeof data.non_field_errors === "object" && Array.isArray(data.non_field_errors)) {
    const first = data.non_field_errors[0];
    if (typeof first === "string") return first;
  }

  return "Request failed";
}

async function refreshAccessToken(): Promise<string | null> {
  const refresh = getRefreshToken();
  if (!refresh) return null;

  const response = await fetch(`${API_URL}/api/auth/refresh/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refresh }),
  });

  if (!response.ok) {
    clearTokens();
    return null;
  }

  const data = await response.json();
  setTokens(data.access, refresh);
  return data.access as string;
}

async function request<T>(
  path: string,
  options: RequestInit = {},
  retry = true
): Promise<T> {
  const headers = new Headers(options.headers);
  const token = getAccessToken();

  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  if (options.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  let response: Response;

  try {
    response = await fetch(`${API_URL}${path}`, {
      ...options,
      headers,
    });
  } catch {
    throw new ApiError(
      "Cannot reach the server. Make sure the Django backend is running on port 8000.",
      0
    );
  }

  if (response.status === 401 && retry) {
    const newToken = await refreshAccessToken();
    if (newToken) {
      return request<T>(path, options, false);
    }
  }

  const data = (await response.json().catch(() => ({}))) as Record<
    string,
    unknown
  >;

  if (!response.ok) {
    throw new ApiError(parseApiError(data), response.status);
  }

  return data as T;
}

export const api = {
  register: (payload: {
    username: string;
    email: string;
    password: string;
    display_name?: string;
  }) =>
    request<User>("/api/auth/register/", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  login: async (username: string, password: string) => {
    const data = await request<{ access: string; refresh: string }>(
      "/api/auth/login/",
      {
        method: "POST",
        body: JSON.stringify({ username, password }),
      },
      false
    );
    setTokens(data.access, data.refresh);
    return data;
  },

  me: () => request<User>("/api/auth/me/"),

  listMeetings: () => request<Meeting[]>("/api/meetings/"),

  createMeeting: (title: string) =>
    request<Meeting>("/api/meetings/", {
      method: "POST",
      body: JSON.stringify({ title }),
    }),

  joinMeeting: (id: number) =>
    request<JoinResponse>(`/api/meetings/${id}/join/`, {
      method: "POST",
      body: JSON.stringify({}),
    }),

  joinByCode: (room_name: string) =>
    request<JoinResponse>("/api/meetings/join-by-code/", {
      method: "POST",
      body: JSON.stringify({ room_name }),
    }),

  getMeeting: (id: number) => request<Meeting>(`/api/meetings/${id}/`),

  logout: () => {
    clearTokens();
  },
};
