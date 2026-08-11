import React from 'react';
import { ScrollView, Text, View, StyleSheet } from 'react-native';
import Compass from '@/components/Compass';
import { Screen, ScreenTitle, StatCard } from '@/components/ui';
import { COLORS } from '@/constants/theme';
import { useBarometer, useHeading, useLocationData } from '@/hooks/useSensors';

export default function CompassScreen() {
  const { heading, available: headingAvailable } = useHeading();
  const { pressure, barometricAltitude, available: baroAvailable } = useBarometer();
  const { coords, status: locationStatus } = useLocationData();

  const gpsAltitude = coords?.altitude ?? null;

  return (
    <Screen>
      <ScreenTitle>BRÚJULA</ScreenTitle>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.compassWrap}>
          <Compass heading={heading} />
          {headingAvailable === false && (
            <Text style={styles.warn}>Magnetómetro no disponible en este dispositivo</Text>
          )}
          {headingAvailable !== false && (
            <Text style={styles.hint}>Mantén el móvil en horizontal para mayor precisión</Text>
          )}
        </View>

        <View style={styles.row}>
          <StatCard
            label="Temperatura ambiental"
            value="N/D"
            hint="Este móvil no expone un sensor de temperatura ambiental"
          />
        </View>

        <View style={styles.row}>
          <StatCard
            label="Altitud (barométrica)"
            value={barometricAltitude != null ? barometricAltitude.toFixed(0) : baroAvailable === false ? 'N/D' : '···'}
            unit="m"
            hint={
              baroAvailable === false
                ? 'Barómetro no disponible'
                : 'Estimada a presión estándar (1013.25 hPa)'
            }
          />
          <View style={{ width: 12 }} />
          <StatCard
            label="Altitud (GPS)"
            value={gpsAltitude != null ? gpsAltitude.toFixed(0) : locationStatus === 'denied' ? 'N/D' : '···'}
            unit="m"
            hint={locationStatus === 'denied' ? 'Permiso de ubicación denegado' : 'Sobre el nivel del mar'}
          />
        </View>

        {pressure != null && (
          <View style={styles.row}>
            <StatCard label="Presión atmosférica" value={pressure.toFixed(1)} unit="hPa" />
          </View>
        )}

        <View style={styles.row}>
          <StatCard
            label="Latitud"
            value={coords?.latitude != null ? coords.latitude.toFixed(5) : locationStatus === 'denied' ? 'N/D' : '···'}
            unit="°"
            hint={locationStatus === 'denied' ? 'Permiso de ubicación denegado' : undefined}
          />
          <View style={{ width: 12 }} />
          <StatCard
            label="Longitud"
            value={coords?.longitude != null ? coords.longitude.toFixed(5) : locationStatus === 'denied' ? 'N/D' : '···'}
            unit="°"
          />
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingBottom: 24 },
  compassWrap: { alignItems: 'center', marginVertical: 16 },
  hint: { color: COLORS.textDim, fontFamily: 'SpaceMono', fontSize: 11, marginTop: 14 },
  warn: { color: COLORS.danger, fontFamily: 'SpaceMono', fontSize: 11, marginTop: 14 },
  row: { flexDirection: 'row', marginBottom: 12 },
});
