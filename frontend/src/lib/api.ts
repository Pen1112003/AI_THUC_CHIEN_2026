import {
  MemberSchema,
  MembersResponseSchema,
  type Member,
  type MembersResponse,
  type RoleFilter,
} from "./schemas";

const DEFAULT_API_BASE = "http://localhost:8080";

export function getApiBaseUrl(): string {
  return process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, "") || DEFAULT_API_BASE;
}

export async function fetchMembers(role: RoleFilter = "All"): Promise<MembersResponse> {
  const base = getApiBaseUrl();
  const url =
    role === "All"
      ? `${base}/api/members`
      : `${base}/api/members?role=${encodeURIComponent(role)}`;

  const res = await fetch(url, {
    headers: { Accept: "application/json" },
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(`Không thể tải danh sách thành viên (HTTP ${res.status})`);
  }

  const json: unknown = await res.json();
  return MembersResponseSchema.parse(json);
}

export async function fetchMemberById(id: string): Promise<Member> {
  const base = getApiBaseUrl();
  const res = await fetch(`${base}/api/members/${encodeURIComponent(id)}`, {
    headers: { Accept: "application/json" },
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(`Không thể tải hồ sơ thành viên (HTTP ${res.status})`);
  }

  const json: unknown = await res.json();
  return MemberSchema.parse(json);
}
