# Rosslyn Commuter

Commute and carpool information for workers travelling to the Rosslyn automotive cluster from Mabopane, Soshanguve, and Ga-Rankuwa.

**Live Demo:** https://your-project.vercel.app

## The Problem

In July 2026, Chery acquired the Rosslyn factory, committing to retain 692 employees and drive nearly 3,000 upstream and downstream jobs. The Deputy President explicitly named Mabopane, Soshanguve, Ga-Rankuwa, and Hammanskraal as communities that should benefit.

But residents face severe information asymmetry: taxi routes, costs, and travel times are not documented anywhere, and carpool coordination happens through word of mouth. The City of Tshwane's planning documents note that Ga-Rankuwa Industrial Area is "poorly linked with the rest of the metropolitan area and with Rosslyn."

## The Solution

A mobile-first information board that aggregates:
- **Commute routes**: taxi, bus, and train options from each township to Rosslyn, with estimated cost and duration
- **Real-time reports**: commuters submit crowding and delay reports without needing an account
- **Carpool posts**: logged-in users post available seats and contact via WhatsApp

## Features

- **Route list** grouped by departure area (Mabopane, Soshanguve, Ga-Rankuwa)
- **Leaflet map** showing all departure points and Rosslyn
- **Anonymous crowd/delay reports** — no signup required
- **Carpool posting** with WhatsApp deep link
- **South African phone number normalization** (`082 123 4567` → `27821234567`)
- **RLS-protected carpool posts** — only the owner can edit/delete

## Tech Stack

- **Framework**: Next.js 16 (App Router, TypeScript, Turbopack)
- **Database**: Supabase (PostgreSQL + Auth + Row Level Security)
- **Map**: Leaflet + OpenStreetMap (free, no API key)
- **Styling**: Tailwind CSS
- **Deployment**: Vercel

## Key Technical Decisions

- **Anonymous reports via RLS**: `commute_reports` allows `anon` INSERT with `with check (true)`. Commuters shouldn't need an account to report a delayed taxi.
- **Carpool requires auth**: `carpool_posts` INSERT/UPDATE/DELETE is restricted to `authenticated`, and the policy checks `auth.uid() = user_id`. This prevents spam and impersonation.
- **Leaflet marker fix**: Leaflet's default marker icons break in Next.js bundling. Explicitly setting `L.Marker.prototype.options.icon` with CDN URLs fixes it.
- **No Service Worker**: Unlike Project 1 (offline-first), this project needs fresh report data. Skipping PWA avoids stale cache issues.

## Getting Started

```bash
git clone https://github.com/your-username/rosslyn-commuter.git
cd rosslyn-commuter
npm install
