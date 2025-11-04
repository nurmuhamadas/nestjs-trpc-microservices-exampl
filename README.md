# NestJS tRPC Microservices Example

[![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9.2-blue.svg)](https://www.typescriptlang.org/)
[![NestJS](https://img.shields.io/badge/NestJS-11.0.1-red.svg)](https://nestjs.com/)
[![tRPC](https://img.shields.io/badge/tRPC-11.7.1-blue.svg)](https://trpc.io/)
[![Turbo](https://img.shields.io/badge/Turbo-2.6.0-orange.svg)](https://turbo.build/)
[![PNPM](https://img.shields.io/badge/PNPM-9.0.0-yellow.svg)](https://pnpm.io/)

A modern microservices architecture built with NestJS and tRPC, demonstrating scalable service communication patterns using TypeScript and monorepo tooling.

## Project Overview

This project showcases a microservices architecture where two independent services (`items` and `payments`) communicate seamlessly using tRPC for type-safe API interactions. The `items` service handles item management and integrates with the `payments` service to validate payment information during item creation. Built with NestJS for robust backend development, tRPC for end-to-end type safety, and Turborepo for efficient monorepo management.

### Key Features

- **Microservices Architecture**: Decoupled services running independently on different ports
- **Type-Safe Communication**: tRPC ensures compile-time type safety across service boundaries
- **Monorepo Management**: Turborepo handles build orchestration and caching
- **RESTful APIs**: Traditional REST endpoints for external integrations
- **Modular Design**: Clean separation of concerns with dedicated modules
- **Configuration Management**: Environment-based configuration with NestJS ConfigModule
- **Testing Ready**: Jest setup for unit and e2e testing
- **Code Quality**: ESLint and Prettier for consistent code standards

### Architecture

```
┌─────────────────┐    tRPC     ┌─────────────────┐
│   Items Service │◄───────────►│ Payments Service│
│    (Port 3000)  │             │   (Port 3001)   │
│                 │             │                 │
│ • Item CRUD     │             │ • Payment CRUD  │
│ • Payment       │             │ • tRPC Router   │
│   Validation    │             │                 │
└─────────────────┘             └─────────────────┘
```

**Service Communication Flow:**

1. Items service receives a create item request with payment ID
2. Items service calls Payments service via tRPC to validate payment exists
3. Payments service returns payment details or throws NotFoundException
4. Items service creates item with validated payment reference

**Benefits:**

- **Scalability**: Services can be scaled independently
- **Modularity**: Each service focuses on specific business domain
- **Type Safety**: tRPC prevents runtime errors from API mismatches
- **Maintainability**: Clear boundaries and responsibilities
- **Performance**: Efficient communication with minimal overhead

## Installation

### Prerequisites

- Node.js 18+
- PNPM 9.0.0+

### Setup

1. **Clone the repository:**

   ```bash
   git clone <repository-url>
   cd nestjs-trpc-microservices
   ```

2. **Install dependencies:**

   ```bash
   pnpm install
   ```

3. **Environment Configuration:**
   Create `.env` files in each service directory:

   `apps/items/.env`:

   ```env
   PORT=3000
   PAYMENTS_URL=http://localhost:3001
   ```

   `apps/payments/.env`:

   ```env
   PORT=3001
   ```

## Usage

### Development

Start all services in development mode:

```bash
pnpm run dev
```

Start individual services:

```bash
# Items service
cd apps/items && pnpm run dev

# Payments service
cd apps/payments && pnpm run dev
```

### Building

Build all services:

```bash
pnpm run build
```

Build specific service:

```bash
cd apps/items && pnpm run build
cd apps/payments && pnpm run build
```

### API Endpoints

#### Items Service (Port 3000)

**Create Item**

```http
POST /items
Content-Type: application/json

{
  "name": "Sample Item",
  "description": "A sample item description",
  "price": 29.99,
  "paymentId": 1
}
```

**Response:**

```json
{
  "id": 1,
  "name": "Sample Item",
  "description": "A sample item description",
  "price": 29.99,
  "paymentId": 1
}
```

#### Payments Service (Port 3001)

**Create Payment**

```http
POST /payments
Content-Type: application/json

{
  "number": 1234567890123456,
  "code": 123,
  "expiration": "12/25"
}
```

**Response:**

```json
{
  "id": 1,
  "number": 1234567890123456,
  "code": 123,
  "expiration": "12/25"
}
```

**Get Payment (tRPC)**

```typescript
// Via tRPC client
const payment = await paymentsClient.payments.getPayment.query({ id: 1 });
```

## Development

### Code Quality

```bash
# Lint code
pnpm run lint

# Format code
pnpm run format

# Type checking
pnpm run check-types
```

### Testing

```bash
# Run all tests
pnpm run test

# Run e2e tests
cd apps/items && pnpm run test:e2e
cd apps/payments && pnpm run test:e2e
```

## Project Structure

```
nestjs-trpc-microservices/
├── apps/
│   ├── items/                 # Items microservice
│   │   ├── src/
│   │   │   ├── clients/       # tRPC clients for inter-service comms
│   │   │   ├── items/         # Items domain logic
│   │   │   └── main.ts        # Application bootstrap
│   │   └── package.json
│   └── payments/              # Payments microservice
│       ├── src/
│       │   ├── payments/      # Payments domain logic
│       │   └── main.ts        # Application bootstrap
│       └── package.json
├── packages/
│   ├── trpc/                  # Shared tRPC types and routers
│   ├── eslint-config/         # Shared ESLint configuration
│   └── typescript-config/     # Shared TypeScript configuration
├── package.json               # Root package.json with scripts
├── turbo.json                 # Turborepo configuration
└── pnpm-workspace.yaml        # PNPM workspace configuration
```
