import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { TeamShowcase } from "./TeamShowcase";
import type { Member, MembersResponse } from "@/lib/schemas";

const MOCK_MEMBERS: Member[] = [
  {
    id: "pm-01",
    name: "Nguyễn Đức Tuân",
    role: "PM",
    roleTitle: "Product / Project Manager",
    avatarUrl: "https://api.dicebear.com/9.x/initials/svg?seed=PM",
    shortBio: "Điều phối tiến độ và phạm vi MVP.",
    skills: ["Product Strategy", "SDLC"],
    experience: "3+ năm quản lý dự án.",
    featuredProjects: [
      {
        name: "AI_THUC_CHIEN_2026",
        role: "PM",
        summary: "Định nghĩa PRD và Sprint.",
      },
    ],
    contactLinks: {
      email: "mailto:nguyenductuan1101@gmail.com",
      linkedin: "https://www.linkedin.com/",
      github: "https://github.com/Pen1112003",
    },
  },
  {
    id: "ba-01",
    name: "Trần Minh Anh",
    role: "BA",
    roleTitle: "Business Analyst",
    avatarUrl: "https://api.dicebear.com/9.x/initials/svg?seed=BA",
    shortBio: "Phân tích nghiệp vụ và User Stories.",
    skills: ["SRS / PRD", "Acceptance Criteria"],
    experience: "2+ năm BA.",
    featuredProjects: [
      { name: "AI_THUC_CHIEN_2026", role: "BA", summary: "Chuẩn hóa AC1-AC5." },
    ],
    contactLinks: {
      email: "mailto:nguyenductuan1101@gmail.com",
      linkedin: "https://www.linkedin.com/",
      github: "https://github.com/Pen1112003",
    },
  },
  {
    id: "fe-01",
    name: "Lê Hoàng Nam",
    role: "FE",
    roleTitle: "Frontend Developer",
    avatarUrl: "https://api.dicebear.com/9.x/initials/svg?seed=FE",
    shortBio: "Phát triển giao diện responsive.",
    skills: ["React", "TypeScript"],
    experience: "2+ năm Frontend.",
    featuredProjects: [
      { name: "AI_THUC_CHIEN_2026", role: "FE", summary: "Xây dựng UI." },
    ],
    contactLinks: {
      email: "mailto:nguyenductuan1101@gmail.com",
      linkedin: "https://www.linkedin.com/",
      github: "https://github.com/Pen1112003",
    },
  },
  {
    id: "be-01",
    name: "Phạm Quốc Bảo",
    role: "BE",
    roleTitle: "Backend Developer",
    avatarUrl: "https://api.dicebear.com/9.x/initials/svg?seed=BE",
    shortBio: "Thiết kế REST API ổn định.",
    skills: ["Go", "REST API"],
    experience: "3+ năm Backend.",
    featuredProjects: [
      { name: "AI_THUC_CHIEN_2026", role: "BE", summary: "Xây dựng API." },
    ],
    contactLinks: {
      email: "mailto:nguyenductuan1101@gmail.com",
      linkedin: "https://www.linkedin.com/",
      github: "https://github.com/Pen1112003",
    },
  },
];

const MOCK_RESPONSE: MembersResponse = {
  team: {
    name: "AI_THUC_CHIEN_2026 Team",
    slogan: "Xây dựng sản phẩm số chuẩn mực",
    description: "Đội ngũ 4 thành viên PM, BA, FE, BE.",
    contactEmail: "nguyenductuan1101@gmail.com",
  },
  members: MOCK_MEMBERS,
};

describe("TeamShowcase", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("renders hero section and all 4 team members from API", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => MOCK_RESPONSE,
      })
    );

    render(<TeamShowcase />);

    expect(screen.getByLabelText("Đang tải danh sách thành viên")).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByText("Nguyễn Đức Tuân")).toBeInTheDocument();
    });

    expect(screen.getByText("Trần Minh Anh")).toBeInTheDocument();
    expect(screen.getByText("Lê Hoàng Nam")).toBeInTheDocument();
    expect(screen.getByText("Phạm Quốc Bảo")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Xem đội ngũ/i })).toHaveAttribute(
      "href",
      "#team-members"
    );
  });

  it("filters members by role when clicking RoleFilter buttons", async () => {
    const fetchMock = vi.fn().mockImplementation(async (url: string) => {
      if (url.includes("role=FE")) {
        return {
          ok: true,
          json: async () => ({
            team: MOCK_RESPONSE.team,
            members: MOCK_MEMBERS.filter((m) => m.role === "FE"),
          }),
        };
      }
      return { ok: true, json: async () => MOCK_RESPONSE };
    });
    vi.stubGlobal("fetch", fetchMock);

    render(<TeamShowcase />);

    await waitFor(() => {
      expect(screen.getByText("Nguyễn Đức Tuân")).toBeInTheDocument();
    });

    const feBtn = screen.getByRole("button", { name: "FE" });
    fireEvent.click(feBtn);

    await waitFor(() => {
      expect(screen.queryByText("Nguyễn Đức Tuân")).not.toBeInTheDocument();
    });
    expect(screen.getByText("Lê Hoàng Nam")).toBeInTheDocument();
    expect(feBtn).toHaveAttribute("aria-pressed", "true");
  });

  it("opens member detail modal and shows contact links", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockImplementation(async (url: string) => {
        if (url.endsWith("/api/members/pm-01")) {
          return { ok: true, json: async () => MOCK_MEMBERS[0] };
        }
        return { ok: true, json: async () => MOCK_RESPONSE };
      })
    );

    render(<TeamShowcase />);

    await waitFor(() => {
      expect(screen.getByText("Nguyễn Đức Tuân")).toBeInTheDocument();
    });

    const detailButtons = screen.getAllByRole("button", { name: /Xem chi tiết/i });
    const firstButton = detailButtons[0];
    if (!firstButton) throw new Error("Expected detail button");
    fireEvent.click(firstButton);

    await waitFor(() => {
      expect(screen.getByRole("dialog")).toBeInTheDocument();
      expect(screen.getByText("3+ năm quản lý dự án.")).toBeInTheDocument();
    });

    const githubLink = screen.getByRole("link", { name: /GitHub/i });
    expect(githubLink).toHaveAttribute("target", "_blank");
    expect(githubLink).toHaveAttribute("rel", "noopener noreferrer");

    fireEvent.click(screen.getByRole("button", { name: "Đóng chi tiết" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("displays friendly error state with retry button when API fails", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockRejectedValue(new Error("Network failure"))
    );

    render(<TeamShowcase />);

    await waitFor(() => {
      expect(screen.getByRole("alert")).toBeInTheDocument();
    });
    expect(screen.getByText(/Network failure/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Thử lại/i })).toBeInTheDocument();
  });
});
