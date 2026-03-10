# The Gentleman's Quarter — Product Requirements Document

**Version:** 1.0
**Date:** October 26, 2023
**Status:** Draft

---

## 0. Project Overview

### Product

**Name:** The Gentleman's Quarter (TGQ) Management Suite
**Type:** Web Application (Mobile-Responsive for Clients, Tablet-Optimized for Barbers)
**Deadline:** Q1 2024
**Status:** Draft

### Description

The Gentleman's Quarter is a bespoke barbershop management platform designed to replace the shop's reliance on Booksy. It provides a seamless booking experience for clients, a real-time walk-in queue for shop floor management, and a robust CRM for the three barbers to track client preferences and history. The system focuses on reducing no-shows via SMS and providing the owner with clear business health analytics.

### Goals

1. **Eliminate Third-Party Fees:** Move away from Booksy’s subscription and lead-generation fees by owning the booking infrastructure.
2. **Hybrid Flow Management:** Efficiently manage both pre-booked appointments and "walk-in" traffic in a single unified interface.
3. **Client Retention:** Use a built-in CRM to store specific haircut notes (e.g., guard sizes, taper preferences) to ensure consistent quality across the 3-barber team.

### Target Audience

| Audience | Description |
|----------|-------------|
| **Primary** | **Local Clients:** Men aged 18–65 seeking high-quality grooming services with easy mobile booking. |
| **Secondary** | **Barbers/Staff:** The 3-man team at TGQ needing to manage their daily schedules and client notes. |

### User Types

| Type | DB Value | Description | Key Actions |
|------|----------|-------------|-------------|
| **Client** | `0` | Registered customer | Book appointments, join walk-in queue, view history. |
| **Barber** | `1` | Shop staff (3 specific accounts) | Manage personal calendar, view assigned walk-ins, add client notes. |
| **Admin** | `99` | Shop Owner | Manage shop hours, services, pricing, and view revenue analytics. |

### User Status

| Status | DB Value | Behavior |
|--------|----------|----------|
| **Active** | `0` | Full access to booking and profile features. |
| **Suspended** | `1` | Restricted from booking (used for repeat no-shows). Show: "Please contact the shop to book." |
| **Withdrawn** | `2` | Account deactivated; data anonymized after 30 days for GDPR/Privacy compliance. |

### MVP Scope

**Included:**
- Mobile-first client booking portal.
- Real-time digital walk-in queue.
- SMS automated reminders (24h and 1h prior).
- Stripe-integrated payment processing for deposits.
- Basic Analytics (Revenue per barber, busy hours).

**Excluded (deferred):**
- Inventory/Product sales management.
- Multi-location support.
- Advanced marketing email campaigns.

---

## 1. Terminology

### Core Concepts

| Term | Definition |
|------|------------|
| **The Queue** | The digital list of "Walk-in" clients currently waiting at the shop. |
| **Service** | A specific offering (e.g., "Skin Fade," "Beard Trim") with a set duration and price. |
| **No-Show** | A client who misses an appointment without cancelling 2 hours in advance. |
| **Chair** | A physical station in the shop, assigned to one of the 3 barbers. |

### User Roles

| Role | Description |
|------|-------------|
| **Guest** | Can view services and availability but must register/login to book. |
| **Client** | Can manage their own bookings and loyalty profile. |
| **Barber** | Can see the full shop schedule but only edit their own appointments. |
| **Admin** | Full system access including financial data and staff management. |

### Status Values

| Enum | Values | Description |
|------|--------|-------------|
| **BookingStatus** | `PENDING`, `CONFIRMED`, `COMPLETED`, `CANCELLED`, `NOSHOW` | Tracks the lifecycle of an appointment. |
| **QueueStatus** | `WAITING`, `IN_CHAIR`, `FINISHED` | Tracks the physical presence of a walk-in client. |

### Technical Terms

| Term | Definition |
|------|------------|
| **Slug** | The unique URL part for a barber's profile (e.g., `/book/john-the-barber`). |
| **Webhook** | Used to receive real-time updates from Stripe regarding payment success. |

---

## 2. System Modules

### Module 1 — Smart Booking Engine

Handles the complex logic of matching barber availability, service duration, and existing appointments.

#### Main Features

1. **Dynamic Time-Slot Calculation** — Blocks out time based on service length (e.g., 45 mins for a Fade).
2. **Barber Selection** — Allows clients to pick a specific barber or "First Available."
3. **Buffer Management** — Automatically adds a 5-minute "cleanup" window between bookings.

#### Technical Flow

##### Booking an Appointment

1. User selects a Service and a Barber.
2. App queries the database for the Barber's `Schedules` and filters out existing `Bookings`.
3. Backend returns available "start times" in 15-minute increments.
4. On selection:
   - App creates a `PENDING` booking.
   - User is redirected to Stripe for a £10 deposit.
5. On success:
   - Status updates to `CONFIRMED`.
   - SMS confirmation is triggered via Twilio.
6. On failure:
   - Booking is held for 10 minutes, then deleted if payment isn't received.

---

### Module 2 — Digital Walk-in Queue

A "virtual clipboard" that allows the shop to manage foot traffic without manual paper logs.

#### Main Features

1. **Self-Check-in Kiosk Mode** — A simplified interface for a tablet at the shop entrance.
2. **Wait-Time Estimation** — Calculates wait time based on average service speed and people ahead in line.

#### Technical Flow

1. Client enters Name and Phone Number on the shop tablet.
2. System checks if the client exists in CRM; if not, creates a "Guest" profile.
3. Client is added to `QueueTable` with status `WAITING`.
4. On success:
   - Client receives an SMS: "You are #3 in line. Estimated wait: 25 mins."
5. When a barber is free:
   - Barber clicks "Start Next" on the dashboard.
   - Status moves to `IN_CHAIR`.
   - Client is removed from the public "Waiting List" display.

---

### Module 3 — Client CRM & History

Centralized database of client preferences to ensure service continuity.

#### Main Features

1. **Haircut Notes** — Text and photo storage for specific client styles.
2. **Visit Frequency Tracking** — Flags "VIP" clients or those who haven't visited in 6+ weeks.

#### Technical Flow

1. Barber opens the "Current Session" on their dashboard.
2. Barber inputs notes: "Used #1 guard on sides, left length on top."
3. Backend saves entry to `ClientNotes` table linked to `ClientID` and `BarberID`.
4. Next time the client books, these notes are surfaced on the Barber's "Daily View."

---

## 3. User Application

### 3.1 Page Architecture

**Stack:** React (Vite), React Router, Tailwind CSS, React Query.

#### Route Groups

| Group | Access |
|-------|--------|
| Public | Anyone |
| Auth | Unauthenticated only |
| Protected | Logged-in Clients |

#### Page Map

**Public**
| Route | Page |
|-------|------|
| `/` | Landing Page (Shop Info & CTA) |
| `/services` | Service Menu & Pricing |
| `/queue/status` | Public Wait-list View (Live) |

**Auth**
| Route | Page |
|-------|------|
| `/login` | Client Login |
| `/register` | New Client Sign-up |

**Protected**
| Route | Page |
|-------|------|
| `/book` | Booking Wizard (Step-by-step) |
| `/my-appointments` | History & Upcoming Bookings |
| `/profile` | Personal Info & Haircut Notes (Read-only) |

---

### 3.2 Feature List by Page

#### `/` — Landing Page
- Hero section with "Book Now" and "Join Queue" buttons.
- Shop gallery and location map.
- Live "Current Wait Time" badge pulled from the Queue Module.

#### `/book` — Booking Wizard
- **Step 1:** Service selection (Accordion style with prices).
- **Step 2:** Barber selection (Photos and bios of the 3 barbers).
- **Step 3:** Date/Time picker (Calendar view with available slots).
- **Step 4:** Payment (Stripe Elements integration for deposit).

#### `/my-appointments` — My Appointments
- List of upcoming bookings with "Cancel" button (active up to 2 hours before).
- Past visit history list.
- "Rebook" button to quickly select the same service/barber as last time.

---

## 4. Admin Dashboard (Barber & Owner View)

### 4.1 Page Architecture

**Access:** Barber or Admin role only. Optimized for Tablet/Desktop.

| Route | Page |
|-------|------|
| `/admin` | Daily Overview (Calendar + Queue) |
| `/admin/queue` | Queue Management |
| `/admin/clients` | CRM / Client List |
| `/admin/clients/:id` | Detailed Client Profile |
| `/admin/analytics` | Revenue & Performance |
| `/admin/settings` | Shop & Service Config |

---

### 4.2 Feature List by Page

#### `/admin` — Daily Overview
- **Split View:** Left side shows the 3-column barber calendar; Right side shows the Walk-in Queue.
- Drag-and-drop capability to move a walk-in into a specific barber's slot.
- "Check-in" button for arriving clients.

#### `/admin/queue` — Queue Management
- List of all waiting clients with "Time Elapsed" counter.
- Manual "Add to Queue" form for barbers taking phone walk-ins.
- "Notify" button to send a manual SMS: "We're ready for you!"

#### `/admin/clients` — Client List
- Search by Name or Phone Number.
- Filter by "No-show history" to identify high-risk bookings.
- Export list to CSV for external marketing.

#### `/admin/analytics` — Revenue & Performance
- **Total Revenue:** Filterable by Day, Week, Month.
- **Barber Split:** Comparison of services performed by each of the 3 barbers.
- **Popularity Heatmap:** Shows which hours of the week have the highest demand.

---

## 5. Tech Stack

### Architecture

The system uses a modern monolithic API approach for simplicity in deployment, with a decoupled React frontend.

```
the-gentlemans-quarter/
├── backend/    ← NestJS API (Node.js)
├── frontend/   ← React (User/Client App)
└── shared/     ← TypeScript interfaces and Enums
```

### Technologies

| Layer | Technology | Version | Purpose |
|-------|------------|---------|---------|
| Backend | NestJS | 10.x | Modular API Framework |
| Language | TypeScript | 5.x | Type safety across stack |
| ORM | TypeORM | 0.3.x | Database mapping and migrations |
| Database | PostgreSQL | 15.x | Relational data storage |
| Frontend | React | 18.x | UI Library |
| Routing | React Router | 6.x | Client-side navigation |
| State | TanStack Query | 5.x | Server state management |
| CSS | Tailwind CSS | 3.x | Utility-first styling |
| Build | Vite | 4.x | Fast frontend bundling |

### Third-Party Integrations

| Service | Purpose |
|---------|---------|
| **Stripe** | Handling £10 booking deposits and full payments. |
| **Twilio** | Sending automated SMS reminders and queue alerts. |
| **Cloudinary** | Storing client "haircut reference" photos. |

### Key Decisions

| Decision | Rationale |
|----------|-----------|
| **NestJS** | Provides a structured, scalable architecture that is easy for future developers to maintain. |
| **PostgreSQL** | Necessary for complex relational queries between Barbers, Services, and Bookings. |
| **SMS over Email** | Barbershop clients are significantly more responsive to SMS for appointment reminders. |

---

## 6. Open Questions

| # | Question | Context / Impact | Owner | Status |
|:-:|----------|-----------------|-------|--------|
| 1 | **Booksy Data Migration?** | Can we export the existing client list and notes from Booksy? If not, we start from zero. | Client | ⏳ Open |
| 2 | **Deposit Amount?** | Is £10 flat for all services, or a percentage (e.g., 50%)? | Client | ⏳ Open |
| 3 | **SMS Budget?** | Twilio costs per SMS. Do we want to limit reminders to once per booking? | PM | ⏳ Open |
| 4 | **Hardware?** | Will the shop provide an iPad for the walk-in kiosk, or should we support Android tablets? | Client | ✅ Resolved |
| 5 | **Barber Payouts?** | Does the app need to calculate commissions, or just show total revenue? | Client | ⏳ Open |