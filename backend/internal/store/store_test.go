package store

import (
	"errors"
	"path/filepath"
	"testing"
)

func seedPath(t *testing.T) string {
	t.Helper()
	return filepath.Join("..", "..", "..", "docs", "product", "team-members-seed.json")
}

func TestJSONStore_ListMembers(t *testing.T) {
	st, err := NewJSONStore(seedPath(t))
	if err != nil {
		t.Fatalf("failed to load seed store: %v", err)
	}

	tests := []struct {
		name      string
		role      string
		wantCount int
		wantRoles []string
		wantErr   bool
	}{
		{name: "empty role returns all 4", role: "", wantCount: 4, wantRoles: []string{"PM", "BA", "FE", "BE"}},
		{name: "All returns all 4", role: "All", wantCount: 4, wantRoles: []string{"PM", "BA", "FE", "BE"}},
		{name: "PM filter", role: "PM", wantCount: 1, wantRoles: []string{"PM"}},
		{name: "BA filter lowercase", role: "ba", wantCount: 1, wantRoles: []string{"BA"}},
		{name: "FE filter", role: "FE", wantCount: 1, wantRoles: []string{"FE"}},
		{name: "BE filter", role: "BE", wantCount: 1, wantRoles: []string{"BE"}},
		{name: "invalid role returns error", role: "QA", wantErr: true},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			got, err := st.ListMembers(tc.role)
			if tc.wantErr {
				if !errors.Is(err, ErrInvalidRole) {
					t.Fatalf("expected ErrInvalidRole, got %v", err)
				}
				return
			}
			if err != nil {
				t.Fatalf("unexpected error: %v", err)
			}
			if len(got) != tc.wantCount {
				t.Fatalf("got %d members, want %d", len(got), tc.wantCount)
			}
			for i, wantRole := range tc.wantRoles {
				if got[i].Role != wantRole {
					t.Errorf("member[%d].Role = %q, want %q", i, got[i].Role, wantRole)
				}
			}
		})
	}
}

func TestJSONStore_GetMemberByID(t *testing.T) {
	st, err := NewJSONStore(seedPath(t))
	if err != nil {
		t.Fatalf("failed to load seed store: %v", err)
	}

	tests := []struct {
		name   string
		id     string
		wantOK bool
		role   string
	}{
		{name: "existing PM", id: "pm-01", wantOK: true, role: "PM"},
		{name: "existing BE", id: "be-01", wantOK: true, role: "BE"},
		{name: "missing member", id: "nonexistent-99", wantOK: false},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			m, ok := st.GetMemberByID(tc.id)
			if ok != tc.wantOK {
				t.Fatalf("GetMemberByID(%q) ok = %v, want %v", tc.id, ok, tc.wantOK)
			}
			if tc.wantOK && m.Role != tc.role {
				t.Errorf("got role %q, want %q", m.Role, tc.role)
			}
		})
	}
}

func TestNewJSONStore_MissingFile(t *testing.T) {
	_, err := NewJSONStore("/nonexistent/path/seed.json")
	if err == nil {
		t.Fatal("expected error for missing file, got nil")
	}
}
