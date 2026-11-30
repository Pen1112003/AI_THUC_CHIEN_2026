"use client";

import { useCallback, useEffect, useState } from "react";
import { AlertCircle, RefreshCw } from "lucide-react";
import { fetchMembers } from "@/lib/api";
import type { Member, RoleFilter as RoleFilterType, TeamInfo } from "@/lib/schemas";
import { HeroSection } from "./HeroSection";
import { MemberCard } from "./MemberCard";
import { MemberDetailModal } from "./MemberDetailModal";
import { MembersSkeleton } from "./MembersSkeleton";
import { RoleFilter } from "./RoleFilter";

export function TeamShowcase() {
  const [team, setTeam] = useState<TeamInfo | null>(null);
  const [members, setMembers] = useState<Member[]>([]);
  const [selectedRole, setSelectedRole] = useState<RoleFilterType>("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedMemberId, setSelectedMemberId] = useState<string | null>(null);

  const loadMembers = useCallback(async (role: RoleFilterType) => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchMembers(role);
      setTeam(data.team);
      setMembers(data.members);
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : "Không thể kết nối tới Backend API. Vui lòng thử lại."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadMembers(selectedRole);
  }, [selectedRole, loadMembers]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <HeroSection team={team} />

      <main
        id="team-members"
        className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
      >
        <div className="flex flex-col justify-between gap-6 border-b border-slate-800 pb-8 md:flex-row md:items-end">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Đội ngũ thực chiến
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Chọn vai trò để lọc nhanh hoặc nhấn Xem chi tiết để tìm hiểu năng lực và liên hệ từng thành viên.
            </p>
          </div>
          <RoleFilter selectedRole={selectedRole} onSelectRole={setSelectedRole} />
        </div>

        <div className="mt-10">
          {loading && <MembersSkeleton />}

          {!loading && error && (
            <div
              role="alert"
              className="flex flex-col items-center justify-center rounded-2xl border border-rose-500/30 bg-rose-500/10 px-6 py-12 text-center"
            >
              <AlertCircle className="h-10 w-10 text-rose-400" aria-hidden="true" />
              <h3 className="mt-3 text-lg font-semibold text-white">
                Không tải được dữ liệu thành viên
              </h3>
              <p className="mt-1 max-w-md text-sm text-rose-200">{error}</p>
              <button
                type="button"
                onClick={() => void loadMembers(selectedRole)}
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-rose-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-rose-500 focus:outline-none focus:ring-2 focus:ring-rose-400"
              >
                <RefreshCw className="h-4 w-4" aria-hidden="true" />
                <span>Thử lại</span>
              </button>
            </div>
          )}

          {!loading && !error && members.length === 0 && (
            <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-10 text-center text-sm text-slate-400">
              Không có thành viên nào thuộc vai trò đã chọn.
            </div>
          )}

          {!loading && !error && members.length > 0 && (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {members.map((member) => (
                <MemberCard
                  key={member.id}
                  member={member}
                  onSelect={(id) => setSelectedMemberId(id)}
                />
              ))}
            </div>
          )}
        </div>
      </main>

      <footer
        id="contact"
        className="border-t border-slate-800/80 bg-slate-950 py-8 text-center text-xs text-slate-500"
      >
        <p>
          © 2026 {team?.name ?? "AI_THUC_CHIEN_2026 Team"} · Built with open-sdlc-skills
        </p>
      </footer>

      <MemberDetailModal
        memberId={selectedMemberId}
        onClose={() => setSelectedMemberId(null)}
      />
    </div>
  );
}
