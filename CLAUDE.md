# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Dashboard for school uniform management system (Sistema de Uniformes). Fresh Next.js 16 project with App Router pattern.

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
- **Styling**: Tailwind CSS v4 with `@tailwindcss/postcss`
- **Fonts**: Geist Sans and Geist Mono via `next/font`
- **React**: React 19

## Architecture

- Uses Next.js App Router pattern with `app/` directory structure
- Path alias `@/*` maps to project root
- Global styles in `app/globals.css` using Tailwind CSS v4 `@import "tailwindcss"` syntax
- Dark mode support via `prefers-color-scheme` media query
- CSS custom properties for theme colors (`--background`, `--foreground`)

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
