import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { DataRow, Screen, ScreenTitle, SensorPanel } from '@/components/ui';
import {
  useAccelerometer,
  useBatteryInfo,
  useDeviceMotion,
  useGyroscope,
  useLightSensor,
  useLocationData,
  useMagnetometerRaw,
  usePedometer,
} from '@/hooks/useSensors';
import * as Battery from 'expo-battery';

const fmt = (n: number | null | undefined, digits = 2) => (n == null ? '···' : n.toFixed(digits));

const BATTERY_STATE_LABEL: Record<number, string> = {
  [Battery.BatteryState.UNKNOWN]: 'Desconocido',
  [Battery.BatteryState.UNPLUGGED]: 'Desconectado',
  [Battery.BatteryState.CHARGING]: 'Cargando',
  [Battery.BatteryState.FULL]: 'Completa',
};

export default function SensorsScreen() {
  const accel = useAccelerometer();
  const gyro = useGyroscope();
  const mag = useMagnetometerRaw();
  const motion = useDeviceMotion();
  const light = useLightSensor();
  const pedometer = usePedometer();
  const location = useLocationData();
  const battery = useBatteryInfo();

  return (
    <Screen>
      <ScreenTitle>SENSORES</ScreenTitle>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <SensorPanel title="Acelerómetro" available={accel.available}>
          <DataRow label="X" value={`${fmt(accel.data.x)} g`} />
          <DataRow label="Y" value={`${fmt(accel.data.y)} g`} />
          <DataRow label="Z" value={`${fmt(accel.data.z)} g`} />
        </SensorPanel>

        <SensorPanel title="Giroscopio" available={gyro.available}>
          <DataRow label="X" value={`${fmt(gyro.data.x)} rad/s`} />
          <DataRow label="Y" value={`${fmt(gyro.data.y)} rad/s`} />
          <DataRow label="Z" value={`${fmt(gyro.data.z)} rad/s`} />
        </SensorPanel>

        <SensorPanel title="Magnetómetro (crudo)" available={mag.available}>
          <DataRow label="X" value={`${fmt(mag.data.x)} µT`} />
          <DataRow label="Y" value={`${fmt(mag.data.y)} µT`} />
          <DataRow label="Z" value={`${fmt(mag.data.z)} µT`} />
        </SensorPanel>

        <SensorPanel title="Orientación del dispositivo" available={motion.available}>
          <DataRow label="Pitch (β)" value={motion.data?.rotation ? `${fmt((motion.data.rotation.beta * 180) / Math.PI, 1)}°` : '···'} />
          <DataRow label="Roll (γ)" value={motion.data?.rotation ? `${fmt((motion.data.rotation.gamma * 180) / Math.PI, 1)}°` : '···'} />
          <DataRow label="Yaw (α)" value={motion.data?.rotation ? `${fmt((motion.data.rotation.alpha * 180) / Math.PI, 1)}°` : '···'} />
        </SensorPanel>

        <SensorPanel title="Luz ambiental" available={light.available}>
          <DataRow label="Iluminancia" value={light.lux != null ? `${fmt(light.lux, 0)} lux` : '···'} />
        </SensorPanel>

        <SensorPanel title="Podómetro" available={pedometer.available}>
          <DataRow label="Pasos hoy" value={pedometer.steps != null ? `${pedometer.steps}` : '···'} />
        </SensorPanel>

        <SensorPanel title="GPS" available={location.status !== 'denied'}>
          {location.status === 'denied' ? (
            <DataRow label="Estado" value="Permiso denegado" />
          ) : (
            <>
              <DataRow label="Latitud" value={fmt(location.coords?.latitude, 5)} />
              <DataRow label="Longitud" value={fmt(location.coords?.longitude, 5)} />
              <DataRow label="Precisión" value={location.coords?.accuracy != null ? `${fmt(location.coords.accuracy, 0)} m` : '···'} />
              <DataRow label="Velocidad" value={location.coords?.speed != null ? `${fmt(Math.max(location.coords.speed, 0) * 3.6, 1)} km/h` : '···'} />
              <DataRow label="Rumbo" value={location.coords?.heading != null ? `${fmt(location.coords.heading, 0)}°` : '···'} />
            </>
          )}
        </SensorPanel>

        <SensorPanel title="Batería">
          <DataRow label="Nivel" value={battery.level != null ? `${Math.round(battery.level * 100)}%` : '···'} />
          <DataRow label="Estado" value={battery.state != null ? BATTERY_STATE_LABEL[battery.state] : '···'} />
        </SensorPanel>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingBottom: 24 },
});
