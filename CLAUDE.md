# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

---

## Project Overview

Beauty Saloon ERP system - a German beauty salon management platform with:
- **Frontend:** React 19.2 + TypeScript + Vite + Tailwind CSS + RTK Query
- **Backend:** Go 1.23 + Fiber framework + GORM + MySQL/MariaDB
- **Auth:** JWT-based authentication
- **Testing:** Vitest (frontend), Go httptest (backend)

The project has extensive documentation in `.claude/` - **read those files first** for detailed rules.

---

## Development Commands

### Frontend
```bash
npm run dev                # Start Vite dev server (port 5173)
npm run build              # Build for production
npm run preview            # Preview production build

# Type Safety (MANDATORY after changes)
npm run type-check         # Basic TypeScript check
npm run type-check-deeply  # Strict check + ESLint (use before commits)

# Code Quality
npm run lint               # Run ESLint
npm run lint:fix           # Auto-fix ESLint issues
npm run check-deprecated   # Check for deprecated code

# Testing
npm test                   # Run all Vitest tests
```

### Backend
```bash
cd backend

# Run server
go run cmd/server/main.go  # Starts on port 4000

# Testing
go test ./...              # Run all tests
go test ./internal/handlers # Test handlers
go test -v -cover ./...    # With coverage

# Build
go build -o server cmd/server/main.go
```

---

## Mandatory Workflow (CORE_RULES.md)

**Every code change must follow this sequence:**

1. `npm run type-check-deeply` - Show current errors
2. Write **FAILING test first** (TDD)
3. Make minimal change (max 3-5 files)
4. `npm run type-check-deeply` - Verify fix
5. Run tests - all must pass
6. Report: "✅ 0 errors" or error count

**NEVER proceed to next task until tests pass.**

---

## Type Safety Rules (TYPE_SAFETY.md)

### Forbidden Patterns
- ❌ `any` type usage
- ❌ `unknown` type usage
- ❌ Type casting (`as`, `<Type>`)
- ❌ `data?.field` in RTK Query (use `isSuccess` guard instead)
- ❌ `|| []`, `|| {}` fallbacks

### Required Patterns
- ✅ Backend DTO = Frontend Type (1:1 mapping)
- ✅ All incoming/outgoing data must be typed
- ✅ RTK Query type guards (`isSuccess` blocks)
- ✅ Explicit null checks (`number | null`, not `number?`)

### RTK Query Type Guard Pattern
```typescript
const { data, isSuccess, isLoading, isError } = useGetProductsQuery();

if (isLoading) return <LoadingSpinner />;
if (isError) return <ErrorMessage />;

if (isSuccess) {
  // data is guaranteed defined - no optional chaining needed
  return <div>{data.items.map(...)}</div>;
}
return null;
```

---

## Architecture

### Backend (Go + Fiber + GORM)
```
backend/
├── cmd/server/main.go         # Entry point
├── internal/
│   ├── models/                # GORM database models
│   ├── handlers/              # HTTP handlers
│   ├── dto/                   # Data transfer objects
│   ├── services/              # Business logic
│   ├── middleware/            # JWT, CORS, etc.
│   └── routes/                # Route definitions
└── pkg/database/              # Database connection
```

**Key patterns:**
- Use `db.Transaction()` for multi-step operations
- Use `Preload()` to avoid N+1 queries
- Nullable fields use pointers: `*uint`, `*string`
- Responses wrapped: `{ success: true, data: ... }`

### Frontend (React + Tailwind + RTK Query)
```
src/
├── app/
│   ├── api/apiSlice.ts        # Base RTK Query slice
│   └── store/                 # Redux store setup
├── features/
│   └── [feature]/
│       ├── [feature]Api.ts    # RTK Query endpoints
│       └── index.ts
├── types/
│   ├── general/Common.ts      # ApiResponse, ApiListResponse
│   ├── requests/              # API request types
│   └── responses/             # API response types (1:1 with backend DTOs)
├── pages/                     # Page components
├── components/                # Reusable UI components
└── mocks/                     # MSW handlers
```

**File structure rule:** Split `.tsx` (view), `.types.ts`, `.utils.ts`

### Type Mapping (Go → TypeScript)
| Go Type | TypeScript Type |
|---------|-----------------|
| `uint`, `int` | `number` |
| `*uint`, `*int` | `number \| null` |
| `string` | `string` |
| `*string` | `string \| null` |
| `time.Time` | `string` (ISO 8601) |
| `[]Model` | `Type[]` |
| `*Model` | `Type \| null` |

---

## Design Rules

### Landing Pages (Public-Facing)
- ✅ Avant-garde, bold, distinctive designs
- ✅ Asymmetric layouts, unique typography
- ✅ High-impact animations
- ❌ Table-based layouts, admin panel aesthetics

### Admin Pages (Internal)
- ✅ Functional, clean, data-focused
- ✅ Tables, forms, CRUD operations
- ✅ Focus on productivity

### Forbidden UI Libraries
- ❌ PrimeReact, MUI, AntD, shadcn
- ✅ Tailwind CSS only (no CSS files)

---

## Testing (TESTING.md)

### Frontend (Vitest)
```bash
npm test                    # All tests
npm test ProductList        # Specific test
```
- Test behavior, not implementation
- No `sleep()` or arbitrary waits
- Mock RTK Query responses

### Backend (Go)
```bash
go test ./...              # All tests
go test ./internal/handlers # Handler tests
```
- Use `httptest` for endpoint testing
- Use in-memory database for tests
- Table-driven tests for validation

---

## Backend-Frontend Sync

When adding a new feature:

1. **Backend:** Create DTO in `internal/dto/`
2. **Frontend:** Create matching type in `src/types/responses/`
3. **Frontend:** Add RTK Query endpoint in `src/features/`
4. **Frontend:** Use `isSuccess` guard in component
5. **Verify:** `npm run type-check-deeply` ✅

---

## Key Files Reference

- `src/main.tsx` - App entry point with Redux + MSW
- `src/App.tsx` - Route configuration (public/customer/admin)
- `src/types/general/Common.ts` - Shared API types
- `src/app/api/apiSlice.ts` - RTK Query base configuration
- `backend/cmd/server/main.go` - Backend entry point
- `backend/internal/models/` - Database models
- `.claude/CORE_RULES.md` - Mandatory workflow rules
- `.claude/TYPE_SAFETY.md` - Type safety patterns
- `.claude/FRONTEND_ARCH.md` - React + Tailwind patterns
- `.claude/BACKEND_ARCH.md` - Go + Fiber + GORM patterns
