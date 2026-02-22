# StockSimple

Control de stock simplificado para pequeños comercios. Mobile-first PWA.

## Stack
- React + TypeScript + Vite
- Tailwind CSS + shadcn/ui
- Zustand (estado)
- IndexedDB (local) + Supabase (sync)
- PWA (offline-first)

## Setup

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Estructura

```
src/
├── components/     # Componentes reutilizables
│   ├── producto/   # ProductoCard, ProductoModal
│   ├── scanner/    # ScannerModal (cámara)
│   └── ui/         # StatsCard, etc
├── pages/          # Home, etc
├── stores/         # Zustand stores
├── types/          # TypeScript types
└── ...
```

## Features MVP

- ✅ Alta rápida de productos
- ✅ Scanner de códigos de barras
- ✅ Control de stock mínimo
- ✅ Alertas visuales
- 🔄 Sync con cloud (próximamente)

## Contribuir

1. Fork del repo
2. Crear branch: `git checkout -b feature/nombre`
3. Commit: `git commit -m "Descripción"`
4. Push: `git push origin feature/nombre`
5. Abrir PR
