This guide is designed to ensure the **Lefa** team builds a cohesive, high-performance, and visually distinct application. As a Senior Developer, I have structured this to balance the speed required for a Hackathon with the robustness needed for a scalable MVP.

---

# 📘 Lefa Development Guidelines (Next.js 15)

**Version:** 1.0
**Focus:** Mobile-First, Gamified UX, Web3 Hybrid
**Tech Stack:** Next.js 15 (App Router), Tailwind CSS, ShadCN UI, React Query, Motion.

---

## 1. Core Design Philosophy: "The Gamified Explorer"

We are **not** building a standard corporate dashboard. We are building a *playground*.
*   **Vibe:** Playful, Tactile, "Chunky", Earthy yet Pop.
*   **Reference:** Duolingo, Headspace, Zenly (RIP).
*   **Visual Language:** High saturation colors, rounded corners (`rounded-3xl`), thick borders, depth (fake 3D buttons), and bouncy animations.

### 🚫 The "No-Go" List (Avoid Generic AI Looks)
*   ❌ No thin, gray 1px borders.
*   ❌ No sharp 90-degree corners.
*   ❌ No glassmorphism (unless it's very subtle).
*   ❌ No standard bootstrap/material blue.

---

## 2. Project Setup & Architecture

### Directory Structure (App Router)
```text
src/
├── app/
│   ├── (auth)/         # Route groups for Auth pages
│   ├── (main)/         # Protected routes (Map, Quests, Profile)
│   ├── api/            # Route Handlers
│   ├── layout.tsx      # Root Layout (Providers)
│   └── page.tsx        # Landing Page
├── components/
│   ├── ui/             # ShadCN Primitives (Customized)
│   ├── features/       # Feature-specific components (Map, QuestCard)
│   ├── shared/         # Reusable (BottomNav, Header, Loader)
│   └── layout/         # Wrappers (PageContainer, Section)
├── lib/
│   ├── api/            # Axios/Fetch wrappers
│   ├── constants/      # Config, Strings, Theme Tokens
│   ├── utils.ts        # CN (clsx + tailwind-merge)
│   └── web3/           # Wallet & Contract logic
├── hooks/              # Custom React Hooks
└── styles/             # Global CSS
```

---

## 3. Styling System (Tailwind + ShadCN Customization)

To achieve the "Duolingo" look, we must override the default "Clean Corporate" look of ShadCN.

### 3.1. Typography
Use a rounded, friendly font.
*   **Primary:** `Nunito` or `Quicksand` (Google Fonts).
*   **Headings:** Bold/Black weights.

### 3.2. The "Lefa Button" Component
Don't use the default ShadCN button. Create a playful variant.

```tsx
// components/ui/button.tsx variant example
// Using the "btn" shadow defined above
const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-2xl text-sm font-bold ring-offset-background transition-all focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 active:translate-y-[4px] active:shadow-none",
  {
    variants: {
      variant: {
        default: "bg-brand text-white shadow-brand-dark shadow-btn hover:bg-brand-light",
        nature: "bg-nature text-white shadow-nature-dark shadow-btn hover:bg-nature-light",
        outline: "border-2 border-ink/20 bg-transparent shadow-ink/20 shadow-btn text-ink hover:bg-ink/5",
      },
      size: {
        default: "h-12 px-6 py-2", // Taller touch targets
        lg: "h-14 rounded-2xl px-8 text-lg",
        icon: "h-12 w-12",
      },
    },
  }
)
```

---

## 4. Mobile-First Implementation

Since users are travelers, they are on phones.

### 4.1. Viewport & Layout
*   **Bottom Navigation:** Use a sticky bottom nav (fixed `bottom-0`) for primary navigation (Map, Quests, Scan, Wallet, Profile).
*   **Safe Areas:** Ensure content doesn't clip under the notch or home indicator.
    *   Use `pb-24` on the main container to clear the Bottom Nav.
*   **Touch Targets:** All interactive elements must be at least **44px x 44px**.

### 4.2. Responsive Utility
Use Tailwind's `max-w-md mx-auto` on the root layout to force a mobile view on desktop screens (simulating a native app feel), or build a dedicated "Scan QR to open on mobile" landing page for desktop users.

---

## 5. Data Fetching Strategy (React Query + Next 15)

We use **React Query** for client-side state (User Points, Active Quests) because we need live updates without hard refreshes.

### 5.1. Fetching Pattern
*   **Read Data:** Use `useQuery` in client components.
*   **Write Data:** Use **Server Actions** (`actions.ts`) called inside `useMutation`.

**Example: Check-in Mutation**
```tsx
const { mutate, isPending } = useMutation({
  mutationFn: async (locationId: string) => {
    // Call Next.js Server Action
    return await submitCheckIn(locationId); 
  },
  onSuccess: (data) => {
    toast.success(`You earned ${data.points} LEFA!`);
    queryClient.invalidateQueries({ queryKey: ['user-balance'] });
  }
});
```

---

## 6. Animation Strategy (Motion)

Animations are vital for the "Gamified" feel.

### 6.1. Page Transitions
Wrap pages in a `<motion.div>` to create a slide-in effect similar to native apps.

```tsx
// components/layout/PageTransition.tsx
'use client'
import { motion } from 'motion/react'

export const PageTransition = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    transition={{ type: "spring", stiffness: 300, damping: 30 }}
    className="flex-1 w-full"
  >
    {children}
  </motion.div>
)
```

### 6.2. Micro-Interactions
*   **Success Modal:** Use a "Pop" spring animation.
*   **Counters:** When points update, animate the numbers rolling up.
*   **Confetti:** Use `react-confetti` or similar when a Quest is completed.

---

## 7. Development Rules & Best Practices

1.  **Strict Types:** Define interfaces for all Data (e.g., `interface Quest`, `interface UserProfile`). No `any`.
2.  **Server Components Default:** By default, pages are Server Components. Add `'use client'` *only* at the top of leaf components (buttons, interactive maps, forms).
3.  **Image Optimization:** Use `next/image` for all assets.
    *   *Pro-tip:* For the Map pins, use SVGs to keep performance high.
4.  **Error Handling:** Use `error.tsx` in the App Router to handle crashes gracefully with a "Oops, something broke" UI.
5.  **Environment Variables:** Access public vars via `NEXT_PUBLIC_` (e.g., `NEXT_PUBLIC_MAPBOX_KEY`). Keep Private Keys strictly in server-side `process.env`.

---

## 8. Quick Start: Component Snippet

Here is a template for a **Quest Card** to show exactly how the UI/Motion/Tailwind comes together:

```tsx
'use client'
import { motion } from 'motion/react'
import { Button } from '@/components/ui/button'

export function QuestCard({ title, points, onClick }) {
  return (
    <motion.div 
      whileTap={{ scale: 0.98 }}
      className="bg-white border-2 border-ink/10 rounded-3xl p-4 shadow-sm flex flex-col gap-3"
    >
      <div className="flex justify-between items-start">
        <h3 className="font-nunito font-bold text-lg text-ink">{title}</h3>
        <span className="bg-brand-light/20 text-brand-dark px-3 py-1 rounded-full text-xs font-bold">
          +{points} PTS
        </span>
      </div>
      
      <div className="h-20 bg-cream-dark rounded-xl w-full flex items-center justify-center text-ink/40 text-sm">
        {/* Placeholder for Quest Image */}
        🖼️ Image
      </div>

      <Button variant="default" className="w-full" onClick={onClick}>
        Start Mission
      </Button>
    </motion.div>
  )
}
```

Let's build something fun! 🚀