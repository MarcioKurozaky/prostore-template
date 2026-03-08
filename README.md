# Prostore Template

A full-stack Next.js 15 template with App Router, Prisma, NextAuth v5, and shadcn/ui.

## Features

- **Next.js 15** with App Router
- **TypeScript** (strict mode)
- **Prisma** with PostgreSQL
- **NextAuth v5** with JWT strategy
- **shadcn/ui** components
- **Server Actions** for data mutations
- **Jest** for testing

## Quick Start

```bash
# Clone this template
npx create-next-app@latest my-project -e https://github.com/your-repo/prostore-template

# Or clone manually
git clone https://github.com/your-repo/prostore-template.git my-project
cd my-project
npm install

# Setup environment
cp .env.example .env

# Generate Prisma client
npx prisma generate

# Run database migrations
npx prisma migrate dev

# Start development server
npm run dev
```

## Environment Variables

```env
# Database
DATABASE_URL="postgresql://..."

# NextAuth
AUTH_SECRET="your-secret-key"
NEXTAUTH_URL="http://localhost:3000"

# OAuth (optional)
AUTH_GITHUB_ID=""
AUTH_GITHUB_SECRET=""
AUTH_GOOGLE_ID=""
AUTH_GOOGLE_SECRET=""

# Uploadthing (optional)
UPLOADTHING_SECRET=""
UPLOADTHING_APP_ID=""
```

## Project Structure

```
src/
├── app/                 # App Router pages
│   ├── (auth)/         # Auth pages (sign-in, sign-up)
│   ├── (root)/         # Public pages
│   ├── admin/          # Admin dashboard
│   ├── user/           # User profile
│   └── api/            # API routes
├── components/
│   ├── ui/             # shadcn/ui components
│   ├── shared/         # Shared components
│   ├── admin/          # Admin components
│   └── user/           # User components
├── lib/
│   ├── actions/        # Server Actions
│   ├── validators.ts   # Zod schemas
│   ├── utils.ts        # Utilities
│   └── auth.ts         # NextAuth config
├── db/
│   └── prisma.ts       # Database client
└── types/              # TypeScript types
```

## Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
npm run test     # Run tests
```

## Adding New Features

### Create a new domain

1. Add models to `prisma/schema.prisma`
2. Create validators in `src/lib/validators.ts`
3. Create Server Actions in `src/lib/actions/`
4. Create pages in `src/app/`
5. Create components in `src/components/`

### Add shadcn/ui components

```bash
npx shadcn@latest add button
```

## Speckit Integration

This template includes **Speckit** - a specification-driven development workflow.

### Constitution

The project follows principles defined in `.specify/memory/constitution.md`:
- TypeScript Strict First
- Server Actions Pattern
- Database-First with Prisma
- Validation with Zod
- Security & Authentication
- Code Organization & Architecture

### Speckit Commands

| Command | Description |
|---------|-------------|
| `/speckit.specify` | Create feature specification from description |
| `/speckit.clarify` | Clarify specification requirements |
| `/speckit.plan` | Create technical implementation plan |
| `/speckit.tasks` | Generate task breakdown |
| `/speckit.analyze` | Analyze consistency across artifacts |
| `/speckit.implement` | Execute implementation plan |
| `/speckit.checklist` | Create quality checklist |

### Workflow

1. **Specify**: Define what to build (`/speckit.specify`)
2. **Clarify**: Resolve ambiguities (`/speckit.clarify`)
3. **Plan**: Design technical approach (`/speckit.plan`)
4. **Tasks**: Break into executable tasks (`/speckit.tasks`)
5. **Analyze**: Validate consistency (`/speckit.analyze`)
6. **Implement**: Execute tasks (`/speckit.implement`)

See `AGENTS.md` for complete development guidelines.

## License

MIT
