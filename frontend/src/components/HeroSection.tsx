"use client";

import { ArrowDown, Mail, Sparkles, Users } from "lucide-react";
import type { TeamInfo } from "@/lib/schemas";

interface HeroSectionProps {
  team: TeamInfo | null;
}

const FALLBACK_TEAM: TeamInfo = {
  name: "AI_THUC_CHIEN_2026 Team",
  slogan:
    "Xây dựng sản phẩm số chuẩn mực từ Phân tích nghiệp vụ đến Triển khai thực chiến",
  description:
    "Đội ngũ 4 thành viên chuyên trách PM, BA, FE, BE phối hợp theo quy trình SDLC hiện đại để tạo ra các ứng dụng web gọn gàng, tốc độ cao và dễ mở rộng.",
  contactEmail: "nguyenductuan1101@gmail.com",
};

export function HeroSection({ team }: HeroSectionProps) {
  const info = team ?? FALLBACK_TEAM;

  return (
    <section
      aria-labelledby="hero-title"
      className="relative overflow-hidden border-b border-slate-800/80 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-500/20 via-transparent to-transparent"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3.5 py-1.5 text-xs font-medium text-indigo-300">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          <span>4 Chuyên môn cốt lõi · PM · BA · FE · BE</span>
        </div>

        <h1
          id="hero-title"
          className="mt-6 max-w-4xl text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl"
        >
          {info.name}
        </h1>

        <p className="mt-4 max-w-3xl text-lg font-medium text-indigo-200 sm:text-xl">
          {info.slogan}
        </p>

        <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
          {info.description}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href="#team-members"
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25 transition hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2 focus:ring-offset-slate-950"
          >
            <Users className="h-4 w-4" aria-hidden="true" />
            <span>Xem đội ngũ (4 thành viên)</span>
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href={`mailto:${info.contactEmail}`}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-500 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:ring-offset-slate-950"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>Liên hệ hợp tác</span>
          </a>
        </div>
      </div>
    </section>
  );
}
