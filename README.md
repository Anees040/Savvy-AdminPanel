# Savvy School Admin Portal (Harram Campus)

A professional, high-performance administrative management system for Savvy School Harram Campus. Built with Next.js 15, Firebase 11, and Tailwind CSS.

## 🚀 Key Features

- **Instant Performance:** Optimized data fetching with local caching for zero-latency UI.
- **Student Management:** Secure enrollment, archiving, and permanent record management.
- **Class Organization:** Pedagogical level-wise sorting (Nursery to Class 10).
- **Financial Tracking:** Real-time fee status monitoring (Paid/Unpaid) with PKR amount tracking.
- **Security & Audit Logs:** Comprehensive administrative audit trail logging every action.
- **RBAC Ready:** Built-in support for different administrative access levels.

## 🛠️ Technology Stack

- **Framework:** Next.js 15 (App Router)
- **Database/Auth:** Firebase v11 (Firestore & Authentication)
- **Styling:** Tailwind CSS v4
- **Icons:** Lucide React
- **Validation:** Strict TypeScript & Custom Regex

## 📦 Deployment on Vercel

This project is optimized for Vercel deployment. 

### Security & Environment Variables
**IMPORTANT:** Never commit your `.env.local` file to GitHub. It is already included in `.gitignore`.

When deploying to Vercel, you must manually add the following environment variables in the Vercel Dashboard:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

## 👨‍💻 Development

1. Clone the repository
2. Install dependencies: `npm install`
3. Create a `.env.local` file with your Firebase credentials
4. Run the development server: `npm run dev`

---
*Developed for Savvy School Harram Campus.*
