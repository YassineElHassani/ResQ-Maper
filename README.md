# ResQ Dispatch System

Advanced ambulance dispatching solution for emergency medical services. Track your fleet in real-time, respond to incidents faster, and save more lives with intelligent routing.

## Features

- **Real-Time Mapping** - Track ambulance locations and incidents on an interactive map with live updates
- **Incident Management** - Create, assign, and monitor emergency incidents with detailed patient information
- **Fleet Control** - Manage your ambulance fleet, crew assignments, and vehicle maintenance schedules
- **Fast Response** - Intelligent ambulance assignment based on proximity and availability
- **Secure & Reliable** - Role-based access control and secure data management
- **Analytics Dashboard** - Monitor KPIs, response times, and performance metrics in real-time

## Tech Stack

- **Frontend**: React 19 + TypeScript + Vite
- **UI Components**: Tailwind CSS + Radix UI
- **State Management**: Redux Toolkit
- **Data Fetching**: TanStack Query (React Query)
- **Maps**: Leaflet
- **Forms**: React Hook Form + Zod
- **Backend**: JSON Server (Mock API)

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone the repository
```bash
git clone https://github.com/YassineElHassani/ResQ-Maper.git
cd ResQ-Maper
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm run dev
```

4. In a separate terminal, start the mock API server
```bash
npm run server
```

The application will be available at `http://localhost:5173`

The API server runs at `http://localhost:3000`

## User Roles

The system supports three user roles:

- **Dispatcher** - Create and manage incidents, dispatch ambulances
- **Regulator** - Monitor operations and system performance
- **Fleet Manager** - Manage ambulances, crew, and equipment

### Default Login Credentials

**Dispatcher:**

- Username: dispatcher1
- Password: password123

**Regulator:**

- Username: regulator1
- Password: password123

**Fleet Manager:**

- Username: fleet_manager1
- Password: password123

## Project Structure

```plaintext
src/
├── api/              # HTTP client configuration
├── app/              # Redux store, router, query client
├── components/       # Reusable UI components
├── config/           # Constants and environment variables
├── features/         # Feature-based modules
│   ├── auth/         # Authentication
│   ├── ambulances/   # Fleet management
│   ├── incidents/    # Incident management
│   ├── dashboard/    # Dashboard & analytics
│   ├── map/          # Live map view
│   └── activity/     # Activity feed
├── hooks/            # Custom React hooks
├── layouts/          # Layout components
├── lib/              # Utility functions
└── pages/            # Page components
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run server` - Start JSON Server (mock API)
- `npm run lint` - Run ESLint

## License

© 2025 ResQ Dispatch System. All rights reserved.
