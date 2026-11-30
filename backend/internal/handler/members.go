package handler

import (
	"encoding/json"
	"errors"
	"net/http"
	"strings"

	"github.com/Pen1112003/AI_THUC_CHIEN_2026/backend/internal/model"
	"github.com/Pen1112003/AI_THUC_CHIEN_2026/backend/internal/store"
)

// MembersHandler serves HTTP endpoints for team and member profiles.
type MembersHandler struct {
	store store.MemberStore
}

// NewRouter builds an http.Handler with CORS and all API routes registered.
func NewRouter(st store.MemberStore) http.Handler {
	h := &MembersHandler{store: st}
	mux := http.NewServeMux()
	mux.HandleFunc("/api/health", h.handleHealth)
	mux.HandleFunc("/api/members", h.handleListMembers)
	mux.HandleFunc("/api/members/", h.handleGetMember)
	return withCORS(mux)
}

func withCORS(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Access-Control-Allow-Origin", "*")
		w.Header().Set("Access-Control-Allow-Methods", "GET, OPTIONS")
		w.Header().Set("Access-Control-Allow-Headers", "Content-Type")

		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusNoContent)
			return
		}
		next.ServeHTTP(w, r)
	})
}

func (h *MembersHandler) handleHealth(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodGet {
		writeError(w, http.StatusMethodNotAllowed, "METHOD_NOT_ALLOWED", "method not allowed")
		return
	}
	writeJSON(w, http.StatusOK, map[string]string{"status": "ok"})
}

func (h *MembersHandler) handleListMembers(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodGet {
		writeError(w, http.StatusMethodNotAllowed, "METHOD_NOT_ALLOWED", "method not allowed")
		return
	}

	role := r.URL.Query().Get("role")
	members, err := h.store.ListMembers(role)
	if err != nil {
		if errors.Is(err, store.ErrInvalidRole) {
			writeError(w, http.StatusBadRequest, "INVALID_ROLE", "invalid role filter; expected All, PM, BA, FE, or BE")
			return
		}
		writeError(w, http.StatusInternalServerError, "INTERNAL_ERROR", "failed to load members")
		return
	}

	writeJSON(w, http.StatusOK, model.MembersResponse{
		Team:    h.store.GetTeam(),
		Members: members,
	})
}

func (h *MembersHandler) handleGetMember(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodGet {
		writeError(w, http.StatusMethodNotAllowed, "METHOD_NOT_ALLOWED", "method not allowed")
		return
	}

	id := strings.TrimPrefix(r.URL.Path, "/api/members/")
	id = strings.TrimSpace(id)
	if id == "" || strings.Contains(id, "/") {
		writeError(w, http.StatusNotFound, "NOT_FOUND", "member not found")
		return
	}

	member, ok := h.store.GetMemberByID(id)
	if !ok {
		writeError(w, http.StatusNotFound, "NOT_FOUND", "member not found")
		return
	}

	writeJSON(w, http.StatusOK, member)
}

func writeJSON(w http.ResponseWriter, status int, payload any) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.WriteHeader(status)
	_ = json.NewEncoder(w).Encode(payload)
}

func writeError(w http.ResponseWriter, status int, code, message string) {
	writeJSON(w, status, model.ErrorResponse{
		Error: message,
		Code:  code,
	})
}
