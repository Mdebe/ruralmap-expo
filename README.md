# RuralMap (Expo / React Native)

Every Home. Mapped. — the mobile app, built with Expo, expo-router, and TypeScript.

## Getting started

```bash
npm install
npx expo start
```

Scan the QR code with the Expo Go app (iOS/Android), or press `i` / `a` for a simulator,
or `w` for web.

## Screens

- `(tabs)/index` — Dashboard: stats, quick actions
- `(tabs)/map` — Map View with map/list toggle and household pins (SVG mock map)
- `(tabs)/search` — Search by surname, house number, or digital address
- `(tabs)/reports` — Reports list
- `(tabs)/profile` — Field agent profile
- `register` — Register Household (modal), with GPS/photo capture placeholders
- `household/[id]` — Household Details (digital address stamp, GPS, directions/share)

## Structure

```
app/                 expo-router routes (file-based, mirrors the screens above)
components/          Reusable UI: ScreenHeader, StatCard, StatusBadge, QuickAction,
                     DigitalAddressStamp, HouseholdListItem, FormField, StepperField, MapView
lib/mockData.ts      Mock household dataset + types, shared by every screen
lib/theme.ts         Color, radius, and shadow tokens shared by every component
assets/              App icon / splash placeholders (solid green) — replace with real artwork
```

All data is mocked in `lib/mockData.ts`. The map is a stylised SVG mock; swap in
`react-native-maps` (with a Google Maps API key) for production, keeping the same
`households` prop shape so `MapView.tsx` only needs its internals replaced.
