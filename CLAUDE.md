# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Dashboard for school uniform management system (Sistema de Uniformes). Next.js 16 project with App Router pattern. The UI is in Spanish.

## Development Commands

```bash
npm run dev      # Start development server at http://localhost:3000
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Tech Stack

- **Framework**: Next.js 16 with App Router (`app/` directory)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS v4 with `@tailwindcss/postcss`, shadcn/ui components
- **State**: Redux Toolkit (`lib/store/`)
- **Forms**: React Hook Form with Zod validation
- **React**: React 19

## Architecture

### Route Structure
- `app/(admin)/` - Authenticated admin routes (dashboard, escuelas, productos, tallas, sucursales, inventarios, pedidos, usuarios)
- `app/(auth)/` - Authentication routes (login)
- Route groups use shared layouts

### State Management
Redux store in `lib/store/` with slices per domain:
- `authSlice` - User authentication state
- `escuelasSlice` - Schools management
- `productosSlice` - Products catalog
- `tallasSlice` - Sizes
- `sucursalesSlice` - Branches
- `inventariosSlice` - Inventory
- `pedidosSlice` - Orders
- `usuariosSlice` - Internal users

Use typed hooks from `lib/store/hooks.ts`: `useAppDispatch`, `useAppSelector`

### Path Alias
`@/*` maps to project root (e.g., `@/components/ui/button`, `@/lib/store`)

## Requirements Documentation

The `claude_code_requerimientos_pantallas/` directory contains screen requirements in YAML format. This repository covers the **Admin Panel** only, which includes:

- **Dashboard & Auth**: Login, admin dashboard
- **School Management**: School catalog, registration, and details
- **Product Management**: Product catalog, create/view products
- **Size Management**: Size catalog, create sizes
- **Branch Management**: Branch catalog, create/view branches
- **Inventory Management**: Stock control per branch
- **Order Management**: Order processing and tracking
- **Internal User Management**: Users, authentication, and security settings

The admin panel uses **policy-based access control** - the same codebase serves both general admins and branch employees, with UI/features filtered based on user policies.

Each requirements file follows a consistent structure with functional requirements, UI structure, business rules, and acceptance criteria.
