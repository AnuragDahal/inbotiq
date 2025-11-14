# Inbotiq

A modern authentication system built with Next.js 16, featuring role-based access control and a clean, responsive UI.

## Features

- 🔐 **User Authentication** - Sign up and sign in functionality
- 👥 **Role-Based Access** - Support for different user roles (admin, user, etc.)
- 🍪 **Cookie-Based Sessions** - Secure session management with HTTP-only cookies
- 🎨 **Modern UI** - Built with Tailwind CSS and Radix UI components
- 📱 **Responsive Design** - Works seamlessly on desktop and mobile devices
- ✅ **Form Validation** - Client-side validation using React Hook Form and Zod
- 🚀 **Next.js 16** - Built on the latest Next.js with App Router

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (React 19)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **UI Components:** Radix UI primitives
- **Form Handling:** React Hook Form with Zod validation
- **HTTP Client:** Axios
- **State Management:** React Hooks & Cookies (js-cookie)

## Project Structure

```
src/
├── app/                    # Next.js app router pages
│   ├── auth/              # Authentication pages
│   │   ├── sign-in/       # Sign in page
│   │   ├── sign-up/       # Sign up page
│   │   └── _components/   # Auth-related components
│   ├── dashboard/         # Protected dashboard page
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page (redirects to dashboard)
├── components/            # Reusable UI components
│   └── ui/               # Shadcn UI components
├── constants/            # API endpoints and constants
├── hooks/                # Custom React hooks
│   └── use-auth.ts       # Authentication hook
├── lib/                  # Utility libraries
│   ├── axios.ts          # Axios instance configuration
│   └── utils.ts          # Helper functions
└── proxy.ts              # Proxy configuration
```

## Prerequisites

- Node.js 20+ 
- npm, yarn, pnpm, or bun
- Backend API running on port 5000 (or configure `NEXT_PUBLIC_BACKEND`)

## Getting Started

1. **Clone the repository**

```bash
git clone <repository-url>
cd inbotiq
```

2. **Install dependencies**

```bash
npm install
# or
yarn install
# or
pnpm install
```

3. **Configure environment variables**

Create a `.env` file in the root directory:

```env
NEXT_PUBLIC_BACKEND=http://localhost:5000/api
```

4. **Run the development server**

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

5. **Open the application**

Navigate to [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build production bundle
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## API Endpoints

The application expects the following backend API endpoints:

- `POST /auth/signup` - User registration
- `POST /auth/login` - User login
- `GET /auth/me` - Get user profile (requires Bearer token)

### Example Request/Response

**Sign Up:**
```json
POST /auth/signup
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "password": "securepassword",
  "role": "user"
}
```

**Sign In:**
```json
POST /auth/login
{
  "email": "john@example.com",
  "password": "securepassword"
}

Response:
{
  "message": "Login successful",
  "statusCode": 200,
  "status": "success",
  "data": {
    "role": "user",
    "accessToken": "jwt-token-here"
  }
}
```

## Features in Detail

### Authentication Flow

1. Users can sign up with first name, last name, email, password, and role
2. Sign in with email and password
3. On successful login, access token and role are stored in cookies
4. Protected routes check for authentication via cookies
5. Logout clears cookies and redirects to sign-in page

### Role-Based Access Control

The dashboard displays the user's role and provides role-specific features. Roles are stored in cookies and can be extended to control access to different parts of the application.

## Deployment

### Vercel (Recommended)

The easiest way to deploy is using [Vercel](https://vercel.com):

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/inbotiq)

Make sure to set the `NEXT_PUBLIC_BACKEND` environment variable in your Vercel project settings.

### Other Platforms

1. Build the project: `npm run build`
2. Start the server: `npm run start`
3. Ensure environment variables are properly configured

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is private and proprietary.
