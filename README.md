# Personal AI Employee Dashboard

A futuristic, cyberpunk-themed Next.js 14 dashboard for managing your AI Employee Vault.

## Features

- 🔐 **Login Page** - Secure vault access with password authentication
- 📊 **Dashboard** - Overview of watchers, pending actions, and recent activity
- 👁️ **Watchers** - Monitor and control Gmail & WhatsApp watchers
- ⏰ **Pending Actions** - View items requiring your attention
- ✅ **Approvals** - Review and approve AI-generated content
- 💼 **LinkedIn Manager** - Create drafts, post, and track engagement

## Design Features

- Dark cyberpunk theme with neon blue/purple accents
- Glassmorphism cards with backdrop blur and border glow
- Smooth animations with Framer Motion
- Interactive particle background with tsparticles
- Hover effects with neon glow and scale transforms
- Responsive mobile-first design
- Custom fonts: Inter (body) + Orbitron (headings)
- Dark mode toggle in header

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000)

4. Login with password: `vault2024`

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS 4
- Framer Motion
- tsparticles
- Lucide React Icons

## Project Structure

```
app/
├── page.tsx              # Login page
├── dashboard/page.tsx    # Main dashboard
├── watchers/page.tsx     # Watchers management
├── pending/page.tsx      # Pending actions
├── approvals/page.tsx    # Approval queue
└── linkedin/page.tsx     # LinkedIn manager

components/
├── header.tsx            # Navigation header
├── glass-card.tsx        # Reusable glass card component
├── particles-background.tsx  # Particle effects
└── theme-toggle.tsx      # Dark mode toggle
```

## License

MIT
