const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

type RequestMethod = "GET" | "POST" | "PATCH" | "DELETE";

interface FetchOptions {
  method?: RequestMethod;
  headers?: Record<string, string>;
  body?: any;
}

async function fetchAPI(endpoint: string, options: FetchOptions = {}) {
  const { method = "GET", headers = {}, body } = options;

  const config: RequestInit = {
    method,
    headers: {
      "Content-Type": "application/json",
      ...headers,
    },
  };

  if (typeof window !== "undefined") {
    const token = localStorage.getItem("token");
    if (token) {
      (config.headers as Record<string, string>)["Authorization"] =
        `Bearer ${token}`;
    }
  }

  if (body) {
    config.body = JSON.stringify(body);
  }

  const response = await fetch(`${API_URL}${endpoint}`, config);

  if (!response.ok) {
    if (response.status === 401 && typeof window !== "undefined") {
      localStorage.removeItem("token");
      // Optional: Redirect to login
      // window.location.href = '/login';
    }
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || "An error occurred");
  }

  // Handle 204 No Content
  if (response.status === 204) {
    return null;
  }

  return response.json();
}

export const api = {
  get: (endpoint: string) => fetchAPI(endpoint, { method: "GET" }),
  post: (endpoint: string, body: any) =>
    fetchAPI(endpoint, { method: "POST", body }),
  patch: (endpoint: string, body: any) =>
    fetchAPI(endpoint, { method: "PATCH", body }),
  delete: (endpoint: string) => fetchAPI(endpoint, { method: "DELETE" }),
};
