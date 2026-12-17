# ADVAIT International Research & Institute — Enterprise Web Platform

A production-ready corporate website, recruitment portal, training catalogue, partnership application system, and administrative dashboard for **ADVAIT International Research & Institute**.

## Technology Stack

- **Framework**: Next.js (App Router) with TypeScript (`strict: true`)
- **Styling**: Tailwind CSS (`Manrope` headings + `Inter` body)
- **Validation**: React Hook Form + Zod
- **Icons**: Lucide React
- **Backend / Database**: Firebase Authentication, Cloud Firestore, Firebase Cloud Storage, and Firebase Admin SDK (with an automatic local development data store fallback when Firebase credentials are not configured)

## Local Development Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env.local` and configure values as needed.
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open `http://localhost:3000` in your browser.

### Local Development Mode (Without Firebase Credentials)

When `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, and `FIREBASE_PRIVATE_KEY` are not set, the application runs in **Local Development Mode** using a file-backed JSON store at `.data/advait-db.json` and private resume storage at `.data/private-resumes/`.

- **Admin Portal**: `/admin` (redirects to `/admin/login`)
- **Default Dev Credentials** (overridable via `DEV_ADMIN_EMAIL` and `DEV_ADMIN_PASSWORD` in `.env.local`):
  - Email: `advaitinternationalofi@gmail.com`
  - Password: `advait-dev-admin`

## Production Firebase Configuration

1. Create a Firebase project and enable **Authentication** (Email/Password), **Cloud Firestore**, and **Cloud Storage**.
2. Populate all `NEXT_PUBLIC_FIREBASE_*` and server-only `FIREBASE_*` variables in your hosting environment.
3. Set a strong random `ADMIN_SESSION_SECRET`.
4. Deploy Firestore Security Rules and Indexes:
   ```bash
   firebase deploy --only firestore:rules,firestore:indexes
   ```
   - Rules file: `firestore.rules`
   - Indexes file: `firestore.indexes.json`
5. Create an initial document in `adminUsers/{uid}` matching your Firebase Auth administrator UID with `{ email, name, role: "super_admin", active: true }`.

## Verification Commands

```bash
npm run lint
npx tsc --noEmit
npm run build
```
