async function request(path, options = {}) {
  const response = await fetch(`/api${path}`, {
    credentials: "same-origin",
    ...options,
    headers: {
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      ...options.headers,
    },
  });
  if (response.status === 204) return null;
  const result = await response.json();
  if (!response.ok) throw new Error(result.error || `Request failed (${response.status}).`);
  return result;
}

export function getSession() {
  return request("/session");
}

export function authenticate(mode, credentials) {
  return request(`/auth/${mode}`, {
    method: "POST",
    body: JSON.stringify(credentials),
  });
}

export function saveData(data, revision) {
  return request("/data", {
    method: "PUT",
    headers: { "If-Match": '"' + revision + '"' },
    body: JSON.stringify(data),
  });
}

export function signOut() {
  return request("/auth/logout", { method: "POST" });
}
