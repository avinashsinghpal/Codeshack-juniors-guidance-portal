# CodeShack Junior Guidance Platform

A frontend-only Next.js web platform that allows college juniors to ask coding-related doubts and receive guidance from CodeShack mentors in a beginner-friendly environment.

## 🚀 Features

### User Roles
- **Junior**: Can post doubts, view answers, reply to answers, and upvote
- **Mentor**: Can answer doubts with structured guidance, visible mentor badge
- **Admin**: Can view all posts and manage content (UI only)

### Pages
- **Home** (`/`): Landing page with platform introduction
- **Login** (`/login`): User authentication
- **Signup** (`/signup`): Registration with role selection
- **Dashboard** (`/dashboard`): Role-based dashboard with statistics
- **Ask Doubt** (`/ask`): Form for juniors to post questions
- **Doubts** (`/doubts`): Browse all doubts with filtering and search
- **Doubt Detail** (`/doubts/[id]`): View doubt with answers and discussion
- **Safe Space** (`/space`): Junior-only discussion feed
- **Profile** (`/profile`): User profile and statistics

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: JavaScript (no TypeScript)
- **Styling**: Tailwind CSS
- **Authentication**: localStorage-based (mock JWT)

## 📦 Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🔐 Demo Credentials

### Junior Account
- Email: `junior@example.com`
- Password: `password`

### Mentor Account
- Email: `mentor@example.com`
- Password: `password`

### Admin Account
- Email: `admin@example.com`
- Password: `password`

## 📁 Project Structure

```
├── app/                    # Next.js App Router pages
│   ├── page.js            # Home page
│   ├── login/             # Login page
│   ├── signup/            # Signup page
│   ├── dashboard/         # Dashboard page
│   ├── ask/               # Ask doubt page
│   ├── doubts/            # Doubts listing and detail
│   ├── space/             # Junior safe space
│   ├── profile/           # User profile
│   ├── layout.js          # Root layout
│   └── globals.css        # Global styles
├── components/            # Reusable components
│   ├── Navbar.js         # Navigation bar
│   ├── DoubtCard.js      # Doubt card component
│   ├── AnswerCard.js     # Answer card component
│   └── MentorBadge.js    # Mentor badge component
├── lib/                   # Utilities
│   ├── auth.js           # Authentication helpers
│   └── mockData.js       # Mock data and data helpers
└── package.json          # Dependencies

```

## 🎨 Key Components

### Navbar
- Responsive navigation with role-based menu items
- Authentication state management
- Logout functionality

### DoubtCard
- Displays doubt title, description, tags, and answer count
- Clickable card that navigates to detail page

### AnswerCard
- Shows mentor information with badge
- Upvote functionality
- Threaded replies system
- Reply form for authenticated users

### MentorBadge
- Visual indicator for mentor users
- Consistent styling across platform

## 🔄 Data Flow

- All data is stored in `lib/mockData.js` as mock data
- Authentication state is managed via localStorage
- No backend API calls (frontend-only implementation)
- Data updates are simulated with local state management

## 📝 Notes

- This is a **frontend-only** implementation
- Authentication uses localStorage (not secure for production)
- All data is mock data - no persistence
- Backend APIs can be integrated later by replacing mock functions
- TypeScript is not used (JavaScript only as per requirements)

## 🚧 Future Enhancements

- Backend API integration
- Real authentication with JWT
- Database persistence
- Real-time updates
- File uploads for code snippets
- Rich text editor for answers
- Email notifications

## 📄 License

This project is for educational purposes.

