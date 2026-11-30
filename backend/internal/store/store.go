package store

import (
	"encoding/json"
	"errors"
	"fmt"
	"os"
	"strings"

	"github.com/Pen1112003/AI_THUC_CHIEN_2026/backend/internal/model"
)

// ErrInvalidRole is returned when a role filter is not one of All, PM, BA, FE, BE.
var ErrInvalidRole = errors.New("invalid role filter")

// MemberStore defines read operations for team and member profiles.
type MemberStore interface {
	GetTeam() model.TeamInfo
	ListMembers(role string) ([]model.Member, error)
	GetMemberByID(id string) (model.Member, bool)
}

// JSONStore serves team and member data loaded from a JSON seed file.
type JSONStore struct {
	team    model.TeamInfo
	members []model.Member
	byID    map[string]model.Member
}

// NewJSONStore loads seed data from the given file path.
func NewJSONStore(filePath string) (*JSONStore, error) {
	raw, err := os.ReadFile(filePath)
	if err != nil {
		return nil, fmt.Errorf("read seed file %q: %w", filePath, err)
	}

	var data model.SeedData
	if err := json.Unmarshal(raw, &data); err != nil {
		return nil, fmt.Errorf("parse seed json %q: %w", filePath, err)
	}

	byID := make(map[string]model.Member, len(data.Members))
	for _, m := range data.Members {
		byID[m.ID] = m
	}

	return &JSONStore{
		team:    data.Team,
		members: data.Members,
		byID:    byID,
	}, nil
}

// ResolveSeedPath returns the first existing seed file path from env or defaults.
func ResolveSeedPath(envPath string) string {
	if envPath != "" {
		return envPath
	}
	candidates := []string{
		"docs/product/team-members-seed.json",
		"../docs/product/team-members-seed.json",
		"../../docs/product/team-members-seed.json",
	}
	for _, p := range candidates {
		if _, err := os.Stat(p); err == nil {
			return p
		}
	}
	return candidates[0]
}

// GetTeam returns the team overview metadata.
func (s *JSONStore) GetTeam() model.TeamInfo {
	return s.team
}

// ListMembers returns all members, or only those matching role (case-insensitive).
func (s *JSONStore) ListMembers(role string) ([]model.Member, error) {
	normalized := strings.ToUpper(strings.TrimSpace(role))
	if normalized == "" || normalized == "ALL" {
		out := make([]model.Member, len(s.members))
		copy(out, s.members)
		return out, nil
	}

	if !model.ValidRoles[normalized] {
		return nil, fmt.Errorf("%w: %s", ErrInvalidRole, role)
	}

	out := make([]model.Member, 0, len(s.members))
	for _, m := range s.members {
		if strings.ToUpper(m.Role) == normalized {
			out = append(out, m)
		}
	}
	return out, nil
}

// GetMemberByID looks up a member by ID.
func (s *JSONStore) GetMemberByID(id string) (model.Member, bool) {
	m, ok := s.byID[strings.TrimSpace(id)]
	return m, ok
}
