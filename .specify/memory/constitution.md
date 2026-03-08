<!--
Sync Impact Report:
- Version change: 1.0.0 → 1.1.0 (MINOR - Initial template constitution)
- Added sections: All 6 core principles, Technology Stack, Development Workflow, Governance
- Templates requiring updates: None (this is the template baseline)
-->

# [PROJECT_NAME] Constitution

## Core Principles

### I. TypeScript Strict First
Todo código TypeScript deve ser escrito com `strict: true` sem exceções. O uso de `any` é proibido - usar `unknown` com narrowing apropriado. Todos os tipos devem ser derivados de schemas Zod via `z.infer`. A verificação de tipos deve passar completamente antes de qualquer commit.

### II. Server Actions Pattern
Todas as Server Actions devem seguir o padrão de retorno consistente: `{ success: boolean, message: string, data?: any }`. Errors devem ser tratados com `formatError` do utils. Validação com Zod é obrigatória antes de qualquer operação no banco. Revalidation paths devem ser executados após mutações.

### III. Database-First with Prisma
Prisma é a única fonte de verdade para o banco de dados. Queries devem usar o cliente Prisma importado de `@/db/prisma`. Operações atômicas devem usar `$transaction`. Índices devem ser criados quando necessário para performance.

### IV. Validation with Zod
Toda entrada de dados deve ser validada no servidor com schemas Zod. Schemas devem estar centralizados em `lib/validators.ts`. Tipos derivados devem estar em `types/index.ts`. Validação client-side com react-hook-form + zodResolver é obrigatória para todos os formulários.

### V. Security & Authentication
NextAuth v5 com JWT strategy é obrigatório para autenticação. Proteção de rotas via middleware e auth-guards. Roles: admin e user. Providers suportados: Credentials + OAuth (GitHub, Google). Nunca expor segredos em código - usar variáveis de ambiente.

### VI. Code Organization & Architecture
All application code MUST live inside /src directory. Server Actions MUST be organized in /src/lib/actions. Prisma database client MUST be located at /src/db/prisma.ts. Validation schemas MUST be centralized in /src/lib/validators.ts. UI components MUST follow shadcn/ui conventions in /src/components/ui. Shared reusable components MUST be in /src/components/shared. Admin panel components MUST be in /src/components/admin. Test files MUST be placed in /src/tests. Type definitions MUST be in /src/types. NEVER modify shadcn/ui components manually - regenerate via CLI. Custom themes ARE allowed via tailwind extensions and CSS variables.

## Technology Stack

**Frontend**: Next.js 15 (App Router), React 19, TypeScript 5 (strict), Tailwind CSS 3, shadcn/ui (estilo new-york), Radix UI, Lucide React.

**Backend**: Prisma 6, PostgreSQL, NextAuth v5 beta.

**Validação**: Zod 3, react-hook-form, sonner (toast).

**Testes**: Jest 29, ts-jest.

**Arquitetura**: Código em `/src/` com estrutura obrigatória. Componentes UI nunca modificados diretamente - usar `npx shadcn add <component>`. Temas customizados permitidos via CSS variables.

## Development Workflow

**Commits**: atomic, descritivos, em inglês. Estrutura: `type: description` (ex: `feat: add user profile`, `fix: resolve login redirect`).

**Code Review**: Todos PRs devem passar em lint e typecheck. Testes são opcionais mas encorajados para lógicas complexas. Arquitetura deve ser verificada conforme princípio VI.

**Quality Gates**: `npm run lint` e `npm run build` devem passar antes de merge. Prisma generate após mudanças no schema. Estrutura de diretórios verificada antes de merge.

**Ambientes**: dev, test, prod. Mocks apenas em testes - nunca em dev/prod.

**Component Generation**: Sempre usar `npx shadcn@latest add <component>` para novos UI components. Temas customizados permitidos via `styles/globals.css` e CSS variables.

## Governance

**Versioning**: Semantic versioning (MAJOR.MINOR.PATCH). Constitution segue o mesmo padrão.

**Amendments**: Qualquer mudança na constituição deve ser documentada com justificativa. Mudanças incompatíveis requerem MAJOR bump. Novas adições requerem MINOR bump. Correções menores requerem PATCH bump.

**Compliance**: Todos PRs devem verificar conformidade com os princípios. Complexidade deve ser justificada no PR. Usar AGENTS.md para guidance de desenvolvimento. PRs devem incluir checklist de arquitetura (estrutura /src/, components organizados, não-modificação de UI components).

**PR Template Checklist**:
- [ ] Todo código está dentro de `/src/`
- [ ] Server Actions em `/src/lib/actions/`
- [ ] Client em `/src/db/prisma.ts`
- [ ] Schemas em `/src/lib/validators.ts`
- [ ] UI components em `/src/components/ui/` (sem modificações manuais)
- [ ] Shared components em `/src/components/shared/`
- [ ] Admin components em `/src/components/admin/`
- [ ] Types em `/src/types/`
- [ ] `npm run lint` e `npm run build` passam

**Version**: 1.0.0 | **Ratified**: [DATE] | **Last Amended**: [DATE]
