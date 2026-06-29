# Weather App

## Developer Commands
- `npm run dev`: Local dev server (http://localhost:5173)
- `npm run build`: Production build to `dist/`
- `npm run preview`: Preview production build
- `npx eslint .`: Lint project (README mentions `npm run lint`, but it is not in `package.json`)

## Architecture & Constraints
- **API**: Uses OpenWeather API. Requires `VITE_OPENWEATHER_API_KEY` in `.env`.
- **3D Background**: `src/WeatherBackground3D.jsx` uses `@react-three/fiber` and `@react-three/drei` for weather-based 3D visuals.
- **Styling**: Tailwind CSS 4 via `@tailwindcss/vite`.

## Verification
- No automated tests exist. Manual verification in the browser is required.
