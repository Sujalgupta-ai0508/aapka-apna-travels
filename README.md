# Aapka Apna Travels

A full-stack travel platform foundation for Aapka Apna Travels, founded by Sujal Gupta. WhatsApp: 7825953943.

## Included in this starter
- Premium responsive Next.js homepage and travel enquiry experience.
- Search interface for flights, hotels, holidays, buses and cabs.
- WhatsApp enquiry handoff and AI assistant UI preview.
- NestJS API with health, integration configuration status and enquiry validation endpoints.
- PostgreSQL/Prisma schema foundation for users, enquiries, suppliers, bookings, payments and audit logs.
- Docker Compose for local PostgreSQL and Redis.
- Environment variable template and engineering documentation.

## Important production status
This is a development foundation, not a live OTA yet. Search cards/prices are illustrative. Supplier credentials, commercial approvals, live provider adapters, payment webhooks, authentication, persistence, AI backend tools, admin workflows and deployment configuration must be implemented and tested before accepting real bookings or payments. The UI explicitly discloses this limitation.

## Requirements
- Node.js LTS (20+ recommended)
- pnpm (via Corepack)
- Docker Desktop

## Start local infrastructure
```bash
cp .env.example .env
docker compose up -d
```

## Install dependencies
```bash
pnpm install
```

## Run website
```bash
pnpm --filter web dev
```
Open http://localhost:3000.

## Run API
In another terminal:
```bash
pnpm --filter api dev
```
Health: http://localhost:4000/health
Integration configuration status: http://localhost:4000/v1/integrations/status

## Database setup
After installing workspace dependencies:
```bash
pnpm --filter @aat/database exec prisma generate
pnpm --filter @aat/database exec prisma migrate dev --name init
```
Ensure `DATABASE_URL` is set in the root `.env` and available to Prisma (configure dotenv loading in your chosen migration workflow if needed).

## Next implementation milestones
1. Add Prisma client service and persist enquiries.
2. Implement secure authentication and RBAC.
3. Build admin/customer/agent/vendor dashboards.
4. Implement provider adapters and live search/repricing.
5. Implement booking state machine, payment verification and reconciliation.
6. Add OpenAI server-side tools and WhatsApp Cloud API integration.
7. Add automated tests, monitoring, backups and production deployment.

Never commit `.env` or expose provider secrets in browser code.
