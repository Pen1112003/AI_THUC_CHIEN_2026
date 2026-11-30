package main

import (
	"log"
	"net/http"
	"os"
	"time"

	"github.com/Pen1112003/AI_THUC_CHIEN_2026/backend/internal/handler"
	"github.com/Pen1112003/AI_THUC_CHIEN_2026/backend/internal/store"
)

func main() {
	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}

	seedPath := store.ResolveSeedPath(os.Getenv("SEED_FILE_PATH"))
	st, err := store.NewJSONStore(seedPath)
	if err != nil {
		log.Fatalf("failed to initialize seed store: %v", err)
	}

	srv := &http.Server{
		Addr:              ":" + port,
		Handler:           handler.NewRouter(st),
		ReadHeaderTimeout: 5 * time.Second,
	}

	log.Printf("backend API listening on :%s (seed: %s)", port, seedPath)
	if err := srv.ListenAndServe(); err != nil && err != http.ErrServerClosed {
		log.Fatalf("server exited: %v", err)
	}
}
