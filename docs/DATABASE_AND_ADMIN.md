# Database & Admin Setup Guide

## 1. PostgreSQL Migration

Ensure `DB_DRIVER=postgres` and `DATABASE_URL` are set in `backend/.env`, then run:

```bash
npm run migrate --workspace=backend
```

This creates:
- `enquiries` table with status check constraints and performance indexes.
- `admin_users` table with unique lowercase email index.

## 2. Create Initial Admin Account

No default or publicly known password is ever bundled in this repository.

Set these environment variables securely (or in your terminal session):

```bash
export ADMIN_SEED_NAME="Skill Dem Admin"
export ADMIN_SEED_EMAIL="your-real-admin@yourdomain.com"
export ADMIN_SEED_PASSWORD="UseAStrongUniquePassword12+Chars"
npm run seed:admin --workspace=backend
```

The password is hashed with `crypto.scryptSync` and a unique random salt before storage. Remove `ADMIN_SEED_PASSWORD` from shell history or CI secrets once seeded.
