FROM golang:1.20-alpine AS builder
WORKDIR /src
COPY backend/go.mod ./
RUN go mod download
COPY backend/ ./
RUN CGO_ENABLED=0 GOOS=linux go build -o /out/server ./cmd/server

FROM alpine:3.19
WORKDIR /app
COPY --from=builder /out/server /app/server
COPY docs/product/team-members-seed.json /app/docs/product/team-members-seed.json
ENV PORT=8080
ENV SEED_FILE_PATH=/app/docs/product/team-members-seed.json
EXPOSE 8080
CMD ["/app/server"]
