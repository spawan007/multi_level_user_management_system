# Multi-Level User Management System
## Setup

1. Frontend
      Backend:
   - Install nvm (Node version manager)
      - Install version 20 of node
   - npm install
   - npm start (fronten run on 4200 and backend run on 3000)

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
Postman collection inside the backend folder.

## Environment Variable (.env)
```
MONGO_URI=mongodb://localhost:27017/mlums
JWT_SECRET=mlums_interview
SITE_ID=6LcQfkUsAAAAALKL_SRkaS0JCWrQDPwHeLnNh8kj
SECRET_KEY=6LcQfkUsAAAAABuq1_8fIFbLpc5U02XjeZFC1GJr
RECATCH_URL=https://www.google.com/recaptcha/admin/site/742751760
PORT=3000
```