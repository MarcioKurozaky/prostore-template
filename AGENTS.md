# AGENTS.md

Guia para agentes de codificação que operam neste repositório.

---

## Visão Geral do Projeto

Template full-stack Next.js 15 com:

- **Next.js 15** (App Router, React 19, TypeScript 5 strict)
- **Tailwind CSS 3** + **shadcn/ui** + Radix UI
- **Prisma 6** + PostgreSQL
- **NextAuth v5 beta** (JWT, multi-provider)
- **Zod 3** para validação + **react-hook-form** para formulários
- **Jest 29** + ts-jest para testes

O código da aplicação está em `src/`. Todos os comandos abaixo devem ser executados a partir da raiz do projeto.

---

## Comandos Essenciais

```bash
# Desenvolvimento
npm run dev          # Next.js dev server em http://localhost:3000

# Build
npm run build        # Build de produção
npm run start        # Servidor de produção

# Lint
npm run lint         # ESLint (next/core-web-vitals + next/typescript)

# Testes
npm test             # Roda todos os testes Jest
npm run test:watch   # Modo watch

# Banco de dados
npx prisma generate  # Gera o Prisma Client
npx prisma migrate dev  # Aplica migrações
npx prisma studio    # Interface visual do banco
```

---

## Estrutura de Diretórios (`src/`)

```
src/
├── app/                          # App Router Root
│   ├── (auth)/                  # Route Group: Authentication
│   ├── (root)/                  # Route Group: Public pages
│   ├── admin/                   # Admin Dashboard (Protected)
│   ├── user/                    # User Profile (Protected)
│   ├── api/                     # Backend API Routes
│   └── ...
│
├── components/
│   ├── ui/                      # shadcn/ui components (Never edit manually)
│   ├── shared/                  # Reusable components
│   ├── admin/                   # Admin components
│   ├── user/                    # User components
│   └── layout/                  # Theme provider, footer, etc.
│
├── lib/
│   ├── actions/                 # Server Actions
│   ├── validators.ts           # Zod schemas
│   ├── utils.ts                 # Utilities (cn, formatError, etc.)
│   ├── auth.ts                  # NextAuth config
│   ├── auth-guard.ts            # requireAuth, requireAdmin
│   └── uploadthing.ts           # File upload config
│
├── db/
│   └── prisma.ts                # Prisma client (singleton)
│
├── types/
│   ├── index.ts                 # Zod inferred types
│   └── next-auth.d.ts           # Session augmentation
│
└── tests/                       # Jest tests
```

---

## Configuração TypeScript

- `strict: true` — sem exceções
- Path alias `@/*` → `./src/*`
- `moduleResolution: "bundler"` (padrão Next.js 15)
- Target: `ES2017`

---

## Estilo de Código

### Diretivas de Módulo

```ts
// Sempre na primeira linha quando necessário
"use server";  // Server Actions e módulos server-only
"use client";   // Componentes com hooks, eventos, estado
```

### Imports

```ts
// 1. Diretiva
// 2. Imports externos (next, react, libs)
// 3. Imports internos com alias @/
// 4. Imports de tipo separados com `import type`

import { notFound } from "next/navigation";
import { revalidatePath } from "next/cache";
import { db } from "@/db/prisma";
import type { User } from "@/types";
```

### Nomenclatura

| Elemento | Convenção | Exemplo |
|---|---|---|
| Componentes React | PascalCase | `ProductForm`, `AddToCart` |
| Arquivos de componentes | kebab-case | `product-form.tsx` |
| Server Actions | camelCase + verbo | `createProduct`, `deleteUser` |
| Hooks | camelCase com prefixo `use` | `useMobile` |
| Interfaces / Props | PascalCase + Props | `ProductFormProps` |
| Constantes | UPPER_SNAKE_CASE | `PAGE_SIZE`, `APP_NAME` |
| Variáveis / funções | camelCase | `formatCurrency` |

### Tipos

- **Nunca usar `any`** — usar `unknown` e fazer narrowing
- Types derivados dos schemas Zod via `z.infer`
- Definir todos os tipos em `src/types/index.ts`
- Usar `import type` para imports de tipo puro

---

## Padrão de Server Actions

Todo Server Action deve seguir este padrão de retorno:

```ts
"use server";

export async function createUser(data: InsertUser) {
  try {
    // 1. Validar com Zod
    const user = insertUserSchema.parse(data);

    // 2. Lógica de negócio / DB
    await db.user.create({ data: user });

    // 3. Revalidar cache
    revalidatePath("/admin/users");

    return { success: true, message: "Usuário criado com sucesso" };
  } catch (error) {
    return { success: false, message: formatError(error) };
  }
}
```

**Regras:**
- Sempre retornar `{ success: boolean, message: string }`
- Re-lançar erros de redirect do Next.js: `if (isRedirectError(error)) throw error;`
- Validar com Zod **antes** de qualquer operação no banco
- Usar `revalidatePath` após mutações

---

## Tratamento de Erros

Usar a função centralizada `formatError` de `@/lib/utils`:

```ts
import { formatError } from "@/lib/utils";
```

Nunca expor stack traces ou mensagens de erro internas ao usuário.

---

## Validação com Zod

- Todos os schemas em `src/lib/validators.ts`
- Usar `.parse()` no servidor ou `.safeParse()` quando precisar tratar manualmente
- Validar **sempre no servidor**, mesmo que o frontend já valide

---

## Formulários (Client Components)

```tsx
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";

const form = useForm<InsertUser>({
  resolver: zodResolver(insertUserSchema),
  defaultValues: { ... },
});
```

- Sempre usar `react-hook-form` + `zodResolver` + componentes `Form*` do shadcn/ui
- Feedback de sucesso/erro via `toast` do **sonner**

---

## Banco de Dados (Prisma)

```ts
import { db } from "@/db/prisma";

// Usar $transaction para operações atômicas
await db.$transaction(async (tx) => {
  await tx.user.create({ ... });
});

// Serializar objetos Prisma antes de passar a Client Components
import { convertToPlainObject } from "@/lib/utils";
const user = convertToPlainObject(await db.user.findFirst(...));
```

- **Nunca** importar `PrismaClient` diretamente — usar sempre `db` de `@/db/prisma`
- Decimais são serializados para `string` automaticamente
- Usar `convertToPlainObject` ao passar dados do servidor para componentes cliente

---

## Autenticação

```ts
import { auth } from "@/lib/auth";

const session = await auth();
if (!session) redirect("/sign-in");
if (session.user.role !== "admin") redirect("/unauthorized");
```

- Middleware em `src/middleware.ts` protege automaticamente as rotas configuradas
- A Session contém campos customizados: `user.role`

---

## Componentes UI

- Componentes em `src/components/ui/` são gerados pelo **shadcn/ui** — **nunca editar diretamente**
- Para adicionar novos componentes: `npx shadcn@latest add <componente>`
- Ícones: usar exclusivamente **lucide-react**
- Estilização: `cn()` de `@/lib/utils` para mesclar classes Tailwind condicionalmente

---

## Testes

- Framework: **Jest 29** + **ts-jest**
- Arquivos de teste em `src/tests/` com sufixo `.test.ts`
- Mocks **apenas em testes** — nunca simular dados em dev/prod

---

## Regras de Segurança

- Nunca expor segredos — usar variáveis de ambiente (`.env`)
- Validar e sanitizar toda entrada de dados no servidor
- Usar queries parametrizadas do Prisma (nunca concatenar SQL)
- Server Actions são o único ponto de mutação — nunca expor lógica sensível no cliente
