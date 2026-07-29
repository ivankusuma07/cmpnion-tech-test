# CMPNION Hotel Service Management Dashboard

A simplified hotel service management dashboard built for the CMPNION frontend developer take-home assignment.

## Tech Stack

- **React 19** with TypeScript
- **Vite** for build tooling and dev server
- **Bun** as runtime, package manager, and test runner
- **Tailwind CSS v4** for styling
- **TanStack Query** for server state, data fetching, and caching
- **React Router** for client-side routing
- **react-hook-form** (available, not used in current scope) + **Zod** for validation

## Installation & Setup

```bash
# Install dependencies
bun install

# Start development server
bun run dev

# Build for production
bun run build

# Preview production build
bun run preview
```

## Project Structure

```
src/
├── main.tsx                     # Entry point with providers
├── App.tsx                      # Layout, navigation, routes
├── index.css                    # Tailwind import
├── types/
│   └── order.ts                 # Order types, status machine, transitions
├── data/
│   ├── mockOrders.ts            # Seed data (12 orders across all states)
│   └── mockApi.ts               # Simulated async API layer
├── hooks/
│   └── useOrders.ts             # TanStack Query hooks (fetch, mutation, actions)
├── components/
│   ├── common/
│   │   ├── LoadingSpinner.tsx   # Loading state
│   │   ├── ErrorState.tsx       # Error state with retry
│   │   └── EmptyState.tsx       # Empty/no-results state
│   ├── Dashboard/
│   │   ├── MetricCard.tsx       # Reusable metric card
│   │   └── DashboardOverview.tsx # Metrics computation + display
│   └── Orders/
│       ├── OrderStatusBadge.tsx  # Status + payment badge components
│       ├── OrderFilters.tsx      # Search, status/service filter, sort
│       ├── OrderTable.tsx        # Order list table with SLA highlighting
│       ├── OrderDetailModal.tsx  # Order detail modal with actions
│       └── ConfirmDialog.tsx     # Reusable confirmation dialog
└── pages/
    ├── DashboardPage.tsx        # Dashboard overview page
    └── OrdersPage.tsx           # Order management page
```

## Features

### Dashboard Overview
- Active Guests, Pending Orders, Revenue Today, Completed Orders, Average Order Value
- Top Selling Services (ranked by request count)

### Order Management
- Table with all orders, click to view details
- Search by guest name, order ID, or room number
- Filter by order status and service type
- Sort by newest/oldest
- Search and filters work together

### Order Lifecycle
- New → Acknowledged → In Progress → Completed
- Any non-final state → Cancelled (with confirmation dialog)

### SLA Highlighting
- Orders in "New" status for more than 15 minutes are highlighted with a red banner and table row indicator

### UI States
- **Loading**: Spinner with contextual message
- **Empty**: Helpful message when no orders match filters
- **Error**: Error message with retry button, plus a toggle to simulate API errors
- **Success**: Full dashboard and order management experience

### Responsive Design
- Fluid grid layout adapts across desktop, tablet, and mobile
- Table horizontal scrolls on small screens
- Navigation collapses appropriately

## Architectural Decisions

### Component Structure
Components are organized by domain (Dashboard, Orders, common) rather than by technical role. This makes it easy to find related code and keeps each domain self-contained.

### State Management
- **Server state** (orders data) is managed by TanStack Query with automatic background refetching every 30 seconds. Mutations invalidate the cache to trigger refetches.
- **UI state** (search, filters, sort, selected order, modal visibility) is local React state via `useState`. This is purely client-side and doesn't need global state.
- **Toast notifications** are managed with local state and auto-dismiss.

### API/Data Approach
A mock API layer (`mockApi.ts`) wraps seed data in async functions with simulated latency and a toggleable error mode. This provides realistic async behavior without a backend. The API exports `fetchOrders` and `updateOrderStatus`, which are consumed through TanStack Query hooks.

### TypeScript Types
The order status machine is encoded in types (`OrderStatus`, `VALID_TRANSITIONS`, etc.), preventing invalid state transitions at the type level. The `canTransitionFrom` and `getNextStatus` helpers centralize lifecycle logic.

## Assumptions

- Hotel staff primarily use this on desktop but need mobile access during rounds
- Orders are relatively short-lived (hours) so background refetching every 30s is sufficient
- The "New > 15 min" SLA is checked client-side against the order timestamp
- Revenue today includes all non-zero orders (no date scoping since all mock data is recent)
- Cancellation requires explicit confirmation (destructive action)

## What I Would Improve With Another Day

1. **Pagination** for orders when the list grows large
2. **URL-based search/filter state** so filters persist across navigation and can be shared
3. **Unit tests** using Bun's test runner for the status machine logic, filtering, and metrics computation
4. **Toast notification system** extracted into a proper context/provider instead of local state
5. **Keyboard navigation** and more comprehensive accessibility
6. **Dark mode** via Tailwind's dark variant
7. **Real-time notifications** for new orders arriving (Server-Sent Events or polling)
8. **Reusable design system** with consistent tokens for spacing, colors, typography

## License

Private — CMPNION take-home assignment.
