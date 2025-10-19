# 📚 Component Usage Guide

## Quick Reference for Using the New Components

---

## 🧭 Navbar Component

### Import
```tsx
import { Navbar } from '@/components/Navbar';
```

### Features
- Automatically detects authentication state
- Shows/hides Dashboard link based on login
- Mobile hamburger menu (< 768px)
- Active page highlighting
- User dropdown with profile and logout

### Usage
```tsx
// Standalone (if not using Layout)
<Navbar />

// Or use Layout component (recommended)
<Layout>
  <YourPageContent />
</Layout>
```

---

## 🦶 Footer Component

### Import
```tsx
import { Footer } from '@/components/Footer';
```

### Customization
Edit `src/components/Footer.tsx`:

```tsx
// Change quick links
const quickLinks = [
  { label: 'Home', path: '/' },
  { label: 'Your Link', path: '/your-path' },
];

// Change social links
const socialLinks = [
  { icon: Github, href: 'https://your-github', label: 'GitHub' },
  // Add more...
];
```

---

## 🏗️ Layout Component

### Import
```tsx
import { Layout } from '@/components/Layout';
```

### Usage in Pages
```tsx
import { Layout } from '@/components/Layout';

export default function YourPage() {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        {/* Your page content */}
      </div>
    </Layout>
  );
}
```

### What It Includes
- Navbar (sticky at top)
- Your content (flex-grow)
- Footer (at bottom)

---

## 📄 Creating New Pages

### Template for New Page
```tsx
import { Layout } from '@/components/Layout';
import { Button } from '@/components/ui/button';

export default function NewPage() {
  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background">
        <div className="container mx-auto px-4 py-12">
          <h1 className="text-4xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
            Page Title
          </h1>
          <p className="text-muted-foreground">
            Your content here
          </p>
        </div>
      </div>
    </Layout>
  );
}
```

### Add Route to App.tsx
```tsx
import NewPage from './pages/NewPage';

// In Routes:
<Route path="/new-page" element={<NewPage />} />
```

### Add to Navbar (Optional)
```tsx
// In Navbar.tsx, add to navLinks array:
const navLinks = [
  // ... existing links
  { path: '/new-page', label: 'New Page', icon: YourIcon },
];
```

---

## 🎨 Common Styling Patterns

### Gradient Text
```tsx
<h1 className="bg-gradient-primary bg-clip-text text-transparent">
  Gradient Text
</h1>
```

### Card with Shadow
```tsx
<Card className="bg-gradient-card border-border shadow-md">
  <CardContent>
    Content
  </CardContent>
</Card>
```

### Button with Gradient
```tsx
<Button className="bg-gradient-primary hover:opacity-90 transition-all duration-200">
  Click Me
</Button>
```

### Hover Lift Effect
```tsx
<div className="transform hover:-translate-y-1 transition-all duration-300">
  Content
</div>
```

---

## 📱 Responsive Design Classes

### Hide on Mobile
```tsx
<div className="hidden md:block">
  Desktop only
</div>
```

### Show on Mobile Only
```tsx
<div className="block md:hidden">
  Mobile only
</div>
```

### Responsive Grid
```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  {/* Items */}
</div>
```

### Responsive Text
```tsx
<h1 className="text-3xl md:text-5xl lg:text-6xl">
  Responsive Heading
</h1>
```

---

## 🎯 Icon Usage

### Import from Lucide
```tsx
import { Home, User, Settings } from 'lucide-react';
```

### Use in Components
```tsx
<Home className="h-5 w-5" />
<User className="h-4 w-4 text-primary" />
```

### Common Icons
- `Home` - Home page
- `Info` - About/Info
- `LayoutDashboard` - Dashboard
- `User` - Profile
- `LogOut` - Logout
- `Target` - Goals
- `TrendingUp` - Progress
- `Award` - Achievements
- `Mail` - Email
- `Github`, `Linkedin`, `Twitter` - Social

---

## 🔗 Navigation

### Link to Page
```tsx
import { Link } from 'react-router-dom';

<Link to="/dashboard">
  <Button>Go to Dashboard</Button>
</Link>
```

### Programmatic Navigation
```tsx
import { useNavigate } from 'react-router-dom';

const navigate = useNavigate();
navigate('/dashboard');
```

### Check Current Page
```tsx
import { useLocation } from 'react-router-dom';

const location = useLocation();
const isActive = location.pathname === '/dashboard';
```

---

## 🎨 Color System

### Primary Colors
```tsx
className="text-primary"           // Primary text
className="bg-primary"             // Primary background
className="border-primary"         // Primary border
className="bg-gradient-primary"    // Primary gradient
```

### Text Colors
```tsx
className="text-foreground"        // Main text
className="text-muted-foreground"  // Secondary text
className="text-destructive"       // Error/delete
className="text-success"           // Success
```

### Background Colors
```tsx
className="bg-background"          // Page background
className="bg-card"                // Card background
className="bg-muted"               // Muted background
```

---

## ⚡ Animation Classes

### Fade In
```tsx
className="animate-fade-in"
```

### Slide In
```tsx
className="animate-in slide-in-from-top-2"
```

### Transition
```tsx
className="transition-all duration-200"
className="transition-colors"
className="transition-transform"
```

### Hover Effects
```tsx
className="hover:scale-110"        // Scale up
className="hover:opacity-90"       // Fade
className="hover:-translate-y-1"   // Lift up
className="hover:shadow-lg"        // Add shadow
```

---

## 🛠️ Common Patterns

### Loading State
```tsx
{loading ? (
  <div className="flex items-center justify-center h-64">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
  </div>
) : (
  <YourContent />
)}
```

### Empty State
```tsx
<div className="text-center py-12">
  <Icon className="h-16 w-16 mx-auto mb-4 text-muted-foreground/50" />
  <h3 className="text-xl font-semibold mb-2">No items yet</h3>
  <p className="text-muted-foreground mb-6">
    Get started by creating your first item
  </p>
  <Button>Create Item</Button>
</div>
```

### Error State
```tsx
<div className="text-center py-12">
  <p className="text-destructive mb-4">Error: {error.message}</p>
  <Button onClick={retry}>Try Again</Button>
</div>
```

---

## 📋 Checklist for New Pages

- [ ] Import Layout component
- [ ] Wrap content in Layout
- [ ] Add gradient background
- [ ] Use container for content
- [ ] Add responsive padding (px-4 py-8)
- [ ] Use semantic HTML
- [ ] Add page title with gradient
- [ ] Test on mobile
- [ ] Add to App.tsx routes
- [ ] Update navbar if needed

---

## 🚀 Quick Start

1. **Create new page file:**
   ```bash
   touch src/pages/YourPage.tsx
   ```

2. **Use the template above**

3. **Add route in App.tsx:**
   ```tsx
   <Route path="/your-page" element={<YourPage />} />
   ```

4. **Test it:**
   ```
   Navigate to http://localhost:8080/your-page
   ```

---

## 💡 Tips

- Always use Layout for consistent header/footer
- Use gradient-primary for brand colors
- Add hover effects for interactivity
- Test mobile responsiveness
- Use semantic HTML elements
- Keep animations subtle (200-300ms)
- Use muted colors for secondary text
- Add loading states for async operations

---

## 🎉 You're Ready!

You now have all the tools to create beautiful, consistent pages in your SmartGoal app!
