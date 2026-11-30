package handler

import (
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"path/filepath"
	"testing"

	"github.com/Pen1112003/AI_THUC_CHIEN_2026/backend/internal/model"
	"github.com/Pen1112003/AI_THUC_CHIEN_2026/backend/internal/store"
)

func newTestRouter(t *testing.T) http.Handler {
	t.Helper()
	seed := filepath.Join("..", "..", "..", "docs", "product", "team-members-seed.json")
	st, err := store.NewJSONStore(seed)
	if err != nil {
		t.Fatalf("failed to init store: %v", err)
	}
	return NewRouter(st)
}

func TestMembersAPI_Routes(t *testing.T) {
	router := newTestRouter(t)

	tests := []struct {
		name       string
		method     string
		target     string
		wantStatus int
		checkBody  func(t *testing.T, body []byte)
	}{
		{
			name:       "health check",
			method:     http.MethodGet,
			target:     "/api/health",
			wantStatus: http.StatusOK,
		},
		{
			name:       "list all members",
			method:     http.MethodGet,
			target:     "/api/members",
			wantStatus: http.StatusOK,
			checkBody: func(t *testing.T, body []byte) {
				var resp model.MembersResponse
				if err := json.Unmarshal(body, &resp); err != nil {
					t.Fatalf("unmarshal response: %v", err)
				}
				if len(resp.Members) != 4 {
					t.Fatalf("got %d members, want 4", len(resp.Members))
				}
				if resp.Team.Name == "" {
					t.Error("expected non-empty team name")
				}
			},
		},
		{
			name:       "filter by role FE",
			method:     http.MethodGet,
			target:     "/api/members?role=FE",
			wantStatus: http.StatusOK,
			checkBody: func(t *testing.T, body []byte) {
				var resp model.MembersResponse
				if err := json.Unmarshal(body, &resp); err != nil {
					t.Fatalf("unmarshal response: %v", err)
				}
				if len(resp.Members) != 1 || resp.Members[0].Role != "FE" {
					t.Fatalf("expected 1 FE member, got %+v", resp.Members)
				}
			},
		},
		{
			name:       "invalid role returns 400",
			method:     http.MethodGet,
			target:     "/api/members?role=INVALID",
			wantStatus: http.StatusBadRequest,
			checkBody: func(t *testing.T, body []byte) {
				var resp model.ErrorResponse
				if err := json.Unmarshal(body, &resp); err != nil {
					t.Fatalf("unmarshal error: %v", err)
				}
				if resp.Code != "INVALID_ROLE" {
					t.Errorf("got code %q, want INVALID_ROLE", resp.Code)
				}
			},
		},
		{
			name:       "get member detail pm-01",
			method:     http.MethodGet,
			target:     "/api/members/pm-01",
			wantStatus: http.StatusOK,
			checkBody: func(t *testing.T, body []byte) {
				var m model.Member
				if err := json.Unmarshal(body, &m); err != nil {
					t.Fatalf("unmarshal member: %v", err)
				}
				if m.ID != "pm-01" || m.Role != "PM" || len(m.FeaturedProjects) == 0 {
					t.Fatalf("unexpected member payload: %+v", m)
				}
			},
		},
		{
			name:       "get missing member returns 404",
			method:     http.MethodGet,
			target:     "/api/members/does-not-exist",
			wantStatus: http.StatusNotFound,
			checkBody: func(t *testing.T, body []byte) {
				var resp model.ErrorResponse
				if err := json.Unmarshal(body, &resp); err != nil {
					t.Fatalf("unmarshal error: %v", err)
				}
				if resp.Code != "NOT_FOUND" {
					t.Errorf("got code %q, want NOT_FOUND", resp.Code)
				}
			},
		},
		{
			name:       "CORS preflight OPTIONS",
			method:     http.MethodOptions,
			target:     "/api/members",
			wantStatus: http.StatusNoContent,
		},
		{
			name:       "POST not allowed on /api/members",
			method:     http.MethodPost,
			target:     "/api/members",
			wantStatus: http.StatusMethodNotAllowed,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			req := httptest.NewRequest(tc.method, tc.target, nil)
			rec := httptest.NewRecorder()
			router.ServeHTTP(rec, req)

			if rec.Code != tc.wantStatus {
				t.Fatalf("status = %d, want %d; body = %s", rec.Code, tc.wantStatus, rec.Body.String())
			}
			if gotOrigin := rec.Header().Get("Access-Control-Allow-Origin"); gotOrigin != "*" {
				t.Errorf("CORS header = %q, want *", gotOrigin)
			}
			if tc.checkBody != nil {
				tc.checkBody(t, rec.Body.Bytes())
			}
		})
	}
}
