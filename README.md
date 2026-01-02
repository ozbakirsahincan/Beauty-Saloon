# Beauty Saloon ERP

Ein umfassendes ERP-System für Schönheitssalons mit Produktverwaltung, Kundenverwaltung, Terminplanung und mehr.

## Tech Stack

### Frontend
- **React 19.2** + **TypeScript** + **Vite**
- **Redux Toolkit** + **RTK Query** (State Management)
- **Tailwind CSS** + **DaisyUI** (Styling)
- **Framer Motion** (Animationen)
- **React Router DOM 7** (Routing)
- **Vitest** + **React Testing Library** (Testing)
- **MSW** (API Mocking)

### Backend
- **Go 1.23** + **Fiber** (Web Framework)
- **GORM** (ORM)
- **MySQL/MariaDB** (Datenbank)
- **JWT** (Authentifizierung)

## Features

### Öffentliche Seiten (Deutsch)
- Home page mit avant-garde Design
- Leistungen (Services)
- Über Uns
- Galerie
- Kontakt
- Impressum, Datenschutz, AGB

### Kundenportal
- Login/Registrierung
- Dashboard
- Terminhistorie
- Adressverwaltung
- Warenkorb

### Admin-Panel
- Dashboard mit Analytics
- Produktverwaltung
- Kategorieverwaltung
- Serviceverwaltung
- Kundenverwaltung
- Inventartracking
- Rechnungsverwaltung
- Kassenfunktion
- Benutzer/Rollenverwaltung
- Einstellungen

## Quick Start

### Voraussetzungen
- Node.js 20+
- Go 1.23+
- MySQL/MariaDB

### Frontend starten
```bash
npm install
npm run dev
```
Frontend läuft auf `http://localhost:5173`

### Backend starten
```bash
cd backend
go mod download
go run cmd/server/main.go
```
Backend läuft auf `http://localhost:4000`

## Development

### Type Checking (WICHTIG)
```bash
npm run type-check-deeply    # Strikte Prüfung vor Commits
npm run type-check           # Schnelle Prüfung
npm run type-check:watch     # Watch Mode
```

### Code Quality
```bash
npm run lint                 # ESLint
npm run lint:fix             # Auto-fix
npm run check-deprecated     # Veraltete Code prüfen
```

### Testing
```bash
# Frontend
npm test                     # Alle Tests
npm test -- --coverage       # Mit Coverage

# Backend
cd backend
go test ./...                # Alle Tests
go test -v -cover ./...      # Mit Coverage
```

### Build
```bash
npm run build                # Production Build
npm run preview              # Vorschau
```

## Projektstruktur

```
beauty_saloon/
├── src/                          # Frontend
│   ├── app/
│   │   ├── api/                  # RTK Query API Slices
│   │   └── store/                # Redux Store
│   ├── features/                 # Feature Modules
│   │   ├── auth/
│   │   └── admin/
│   │       └── products/
│   ├── types/                    # TypeScript Types
│   │   ├── general/
│   │   ├── requests/
│   │   └── responses/
│   ├── pages/                    # Page Components
│   ├── components/               # Reusable Components
│   └── mocks/                    # MSW Mock Handlers
├── backend/                      # Go Backend
│   ├── cmd/server/               # Entry Point
│   ├── internal/
│   │   ├── models/               # GORM Models
│   │   ├── handlers/             # HTTP Handlers
│   │   ├── dto/                  # Data Transfer Objects
│   │   ├── services/             # Business Logic
│   │   ├── middleware/           # JWT, CORS
│   │   └── routes/               # Route Definitions
│   └── pkg/database/             # Database Connection
└── .claude/                      # Dokumentation
```

## Dokumentation

Ausführliche Dokumentation findet sich im `.claude/` Ordner:

- **CORE_RULES.md** - Verpflichtender Workflow für jede Code-Änderung
- **TYPE_SAFETY.md** - Type-Safety Patterns und Regeln
- **FRONTEND_ARCH.md** - React + Tailwind + RTK Query Patterns
- **BACKEND_ARCH.md** - Go Fiber + GORM + JWT Patterns
- **TESTING.md** - TDD Patterns für Frontend und Backend

**Siehe auch:** [CLAUDE.md](./CLAUDE.md) für eine Schnellübersicht.

## Workflow Rules

### Jede Code-Änderung muss:
1. **Type Check:** `npm run type-check-deeply`
2. **TDD:** Zuerst failenden Test schreiben
3. **Minimal:** Max 3-5 Dateien ändern
4. **Verify:** Type Check + Tests bestehen
5. **Report:** "✅ 0 errors" oder Fehleranzahl

### Forbidden Patterns
- ❌ `any` / `unknown` Typen
- ❌ Type casting (`as`, `<Type>`)
- ❌ `data?.field` in RTK Query (nutze `isSuccess` guard)
- ❌ UI Libraries (PrimeReact, MUI, etc.)
- ❌ System Fonts (Arial, Inter, Roboto)

## Type Safety

### Backend DTO → Frontend Type (1:1 Mapping)
```typescript
// Go Backend
type ProductResponse struct {
    ID     uint    `json:"id"`
    Name   string  `json:"name"`
    Price  float64 `json:"price"`
    Stock  int     `json:"stock"`
}

// TypeScript Frontend
export interface ProductResponse {
  id: number;
  name: string;
  price: number;
  stock: number;
}
```

### RTK Query Type Guard Pattern
```typescript
const { data, isSuccess, isLoading, isError } = useGetProductsQuery();

if (isLoading) return <LoadingSpinner />;
if (isError) return <ErrorMessage />;

if (isSuccess) {
  // data ist garantiert definiert - kein optional chaining nötig
  return <div>{data.items.map(...)}</div>;
}
return null;
```

## Lizenz

MIT
