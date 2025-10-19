# SmartGoal Frontend

React + TypeScript + Vite frontend application for SmartGoal financial planning.

## Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - High-quality UI components
- **React Router** - Client-side routing
- **React Query** - Data fetching and caching
- **Recharts** - Data visualization
- **Lucide React** - Icon library

## Project Structure

```
frontend/
├── src/
│   ├── components/          # Reusable components
│   │   ├── ui/             # shadcn/ui components
│   │   ├── GoalCard.tsx    # Goal display card
│   │   ├── GoalCharts.tsx  # Analytics charts
│   │   ├── GoalInput.tsx   # Goal creation form
│   │   └── Navbar.tsx      # Navigation bar
│   ├── contexts/           # React contexts
│   │   └── AuthContext.tsx # Authentication state management
│   ├── hooks/              # Custom React hooks
│   ├── pages/              # Page components
│   │   ├── Auth.tsx        # Login/Register page
│   │   ├── Dashboard.tsx   # Main dashboard
│   │   ├── Index.tsx       # Landing page
│   │   ├── Profile.tsx     # User profile page
│   │   └── NotFound.tsx    # 404 page
│   ├── services/           # API integration
│   │   └── api.ts          # API client and methods
│   ├── types/              # TypeScript type definitions
│   ├── lib/                # Utility functions
│   ├── App.tsx             # Main application component
│   └── main.tsx            # Application entry point
├── public/                 # Static assets
├── index.html              # HTML template
└── package.json            # Dependencies and scripts
```

## Getting Started

### Prerequisites

- Node.js 18 or higher
- npm or bun

### Installation

```bash
# Install dependencies
npm install

# or using bun
bun install
```

### Environment Variables

Create or verify `.env` file:

```env
VITE_API_URL=http://localhost:5000/api
```

For production, update this to your deployed backend URL.

### Development

```bash
# Start development server
npm run dev

# The app will be available at:
# http://localhost:5173 (or http://localhost:8081 if 5173 is in use)
```

### Build

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

### Linting

```bash
# Run ESLint
npm run lint
```

## Features

### Authentication
- User registration with email and password
- Secure login with JWT tokens
- Protected routes
- Persistent authentication state

### Goal Management
- Create goals using natural language or structured form
- View all goals in a dashboard
- Update goal details
- Track savings progress
- Delete goals
- Filter and search goals

### Analytics
- Visual charts showing progress
- Goal statistics and insights
- Category-based organization

### UI/UX
- Responsive design for all screen sizes
- Dark mode support (via next-themes)
- Smooth animations and transitions
- Toast notifications for user feedback
- Loading states and error handling

## Key Components

### GoalInput
Natural language processing input for creating goals. Supports phrases like:
- "Save ₹50,000 in 5 months for vacation"
- "I want to buy a laptop for ₹80,000 in 8 months"

### GoalCard
Displays individual goal information with:
- Progress bar
- Amount saved vs target
- Time remaining
- Quick actions (edit, delete, update progress)

### GoalCharts
Visualizes goal data using Recharts:
- Progress over time
- Category distribution
- Savings trends

### AuthContext
Manages authentication state:
- Login/logout functionality
- Token storage
- User information
- Protected route handling

## API Integration

The frontend communicates with the backend API through the `api.ts` service:

```typescript
// Example API calls
import { api } from '@/services/api';

// Login
const response = await api.login(email, password);

// Create goal
const goal = await api.createGoal(goalData);

// Get all goals
const goals = await api.getGoals();
```

## Routing

Routes are defined in `App.tsx`:

- `/` - Landing page
- `/auth` - Login/Register page
- `/dashboard` - Main dashboard (protected)
- `/profile` - User profile (protected)
- `*` - 404 Not Found page

## Styling

### Tailwind CSS
Utility-first CSS framework configured in `tailwind.config.ts`

### shadcn/ui Components
Pre-built, accessible components in `src/components/ui/`

To add new shadcn/ui components:
```bash
npx shadcn-ui@latest add [component-name]
```

## TypeScript

Type definitions are in `src/types/index.ts`:

```typescript
export interface Goal {
  _id: string;
  title: string;
  targetAmount: number;
  currentAmount: number;
  deadline: string;
  category: string;
  description?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
}
```

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Configuration Files

- `vite.config.ts` - Vite configuration
- `tsconfig.json` - TypeScript configuration
- `tailwind.config.ts` - Tailwind CSS configuration
- `postcss.config.js` - PostCSS configuration
- `components.json` - shadcn/ui configuration
- `eslint.config.js` - ESLint configuration

## Deployment

### Vercel (Recommended)

1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. Deploy:
   ```bash
   vercel
   ```

3. Set environment variables in Vercel dashboard:
   - `VITE_API_URL=https://your-backend-url.com/api`

### Netlify

1. Build the project:
   ```bash
   npm run build
   ```

2. Deploy `dist` folder to Netlify

3. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`

4. Set environment variable:
   - `VITE_API_URL=https://your-backend-url.com/api`

### Other Platforms

The `dist` folder contains the built application and can be deployed to any static hosting service.

## Troubleshooting

### Port Already in Use
Vite will automatically try the next available port (8081, 8082, etc.)

### API Connection Issues
- Verify `VITE_API_URL` in `.env`
- Ensure backend is running
- Check browser console for CORS errors

### Build Errors
- Clear node_modules and reinstall:
  ```bash
  rm -rf node_modules package-lock.json
  npm install
  ```

## Contributing

When adding new features:
1. Create components in `src/components/`
2. Add types in `src/types/index.ts`
3. Update API methods in `src/services/api.ts`
4. Follow existing code style and patterns

## License

MIT
