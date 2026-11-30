import { describe, expect, it } from "vitest";
import { MembersResponseSchema } from "./schemas";

describe("MembersResponseSchema", () => {
  it("parses valid API payload", () => {
    const valid = {
      team: {
        name: "AI_THUC_CHIEN_2026 Team",
        slogan: "Build fast",
        description: "4-member team",
        contactEmail: "team@example.com",
      },
      members: [
        {
          id: "pm-01",
          name: "Nguyễn Đức Tuân",
          role: "PM",
          roleTitle: "Product Manager",
          avatarUrl: "https://api.dicebear.com/9.x/initials/svg?seed=PM",
          shortBio: "PM bio",
          skills: ["SDLC"],
          experience: "3+ years",
          featuredProjects: [
            { name: "Team Web", role: "PM", summary: "Built MVP" },
          ],
          contactLinks: {
            email: "mailto:team@example.com",
            linkedin: "https://www.linkedin.com/",
            github: "https://github.com/Pen1112003",
          },
        },
      ],
    };

    const parsed = MembersResponseSchema.parse(valid);
    expect(parsed.members).toHaveLength(1);
    expect(parsed.members[0]?.role).toBe("PM");
  });

  it("rejects invalid role value", () => {
    const invalid = {
      team: {
        name: "Team",
        slogan: "Slogan",
        description: "Desc",
        contactEmail: "team@example.com",
      },
      members: [
        {
          id: "qa-01",
          name: "QA",
          role: "QA",
          roleTitle: "QA",
          avatarUrl: "https://example.com/a.png",
          shortBio: "Bio",
          skills: [],
          experience: "1y",
          featuredProjects: [],
          contactLinks: {
            email: "mailto:a@b.com",
            linkedin: "https://linkedin.com",
            github: "https://github.com",
          },
        },
      ],
    };

    expect(() => MembersResponseSchema.parse(invalid)).toThrow();
  });
});
