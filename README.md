# Pathfinder BX-BE — NestJS Backend Application

This is the **backend service** for the **Pathfinder application**, built using [NestJS](https://nestjs.com/). It powers the application's core API functionality, handles data operations using PostgreSQL and Drizzle ORM, and integrates with Supabase for file and data management.

---

## Table of Contents

- [Pathfinder BX-BE — NestJS Backend Application](#pathfinder-bx-be--nestjs-backend-application)
  - [Table of Contents](#table-of-contents)
  - [Tech Stack](#tech-stack)
  - [Features](#features)
  - [Getting Started](#getting-started)
    - [Prerequisites](#prerequisites)
  - [Project setup](#project-setup)
    - [Installation](#installation)
    - [Environment Configuration](#environment-configuration)
    - [Run the App](#run-the-app)
    - [Run Tests](#run-tests)
  - [Project Folder Structure](#project-folder-structure)
  - [Creating a New API](#creating-a-new-api)
  - [Authentication Middleware](#authentication-middleware)
    - [Example](#example)
  - [API Documentation with Swagger](#api-documentation-with-swagger)
    - [Swagger Decorators \& Best Practices](#swagger-decorators--best-practices)
    - [Controller \& Route-Level Decorators](#controller--route-level-decorators)
    - [DTO-Level Decorators](#dto-level-decorators)
  - [Standards \& Best Practices](#standards--best-practices)
  - [Deployments](#deployments)
  - [Resources](#resources)
  - [Support](#support)
  - [Stay in touch](#stay-in-touch)
  - [License](#license)

---

## Tech Stack

- ⚙️ **NestJS** – Progressive Node.js framework
- 🛠️ **TypeScript** – Strongly typed JavaScript
- 🧱 **PostgreSQL** – Relational database
- 🌿 **Drizzle ORM** – Type-safe SQL query builder
- 🧩 **Supabase Client** – For object storage and backend-as-a-service utilities
- 🧪 **Swagger** – API documentation (available at `/api`)

## Features

- Robust RESTful APIs for Pathfinder frontend
- Modular codebase with domain-based separation
- Integrated Supabase storage for uploads/downloads
- Type-safe database queries via Drizzle ORM
- Swagger API docs for easier collaboration

## Getting Started

### Prerequisites

- Node.js v18+
- PostgreSQL installed locally or remote access
- Supabase project and credentials

## Project setup

### Installation

```bash
# Clone the repository
git clone https://aolrepo.artofliving.org/scm/pf/nestjs-boilerplate.git
cd nestjs-boilerplate

# Install dependencies
npm install
```

### Environment Configuration

```bash
PORT = 21868
DATABASE_URL = "postgresql://postgres:postgres@localhost:54322/postgres"
SUPABASE_URL = https://dev-bx.artofliving.org
SUPABASE_ANON_KEY = your-supabase-anon-key
JWT_SECRET=yourjwtsecret
CORS=http://localhost:4000,...,https://bx.artofliving.org
CORS_RX=https://dev-enroll.artofliving.org,...,https://enroll.artofliving.org
```

### Run the App

```bash
npm run start:dev
npm run start:dev -- -b swc
npm run build
npm run start:prod
```

### Run Tests

```bash
npm run test
npm run test:e2e
npm run test:cov
```

## Project Folder Structure

```bash
BX-BE-NEST-APP/
├── dist/                           # Compiled output
├── node_modules/                   # Node.js packages
├── src/                            # Source code
│   ├── _shared/                    # Shared utilities and modules
│   │   ├── auth/                   # Authentication helpers
│   │   │   └── index.ts
│   │   ├── constants/              # Reusable constants
│   │   │   └── index.ts
│   │   ├── decorators/             # Custom decorators
│   │   │   └── index.ts
│   │   ├── guards/                 # Auth guards
│   │   │   └── index.ts
│   │   ├── middleware/             # Custom middleware
│   │   │   └── index.ts
│   │   ├── types/                  # Shared TypeScript types/interfaces
│   │   │   └── index.ts
│   │   └── index.ts                # Re-exports all shared modules
│   ├── db/                         # Database integration
│   │   ├── drizzle/
│   │   └── supabase/
│   ├── user/                       # User module logic
│   │   ├── dto/                    # Data Transfer Objects
│   │   ├── entities/               # ORM entities/models
│   │   ├── user.controller.ts
│   │   ├── user.controller.spec.ts
│   │   ├── user.module.ts
│   │   ├── user.repository.ts
│   │   ├── user.service.ts
│   │   └── user.service.spec.ts
│   ├── app.controller.ts           # Root application controller
│   ├── app.controller.spec.ts
│   ├── app.module.ts               # Root module definition
│   ├── app.service.ts              # Root-level services
│   └── main.ts                     # Entry point to bootstrap the app
├── test/                           # Global tests or helpers
├── .env                            # Environment configuration
├── .gitignore                      # Git ignored files
├── .prettierrc                     # Prettier formatting configuration
├── ecosystem.config.js             # PM2 process manager configuration
├── eslint.config.mjs               # ESLint linter configuration
├── nest-cli.json                   # Nest CLI configuration
├── package.json                    # Project metadata and scripts
├── package-lock.json               # Exact versions of dependencies
├── tsconfig.json                   # TypeScript compiler options
├── tsconfig.build.json             # TypeScript config for production build
├── tsconfig.build.tsbuildinfo      # Build info cache for incremental builds
└── README.md                       # Project documentation


```

## Creating a New API

To generate a new API using NestJS CLI:

```bash
npx nest g resource <your-resource-name>
```

When prompted:
- Choose `REST API`
- Confirm `CRUD endpoints`
- Choose `Yes` for generating DTOs and service

This generates:
- A module (`your-resource.module.ts`)
- A controller (`your-resource.controller.ts`)
- A service (`your-resource.service.ts`)
- DTO files under `dto/`

You can now define endpoints in the controller, business logic in the service, and request validation in the DTOs.

## Authentication Middleware

Authentication is enabled **globally** using a provider configuration in `app.module.ts`:

```ts
{
  provide: 'APP_GUARD',
  useClass: AuthGuard,
}
```

To **make any route public**, use the custom `@Public()` decorator available from `@/_shared`.

### Example

```ts

import { Public } from '@/_shared';

@Public()
export class UserController {
  constructor(private readonly userService: UserService) {}
}
```

## API Documentation with Swagger

Swagger is enabled for easier API testing and collaboration. Visit:

```bash
http://localhost:3000/api
```

### Swagger Decorators & Best Practices

### Controller & Route-Level Decorators

```ts
@ApiTags('Users')
@ApiOperation({ summary: 'Get all users' })
@ApiResponse({ status: 200, description: 'List of users returned' })
```

### DTO-Level Decorators

```ts
export class CreateUserDto {
  @ApiProperty({ example: 'John Doe', description: 'Full name of the user' })
  name: string;

  @ApiPropertyOptional({ example: 'john@example.com' })
  email?: string;
}
```

## Standards & Best Practices

- Modular structure
- Guards under `common/guards`
- Shared logic in `common/utils`
- Avoid circular imports
- Use `async/await` only
- Group business logic in services

## Deployments

_TBD_

## Resources

- [NestJS Docs](https://docs.nestjs.com)
- [Discord](https://discord.gg/G7Qnnhy)
- [Courses](https://courses.nestjs.com)
- [NestJS Devtools](https://devtools.nestjs.com)
- [Support Nest](https://docs.nestjs.com/support)

## Support

Open-source project backed by contributors.

## Stay in touch

_TBD_

## License

MIT