#!/bin/bash

# Script to create backdated commits for ResQ-Maper project
# Date range: November 24-30, 2025

# Check if git repo is initialized
if [ ! -d .git ]; then
    echo "Initializing git repository..."
    git init
fi

# Add remote if not already added
git remote | grep origin > /dev/null || git remote add origin https://github.com/YassineElHassani/ResQ-Maper.git

# Day 1: November 24, 2025 - Project Setup
export GIT_AUTHOR_DATE="2025-11-24T09:30:00"
export GIT_COMMITTER_DATE="2025-11-24T09:30:00"
git add package.json tsconfig.json vite.config.ts index.html
git commit -m "Initial project setup with Vite + React + TypeScript"

export GIT_AUTHOR_DATE="2025-11-24T14:20:00"
export GIT_COMMITTER_DATE="2025-11-24T14:20:00"
git add src/main.tsx src/App.tsx src/App.css src/index.css
git commit -m "Add main App component and base styles"

export GIT_AUTHOR_DATE="2025-11-24T16:45:00"
export GIT_COMMITTER_DATE="2025-11-24T16:45:00"
git add src/api/ src/config/
git commit -m "Setup API client and configuration"

# Day 2: November 25, 2025 - Authentication & Routing
export GIT_AUTHOR_DATE="2025-11-25T10:15:00"
export GIT_COMMITTER_DATE="2025-11-25T10:15:00"
git add src/app/ src/features/auth/
git commit -m "Implement authentication system with Redux"

export GIT_AUTHOR_DATE="2025-11-25T15:30:00"
export GIT_COMMITTER_DATE="2025-11-25T15:30:00"
git add src/layouts/ src/pages/LoginPage.tsx src/pages/HomePage.tsx
git commit -m "Add routing and layout components"

export GIT_AUTHOR_DATE="2025-11-25T18:00:00"
export GIT_COMMITTER_DATE="2025-11-25T18:00:00"
git add src/lib/ src/components/ui/
git commit -m "Add UI components library (shadcn/ui)"

# Day 3: November 26, 2025 - Fleet Management
export GIT_AUTHOR_DATE="2025-11-26T09:00:00"
export GIT_COMMITTER_DATE="2025-11-26T09:00:00"
git add src/features/ambulances/api/ src/features/ambulances/types/
git commit -m "Setup ambulance fleet API and types"

export GIT_AUTHOR_DATE="2025-11-26T13:45:00"
export GIT_COMMITTER_DATE="2025-11-26T13:45:00"
git add src/features/ambulances/components/ src/features/ambulances/hooks/
git commit -m "Implement fleet management components and hooks"

export GIT_AUTHOR_DATE="2025-11-26T17:20:00"
export GIT_COMMITTER_DATE="2025-11-26T17:20:00"
git add src/pages/FleetPage.tsx
git commit -m "Add fleet management page with CRUD operations"

# Day 4: November 27, 2025 - Incident Management
export GIT_AUTHOR_DATE="2025-11-27T10:30:00"
export GIT_COMMITTER_DATE="2025-11-27T10:30:00"
git add src/features/incidents/api/ src/features/incidents/types/
git commit -m "Setup incident management API and types"

export GIT_AUTHOR_DATE="2025-11-27T14:15:00"
export GIT_COMMITTER_DATE="2025-11-27T14:15:00"
git add src/features/incidents/components/
git commit -m "Implement incident form and list components"

export GIT_AUTHOR_DATE="2025-11-27T16:50:00"
export GIT_COMMITTER_DATE="2025-11-27T16:50:00"
git add src/features/incidents/hooks/ src/features/incidents/state/
git commit -m "Add incident hooks and state management"

export GIT_AUTHOR_DATE="2025-11-27T19:00:00"
export GIT_COMMITTER_DATE="2025-11-27T19:00:00"
git add src/pages/IncidentsPage.tsx
git commit -m "Create incidents page with filters and search"

# Day 5: November 28, 2025 - Map Integration
export GIT_AUTHOR_DATE="2025-11-28T09:45:00"
export GIT_COMMITTER_DATE="2025-11-28T09:45:00"
git add src/features/map/MapContainer.tsx
git commit -m "Integrate Leaflet map for real-time tracking"

export GIT_AUTHOR_DATE="2025-11-28T12:30:00"
export GIT_COMMITTER_DATE="2025-11-28T12:30:00"
git add src/features/map/DispatchPanel.tsx src/features/map/AmbulanceFilter.tsx
git commit -m "Add dispatch panel and ambulance filtering"

export GIT_AUTHOR_DATE="2025-11-28T15:00:00"
export GIT_COMMITTER_DATE="2025-11-28T15:00:00"
git add src/features/incidents/components/IncidentMarker.tsx
git commit -m "Implement incident markers on map"

export GIT_AUTHOR_DATE="2025-11-28T17:40:00"
export GIT_COMMITTER_DATE="2025-11-28T17:40:00"
git add src/pages/MapPage.tsx
git commit -m "Create live map page with real-time updates"

# Day 6: November 29, 2025 - Dashboard & Analytics
export GIT_AUTHOR_DATE="2025-11-29T10:00:00"
export GIT_COMMITTER_DATE="2025-11-29T10:00:00"
git add src/features/dashboard/api/ src/features/dashboard/components/KPIGrid.tsx
git commit -m "Setup dashboard API and KPI components"

export GIT_AUTHOR_DATE="2025-11-29T13:20:00"
export GIT_COMMITTER_DATE="2025-11-29T13:20:00"
git add src/features/dashboard/components/PerformanceChart.tsx
git commit -m "Add performance chart with response time tracking"

export GIT_AUTHOR_DATE="2025-11-29T16:00:00"
export GIT_COMMITTER_DATE="2025-11-29T16:00:00"
git add src/features/activity/ src/features/dashboard/components/ActivityFeed.tsx
git commit -m "Implement activity feed with real-time updates"

export GIT_AUTHOR_DATE="2025-11-29T18:30:00"
export GIT_COMMITTER_DATE="2025-11-29T18:30:00"
git add src/pages/DashboardPage.tsx
git commit -m "Create role-based dashboard with analytics"

# Day 7: November 30, 2025 - Final touches & Documentation
export GIT_AUTHOR_DATE="2025-11-30T09:30:00"
export GIT_COMMITTER_DATE="2025-11-30T09:30:00"
git add db.json
git commit -m "Add mock database with sample data"

export GIT_AUTHOR_DATE="2025-11-30T11:45:00"
export GIT_COMMITTER_DATE="2025-11-30T11:45:00"
git add src/pages/HomePage.tsx src/components/ui/hero-with-mockup.tsx
git commit -m "Implement modern hero section with image slider"

export GIT_AUTHOR_DATE="2025-11-30T14:20:00"
export GIT_COMMITTER_DATE="2025-11-30T14:20:00"
git add src/pages/NotFoundPage.tsx
git commit -m "Add 404 page and error handling"

export GIT_AUTHOR_DATE="2025-11-30T16:00:00"
export GIT_COMMITTER_DATE="2025-11-30T16:00:00"
git add README.md
git commit -m "Add comprehensive README documentation"

export GIT_AUTHOR_DATE="2025-11-30T17:30:00"
export GIT_COMMITTER_DATE="2025-11-30T17:30:00"
git add .
git commit -m "Final polish and bug fixes"

# Unset the environment variables
unset GIT_AUTHOR_DATE
unset GIT_COMMITTER_DATE

echo "✅ All commits created successfully!"
echo ""
echo "To push to GitHub, run:"
echo "  git branch -M main"
echo "  git push -u origin main --force"
echo ""
echo "⚠️  Warning: This will overwrite your remote repository!"
