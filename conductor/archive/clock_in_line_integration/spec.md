# Specification: Core Clock-in System with LINE Integration

## 1. Goal
Implement the core "Clock-in" loop, allowing users to authenticate via LINE and record their attendance with location data using a "Slide-to-Confirm" UI.

## 2. Core Requirements
-   **Authentication**:
    -   Integrate **NextAuth.js (Auth.js v5)**.
    -   Provider: **LINE Login** (OpenID Connect).
    -   Strategy: JWT Sessions (for stateless edge compatibility).
-   **Database (Supabase)**:
    -   `users` table: Sync with NextAuth user data.
    -   `attendance_logs` table: Record user_id, timestamp, type (clock-in/out), latitude, longitude, and device info.
-   **User Interface**:
    -   **Mobile-First Clock-in Page**: A dedicated `/clock-in` route.
    -   **Slider Component**: A physical-feeling slider (using Framer Motion) to trigger the action.
    -   **Status Display**: Show current status (Clocked In / Out) and work duration.
-   **Logic**:
    -   **Geolocation**: Capture browser GPS coordinates upon sliding.
    -   **Distance Check**: (Optional for MVP, but prepare field structure) Verify if within office range.

## 3. Technical Stack
-   **Auth**: `next-auth@beta` (v5).
-   **DB**: Supabase (PostgreSQL).
-   **UI**: Shadcn UI + Framer Motion (for slider).
-   **Maps**: (Optional) Leaflet or Google Maps static for location preview.

## 4. Constraints
-   Must work smoothly on mobile browsers (Safari/Chrome on iOS/Android).
-   GPS permission handling is critical (UX flow for permission request).
