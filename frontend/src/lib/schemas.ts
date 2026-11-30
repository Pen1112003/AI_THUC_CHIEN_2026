import { z } from "zod";

export const RoleSchema = z.enum(["PM", "BA", "FE", "BE"]);
export type Role = z.infer<typeof RoleSchema>;

export const RoleFilterSchema = z.enum(["All", "PM", "BA", "FE", "BE"]);
export type RoleFilter = z.infer<typeof RoleFilterSchema>;

export const FeaturedProjectSchema = z.object({
  name: z.string().min(1),
  role: z.string().min(1),
  summary: z.string().min(1),
});
export type FeaturedProject = z.infer<typeof FeaturedProjectSchema>;

export const ContactLinksSchema = z.object({
  email: z.string().min(1),
  linkedin: z.string().url(),
  github: z.string().url(),
});
export type ContactLinks = z.infer<typeof ContactLinksSchema>;

export const MemberSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  role: RoleSchema,
  roleTitle: z.string().min(1),
  avatarUrl: z.string().url(),
  shortBio: z.string().min(1),
  skills: z.array(z.string().min(1)),
  experience: z.string().min(1),
  featuredProjects: z.array(FeaturedProjectSchema),
  contactLinks: ContactLinksSchema,
});
export type Member = z.infer<typeof MemberSchema>;

export const TeamInfoSchema = z.object({
  name: z.string().min(1),
  slogan: z.string().min(1),
  description: z.string().min(1),
  contactEmail: z.string().email(),
});
export type TeamInfo = z.infer<typeof TeamInfoSchema>;

export const MembersResponseSchema = z.object({
  team: TeamInfoSchema,
  members: z.array(MemberSchema),
});
export type MembersResponse = z.infer<typeof MembersResponseSchema>;
