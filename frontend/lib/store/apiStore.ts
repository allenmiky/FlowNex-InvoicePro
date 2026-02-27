"use client";

import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export type CreateClientPayload = {
  name: string;
  email: string;
  company?: string;
};

const API_BASE_URL = process.env.NEXT_PUBLIC_BACKEND_URL ?? "http://localhost:4000";

async function authHeaders() {
  const supabase = createSupabaseBrowserClient();
  const {
    data: { session }
  } = await supabase.auth.getSession();

  if (!session?.access_token) {
    throw new Error("Not authenticated");
  }

  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${session.access_token}`
  };
}

export async function createClient(payload: CreateClientPayload) {
  const response = await fetch(`${API_BASE_URL}/api/clients`, {
    method: "POST",
    headers: await authHeaders(),
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    const data = await response.json().catch(() => ({ message: "Request failed" }));
    throw new Error(data.message ?? "Request failed");
  }

  return response.json();
}
