# Implementation Plan: Core Clock-in System

## Phase 1: Environment & Authentication Setup
- [~] Task: Install & Configure NextAuth.js v5
    - [x] Install `next-auth@beta`.
    - [ ] Setup `AUTH_SECRET` and basic configuration in `src/auth.ts`.
    - [ ] Create API route `src/app/api/auth/[...nextauth]/route.ts`.
- [~] Task: LINE Login Integration
    - [ ] Configure LINE Provider in NextAuth.
    - [ ] Setup `.env` variables (`AUTH_LINE_ID`, `AUTH_LINE_SECRET`).
    - [ ] Create a Login Page (`/login`) with "Sign in with LINE" button.
- [ ] Task: Conductor - User Manual Verification 'Auth Setup' (Protocol in workflow.md)

## Phase 2: Database Schema & API
- [~] Task: Supabase Setup
    - [x] Install `@supabase/supabase-js`.
    - [ ] Define Schema SQL for `attendance_logs`.
    - [ ] Setup Supabase Client (Singleton).
- [ ] Task: Clock-in API Implementation
    - [ ] Create API Endpoint `POST /api/attendance`.
    - [ ] Implement validation (User session check, GPS data check).
    - [ ] Implement DB insert logic.
- [ ] Task: Conductor - User Manual Verification 'DB & API' (Protocol in workflow.md)

## Phase 3: Frontend Clock-in UI [checkpoint: local-ui-complete]
- [x] Task: Slide-to-Confirm Component (local-slider)
- [x] Task: Clock-in Page Integration (local-page)
- [x] Task: Conductor - User Manual Verification 'Frontend UI' (local-verify)

## Phase 4: Integration & Polish [checkpoint: local-final-integration]
- [x] Task: Error Handling & UX (local-fix)
- [x] Task: Testing (local-verify-success)
- [x] Task: Conductor - User Manual Verification 'Final Integration' (local-verify) (Protocol in workflow.md)
