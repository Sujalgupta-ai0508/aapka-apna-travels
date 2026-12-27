# Architecture

## Pattern
Use a TypeScript monorepo and modular monolith. `apps/web` is the Next.js customer experience, `apps/api` is the NestJS API, and `apps/worker` is reserved for BullMQ background jobs. Shared packages contain database access, types, validation and UI primitives.

## Trust boundaries
The browser must never call travel suppliers or payment providers using secret credentials. All supplier search, repricing, booking, payment creation and webhook verification happen server-side. Provider adapters normalize provider-specific responses into internal contracts.

## Booking reliability
Persist internal booking and payment records. Revalidate price/availability immediately before booking. Verify payment signatures server-side. Use idempotency keys and explicit state transitions. Payment success does not imply supplier booking confirmation. Reconcile uncertain supplier outcomes before retrying to avoid duplicate bookings.

## Live-data rules
Every search result must retain provider, fetched-at time, currency, fare/rate rules and expiry where supplied. Do not label cached, seeded or sample data as live. Supplier production approval is separate from credentials being present.

## Security
Use RBAC, least privilege, encrypted secrets, audit logs, rate limiting, secure cookies, validated inputs, signed webhooks, backups and privacy-aware retention. Do not store card PAN/CVV.
