import { useEffect, useRef, useState } from 'react';
import {
  Accelerometer,
  Barometer,
  DeviceMotion,
  DeviceMotionMeasurement,
  Gyroscope,
  LightSensor,
  Magnetometer,
  Pedometer,
} from 'expo-sensors';
import type { EventSubscription as Subscription } from 'expo-modules-core';
import * as Location from 'expo-location';
import * as Battery from 'expo-battery';

const UPDATE_INTERVAL_MS = 400;

type Vector3 = { x: number; y: number; z: number };

function useVectorSensor(
  sensor: {
    addListener: (cb: (v: Vector3) => void) => Subscription;
    setUpdateInterval: (ms: number) => void;
    isAvailableAsync: () => Promise<boolean>;
  },
  intervalMs = UPDATE_INTERVAL_MS
) {
  const [data, setData] = useState<Vector3>({ x: 0, y: 0, z: 0 });
  const [available, setAvailable] = useState<boolean | null>(null);

  useEffect(() => {
    let sub: Subscription | null = null;
    sensor.isAvailableAsync().then((ok) => {
      setAvailable(ok);
      if (!ok) return;
      sensor.setUpdateInterval(intervalMs);
      sub = sensor.addListener(setData);
    });
    return () => sub?.remove();
  }, []);

  return { data, available };
}

export function useAccelerometer() {
  return useVectorSensor(Accelerometer);
}

export function useGyroscope() {
  return useVectorSensor(Gyroscope);
}

export function useMagnetometerRaw() {
  return useVectorSensor(Magnetometer);
}

// Heading in degrees (0-360, 0 = magnetic north), smoothed with a simple low-pass filter.
// Assumes the phone is held roughly flat, which is the common case for a compass app.
export function useHeading() {
  const [heading, setHeading] = useState(0);
  const [available, setAvailable] = useState<boolean | null>(null);
  const smoothed = useRef(0);

  useEffect(() => {
    let sub: Subscription | null = null;
    Magnetometer.isAvailableAsync().then((ok) => {
      setAvailable(ok);
      if (!ok) return;
      Magnetometer.setUpdateInterval(120);
      sub = Magnetometer.addListener(({ x, y }) => {
        let angle = Math.atan2(y, x) * (180 / Math.PI);
        if (angle < 0) angle += 360;
        // shortest-path low-pass filter to avoid jitter and the 0/360 wrap glitch
        let delta = angle - smoothed.current;
        if (delta > 180) delta -= 360;
        if (delta < -180) delta += 360;
        smoothed.current = (smoothed.current + delta * 0.2 + 360) % 360;
        setHeading(smoothed.current);
      });
    });
    return () => sub?.remove();
  }, []);

  return { heading, available };
}

export function headingToCardinal(deg: number) {
  const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SO', 'O', 'NO'];
  return dirs[Math.round(deg / 45) % 8];
}

// Pressure (hPa) + a barometric-formula altitude estimate (assumes standard sea-level pressure).
export function useBarometer() {
  const [pressure, setPressure] = useState<number | null>(null);
  const [relativeAltitude, setRelativeAltitude] = useState<number | null>(null);
  const [available, setAvailable] = useState<boolean | null>(null);

  useEffect(() => {
    let sub: Subscription | null = null;
    Barometer.isAvailableAsync().then((ok) => {
      setAvailable(ok);
      if (!ok) return;
      Barometer.setUpdateInterval(1000);
      sub = Barometer.addListener(({ pressure, relativeAltitude: relAlt }) => {
        setPressure(pressure);
        if (typeof relAlt === 'number') setRelativeAltitude(relAlt);
      });
    });
    return () => sub?.remove();
  }, []);

  const barometricAltitude =
    pressure != null ? 44330 * (1 - Math.pow(pressure / 1013.25, 1 / 5.255)) : null;

  return { pressure, relativeAltitude, barometricAltitude, available };
}

export function useLocationData() {
  const [status, setStatus] = useState<'unknown' | 'granted' | 'denied'>('unknown');
  const [coords, setCoords] = useState<Location.LocationObjectCoords | null>(null);

  useEffect(() => {
    let sub: Location.LocationSubscription | null = null;
    (async () => {
      const { status: perm } = await Location.requestForegroundPermissionsAsync();
      setStatus(perm === 'granted' ? 'granted' : 'denied');
      if (perm !== 'granted') return;
      sub = await Location.watchPositionAsync(
        { accuracy: Location.Accuracy.Balanced, timeInterval: 2000, distanceInterval: 1 },
        (loc) => setCoords(loc.coords)
      );
    })();
    return () => sub?.remove();
  }, []);

  return { status, coords };
}

export function useLightSensor() {
  const [lux, setLux] = useState<number | null>(null);
  const [available, setAvailable] = useState<boolean | null>(null);

  useEffect(() => {
    let sub: Subscription | null = null;
    LightSensor.isAvailableAsync().then((ok) => {
      setAvailable(ok);
      if (!ok) return;
      LightSensor.setUpdateInterval(500);
      sub = LightSensor.addListener(({ illuminance }) => setLux(illuminance));
    });
    return () => sub?.remove();
  }, []);

  return { lux, available };
}

export function useDeviceMotion() {
  const [data, setData] = useState<DeviceMotionMeasurement | null>(null);
  const [available, setAvailable] = useState<boolean | null>(null);

  useEffect(() => {
    let sub: Subscription | null = null;
    DeviceMotion.isAvailableAsync().then((ok) => {
      setAvailable(ok);
      if (!ok) return;
      DeviceMotion.setUpdateInterval(UPDATE_INTERVAL_MS);
      sub = DeviceMotion.addListener(setData);
    });
    return () => sub?.remove();
  }, []);

  return { data, available };
}

export function usePedometer() {
  const [steps, setSteps] = useState<number | null>(null);
  const [available, setAvailable] = useState<boolean | null>(null);

  useEffect(() => {
    let sub: Subscription | null = null;
    Pedometer.isAvailableAsync().then((ok) => {
      setAvailable(ok);
      if (!ok) return;
      sub = Pedometer.watchStepCount((result) => setSteps(result.steps));
      const start = new Date();
      start.setHours(0, 0, 0, 0);
      Pedometer.getStepCountAsync(start, new Date())
        .then((r) => setSteps(r.steps))
        .catch(() => {});
    });
    return () => sub?.remove();
  }, []);

  return { steps, available };
}

export function useBatteryInfo() {
  const [level, setLevel] = useState<number | null>(null);
  const [state, setState] = useState<Battery.BatteryState | null>(null);

  useEffect(() => {
    Battery.getBatteryLevelAsync().then(setLevel);
    Battery.getBatteryStateAsync().then(setState);
    const s1 = Battery.addBatteryLevelListener(({ batteryLevel }) => setLevel(batteryLevel));
    const s2 = Battery.addBatteryStateListener(({ batteryState }) => setState(batteryState));
    return () => {
      s1.remove();
      s2.remove();
    };
  }, []);

  return { level, state };
}
