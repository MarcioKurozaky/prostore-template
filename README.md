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

## How to Adapt for Your Domain

This template is **generic and reusable** for any type of project (e-commerce, CRM, task management, etc.). Follow the steps below to adapt it for your specific domain.

### Step-by-Step Adaptation

| Step | Action | File |
|------|--------|------|
| 1 | Define database models | `prisma/schema.prisma` |
| 2 | Create validation schemas | `src/lib/validators.ts` |
| 3 | Create TypeScript types | `src/types/index.ts` |
| 4 | Create Server Actions | `src/lib/actions/*.actions.ts` |
| 5 | Create UI components | `src/components/` |
| 6 | Create pages | `src/app/` |

### Step 1: Define Database Models

Edit `prisma/schema.prisma` to add your domain models:

```prisma
// Example: Customer Management System
model Cliente {
  id        String   @id @default(dbgenerated("gen_random_uuid()")) @db.Uuid
  nome      String
  email     String   @unique
  telefone  String?
  createdAt DateTime @default(now()) @db.Timestamp(6)
  updatedAt DateTime @updatedAt
}

// Add more models as needed
```

After editing, run:
```bash
npx prisma generate
npx prisma migrate dev --name add_cliente
```

### Step 2: Create Validation Schemas

Edit `src/lib/validators.ts` to add Zod schemas:

```typescript
export const insertClienteSchema = z.object({
  nome: z.string().min(3, "Nome deve ter pelo menos 3 caracteres"),
  email: z.string().email("Email inválido"),
  telefone: z.string().optional(),
});

export const updateClienteSchema = insertClienteSchema.extend({
  id: z.string().min(1, "ID é obrigatório"),
});
```

### Step 3: Create TypeScript Types

Edit `src/types/index.ts` to add types:

```typescript
import { z } from "zod";
import { insertClienteSchema } from "@/lib/validators";

export type Cliente = z.infer<typeof insertClienteSchema>;
export type InsertCliente = z.infer<typeof insertClienteSchema>;
export type UpdateCliente = z.infer<typeof updateClienteSchema>;
```

### Step 4: Create Server Actions

Create new action files in `src/lib/actions/`:

```typescript
// src/lib/actions/cliente.actions.ts
"use server";

import { insertClienteSchema } from "@/lib/validators";
import { db } from "@/db/prisma";
import { revalidatePath } from "next/cache";
import { formatError } from "@/lib/utils";

export async function createCliente(data: InsertCliente) {
  try {
    const cliente = insertClienteSchema.parse(data);
    
    await db.cliente.create({ data: cliente });
    
    revalidatePath("/admin/clientes");
    return { success: true, message: "Cliente criado com sucesso" };
  } catch (error) {
    return { success: false, message: formatError(error) };
  }
}

export async function getClientes() {
  return await db.cliente.findMany();
}

export async function deleteCliente(id: string) {
  try {
    await db.cliente.delete({ where: { id } });
    revalidatePath("/admin/clientes");
    return { success: true, message: "Cliente excluído com sucesso" };
  } catch (error) {
    return { success: false, message: formatError(error) };
  }
}
```

### Step 5: Create UI Components

Add components in `src/components/`:

```bash
# Add shadcn components as needed
npx shadcn@latest add table
npx shadcn@latest add dialog
npx shadcn@latest add form
```

Create domain-specific components:
```
src/components/shared/cliente/
├── cliente-list.tsx
├── cliente-form.tsx
└── cliente-card.tsx
```

### Step 6: Create Pages

Add pages in `src/app/`:

```typescript
// src/app/admin/clientes/page.tsx
import { getClientes } from "@/lib/actions/cliente.actions";
import { ClienteList } from "@/components/shared/cliente/cliente-list";

export default async function ClientesPage() {
  const clientes = await getClientes();
  
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Clientes</h1>
      <ClienteList clientes={clientes} />
    </div>
  );
}
```

### Example: Customer Management System

Here's how this template adapts to a customer management system:

**1. Database Models** (`prisma/schema.prisma`)
- Cliente, Contato, Endereco, Historico

**2. Validation** (`src/lib/validators.ts`)
- insertClienteSchema, insertContatoSchema

**3. Actions** (`src/lib/actions/`)
- cliente.actions.ts, contato.actions.ts

**4. Pages** (`src/app/`)
- /admin/clientes - List all clients
- /admin/clientes/[id] - Client details
- /admin/clientes/create - Create new client

### Best Practices

1. **Follow Server Actions Pattern** - Always return `{ success: boolean, message: string }`
2. **Validate with Zod** - Validate all input on the server before database operations
3. **Use TypeScript** - Define types for all your domain entities
4. **Keep Components Organized** - Separate domain components in `src/components/shared/`
5. **Revalidate After Mutations** - Use `revalidatePath()` after create/update/delete operations
6. **Check AGENTS.md** - Follow the coding standards and patterns defined in AGENTS.md

### Add shadcn/ui components

```bash
npx shadcn@latest add button
npx shadcn@latest add table
npx shadcn@latest add dialog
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
