# Multi-Level User Management System

Objective: Secure MEAN stack app with authentication, hierarchy, balance transfer, and admin features.

## Setup

1. Backend:
   - cd backend
   - npm install
   - cp .env.example .env (fill MONGO_URI, JWT_SECRET, RECAPTCHA_SECRET)
   - npm start (runs on port 3000)

2. Frontend:
   - cd frontend
   - npm install
   - ng serve (runs on port 4200)

## Initial Setup
- Register admin: POST /api/auth/register with { "username": "admin", "password": "pass", "role": "admin" }
- Login with CAPTCHA.

## Features
- Authentication: Register/login/logout with JWT in HTTP-only cookies and CAPTCHA.
- Hierarchy: Create/view downline, change child passwords.
- Balance: Credit to children (deduct from sender), view statements.
- Admin: View hierarchy, credit (deduct from parent), summary.
- Frontend: Dashboard with links, forms for actions.

## API Docs
Import postman_collection.json for endpoints.

(Optional) Demo video: Not included.

## Environment Variable (.env)
```
SITE_ID=6LcQfkUsAAAAALKL_SRkaS0JCWrQDPwHeLnNh8kj
SECRET_KEY=6LcQfkUsAAAAABuq1_8fIFbLpc5U02XjeZFC1GJr
RECATCH_URL=https://www.google.com/recaptcha/admin/site/742751760
```