package model

// TeamInfo holds high-level overview information about the team.
type TeamInfo struct {
	Name         string `json:"name"`
	Slogan       string `json:"slogan"`
	Description  string `json:"description"`
	ContactEmail string `json:"contactEmail"`
}

// FeaturedProject represents a highlight project in a member's profile.
type FeaturedProject struct {
	Name    string `json:"name"`
	Role    string `json:"role"`
	Summary string `json:"summary"`
}

// ContactLinks stores external contact endpoints for a team member.
type ContactLinks struct {
	Email    string `json:"email"`
	LinkedIn string `json:"linkedin"`
	GitHub   string `json:"github"`
}

// Member represents a team member profile served by the API.
type Member struct {
	ID               string            `json:"id"`
	Name             string            `json:"name"`
	Role             string            `json:"role"`
	RoleTitle        string            `json:"roleTitle"`
	AvatarURL        string            `json:"avatarUrl"`
	ShortBio         string            `json:"shortBio"`
	Skills           []string          `json:"skills"`
	Experience       string            `json:"experience"`
	FeaturedProjects []FeaturedProject `json:"featuredProjects"`
	ContactLinks     ContactLinks      `json:"contactLinks"`
}

// SeedData mirrors the structure of docs/product/team-members-seed.json.
type SeedData struct {
	Team    TeamInfo `json:"team"`
	Members []Member `json:"members"`
}

// MembersResponse is the JSON payload returned by GET /api/members.
type MembersResponse struct {
	Team    TeamInfo `json:"team"`
	Members []Member `json:"members"`
}

// ErrorResponse is the standard JSON error payload.
type ErrorResponse struct {
	Error string `json:"error"`
	Code  string `json:"code"`
}

// ValidRoles defines the supported team role filter values.
var ValidRoles = map[string]bool{
	"PM": true,
	"BA": true,
	"FE": true,
	"BE": true,
}
