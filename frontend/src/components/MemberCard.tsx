"use client";

import { ArrowUpRight } from "lucide-react";
import type { Member, Role } from "@/lib/schemas";

const ROLE_BADGE_STYLES: Record<Role, string> = {
  PM: "border-amber-500/40 bg-amber-500/10 text-amber-300",
  BA: "border-emerald-500/40 bg-emerald-500/10 text-emerald-300",
  FE: "border-sky-500/40 bg-sky-500/10 text-sky-300",
  BE: "border-violet-500/40 bg-violet-500/10 text-violet-300",
};

interface MemberCardProps {
  member: Member;
  onSelect: (id: string) => void;
}

export function MemberCard({ member, onSelect }: MemberCardProps) {
  const badgeStyle = ROLE_BADGE_STYLES[member.role];

  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/70 p-6 transition hover:-translate-y-1 hover:border-indigo-500/50 hover:bg-slate-900">
      <div>
        <div className="flex items-start justify-between gap-4">
          <img
            src={member.avatarUrl}
            alt={`Ảnh đại diện của ${member.name}`}
            className="h-16 w-16 rounded-2xl border border-slate-700 bg-slate-800 object-cover"
          />
          <span
            className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${badgeStyle}`}
          >
            {member.role}
          </span>
        </div>

        <h3 className="mt-4 text-lg font-semibold text-white">{member.name}</h3>
        <p className="text-sm font-medium text-indigo-300">{member.roleTitle}</p>

        <p className="mt-3 text-sm leading-relaxed text-slate-300">
          {member.shortBio}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {member.skills.map((skill) => (
            <span
              key={skill}
              className="rounded-md border border-slate-700/80 bg-slate-800/80 px-2.5 py-1 text-xs text-slate-300"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6 border-t border-slate-800 pt-4">
        <button
          type="button"
          onClick={() => onSelect(member.id)}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-800/60 px-4 py-2.5 text-sm font-medium text-white transition hover:border-indigo-500 hover:bg-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-400"
        >
          <span>Xem chi tiết</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
