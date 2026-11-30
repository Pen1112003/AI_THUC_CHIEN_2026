"use client";

import { useEffect, useState } from "react";
import { Briefcase, ExternalLink, Github, Linkedin, Mail, X } from "lucide-react";
import { fetchMemberById } from "@/lib/api";
import type { Member } from "@/lib/schemas";

interface MemberDetailModalProps {
  memberId: string | null;
  onClose: () => void;
}

export function MemberDetailModal({ memberId, onClose }: MemberDetailModalProps) {
  const [member, setMember] = useState<Member | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [reloadTick, setReloadTick] = useState(0);

  useEffect(() => {
    if (!memberId) {
      setMember(null);
      setError(null);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError(null);

    fetchMemberById(memberId)
      .then((data) => {
        if (!cancelled) {
          setMember(data);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : "Đã có lỗi khi tải chi tiết thành viên"
          );
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [memberId, reloadTick]);

  useEffect(() => {
    if (!memberId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [memberId, onClose]);

  if (!memberId) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Chi tiết hồ sơ thành viên"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-700 bg-slate-900 p-6 shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng chi tiết"
          className="absolute right-4 top-4 rounded-lg p-2 text-slate-400 transition hover:bg-slate-800 hover:text-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        {loading && (
          <div className="space-y-4 py-8" aria-busy="true">
            <div className="flex items-center gap-4">
              <div className="h-20 w-20 animate-pulse rounded-2xl bg-slate-800" />
              <div className="space-y-2">
                <div className="h-6 w-48 animate-pulse rounded bg-slate-800" />
                <div className="h-4 w-32 animate-pulse rounded bg-slate-800" />
              </div>
            </div>
            <div className="h-24 animate-pulse rounded-xl bg-slate-800" />
          </div>
        )}

        {!loading && error && (
          <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-6 text-center">
            <p className="text-sm text-rose-200">{error}</p>
            <button
              type="button"
              onClick={() => setReloadTick((n) => n + 1)}
              className="mt-4 rounded-lg bg-rose-600 px-4 py-2 text-sm font-medium text-white hover:bg-rose-500"
            >
              Thử lại
            </button>
          </div>
        )}

        {!loading && !error && member && (
          <div>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <img
                src={member.avatarUrl}
                alt={`Ảnh đại diện của ${member.name}`}
                className="h-20 w-20 rounded-2xl border border-slate-700 bg-slate-800 object-cover"
              />
              <div>
                <span className="inline-block rounded-full border border-indigo-500/40 bg-indigo-500/10 px-3 py-0.5 text-xs font-semibold text-indigo-300">
                  {member.role}
                </span>
                <h2 className="mt-1.5 text-2xl font-bold text-white">{member.name}</h2>
                <p className="text-sm font-medium text-indigo-300">{member.roleTitle}</p>
              </div>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-slate-300">
              {member.shortBio}
            </p>

            <div className="mt-6">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Kinh nghiệm
              </h3>
              <p className="mt-2 rounded-xl border border-slate-800 bg-slate-950/60 p-4 text-sm text-slate-200">
                {member.experience}
              </p>
            </div>

            <div className="mt-6">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Kỹ năng nổi bật
              </h3>
              <div className="mt-2 flex flex-wrap gap-2">
                {member.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-1 text-xs font-medium text-slate-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Dự án tiêu biểu</span>
              </h3>
              <div className="mt-2 space-y-3">
                {member.featuredProjects.map((project) => (
                  <div
                    key={project.name}
                    className="rounded-xl border border-slate-800 bg-slate-950/60 p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-semibold text-white">{project.name}</h4>
                      <span className="text-xs font-medium text-indigo-300">
                        {project.role}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm text-slate-300">{project.summary}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 border-t border-slate-800 pt-5">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Kênh liên hệ
              </h3>
              <div className="mt-3 flex flex-wrap gap-3">
                <a
                  href={member.contactLinks.email}
                  className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-500"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Email</span>
                </a>
                <a
                  href={member.contactLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:border-slate-500 hover:text-white"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  <span>LinkedIn</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={member.contactLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:border-slate-500 hover:text-white"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>GitHub</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
