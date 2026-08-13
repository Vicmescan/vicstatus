# VicStatus

App de Expo / React Native que muestra en tiempo real todos los sensores del móvil, con estética de terminal (verde sobre negro).

## Pantallas

**Brújula** — rumbo en vivo a partir del magnetómetro.

**Sensores** — panel con lectura en directo de:
- Acelerómetro
- Giroscopio
- Magnetómetro (valores crudos)
- Orientación del dispositivo
- Luz ambiental
- Podómetro
- GPS (latitud, longitud, altitud, velocidad, rumbo)
- Batería (nivel y estado de carga)

Cada sensor se marca como disponible/no disponible según el hardware del dispositivo.

## Stack

- Expo SDK 52 / React Native 0.76
- Expo Router (navegación por pestañas) + TypeScript
- `expo-sensors`, `expo-location`, `expo-battery`

## Desarrollo

```bash
npm install
npm start
```

Escanea el QR con Expo Go (SDK 52) o usa `npm run android` / `npm run ios`.

## Build

```bash
npx eas-cli build --platform android --profile preview   # APK instalable directo
npx eas-cli build --platform android --profile production
```
