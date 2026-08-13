# VicStatus

Expo / React Native app that shows all of the phone's sensors in real time, with a terminal-style look (green on black).

## Screens

**Compass** — live heading from the magnetometer.

**Sensors** — live readout panel for:
- Accelerometer
- Gyroscope
- Magnetometer (raw values)
- Device orientation
- Ambient light
- Pedometer
- GPS (latitude, longitude, altitude, speed, heading)
- Battery (level and charging state)

Each sensor is flagged as available/unavailable depending on the device's hardware.

## Stack

- Expo SDK 52 / React Native 0.76
- Expo Router (tab navigation) + TypeScript
- `expo-sensors`, `expo-location`, `expo-battery`

## Development

```bash
npm install
npm start
```

Scan the QR with Expo Go (SDK 52) or use `npm run android` / `npm run ios`.

## Build

```bash
npx eas-cli build --platform android --profile preview   # directly installable APK
npx eas-cli build --platform android --profile production
```
