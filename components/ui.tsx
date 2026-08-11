import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '@/constants/theme';

export function Screen({ children, style }: { children: React.ReactNode; style?: ViewStyle }) {
  return (
    <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
      <View style={[styles.screenInner, style]}>{children}</View>
    </SafeAreaView>
  );
}

export function ScreenTitle({ children }: { children: React.ReactNode }) {
  return <Text style={styles.screenTitle}>{children}</Text>;
}

export function SectionLabel({ children }: { children: React.ReactNode }) {
  return <Text style={styles.sectionLabel}>{children}</Text>;
}

export function StatCard({
  label,
  value,
  unit,
  hint,
}: {
  label: string;
  value: string;
  unit?: string;
  hint?: string;
}) {
  return (
    <View style={styles.statCard}>
      <Text style={styles.statLabel}>{label}</Text>
      <View style={styles.statValueRow}>
        <Text style={styles.statValue}>{value}</Text>
        {unit ? <Text style={styles.statUnit}>{unit}</Text> : null}
      </View>
      {hint ? <Text style={styles.statHint}>{hint}</Text> : null}
    </View>
  );
}

export function SensorPanel({
  title,
  available,
  children,
}: {
  title: string;
  available?: boolean | null;
  children: React.ReactNode;
}) {
  return (
    <View style={styles.panel}>
      <View style={styles.panelHeader}>
        <Text style={styles.panelTitle}>{title}</Text>
        {available === false ? <Text style={styles.panelBadgeOff}>N/D</Text> : null}
      </View>
      {children}
    </View>
  );
}

export function DataRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.dataRow}>
      <Text style={styles.dataLabel}>{label}</Text>
      <Text style={styles.dataValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.bg },
  screenInner: { flex: 1, paddingHorizontal: 16, paddingTop: 8 },
  screenTitle: {
    color: COLORS.green,
    fontFamily: 'SpaceMono',
    fontSize: 20,
    fontWeight: 'bold',
    letterSpacing: 2,
    marginBottom: 12,
  },
  sectionLabel: {
    color: COLORS.textDim,
    fontFamily: 'SpaceMono',
    fontSize: 12,
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginTop: 4,
    marginBottom: 8,
  },
  statCard: {
    backgroundColor: COLORS.panel,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 14,
    flex: 1,
  },
  statLabel: {
    color: COLORS.textDim,
    fontFamily: 'SpaceMono',
    fontSize: 11,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  statValueRow: { flexDirection: 'row', alignItems: 'baseline', marginTop: 4 },
  statValue: { color: COLORS.green, fontFamily: 'SpaceMono', fontSize: 24, fontWeight: 'bold' },
  statUnit: { color: COLORS.textDim, fontFamily: 'SpaceMono', fontSize: 13, marginLeft: 4 },
  statHint: { color: COLORS.textDim, fontFamily: 'SpaceMono', fontSize: 10, marginTop: 2 },
  panel: {
    backgroundColor: COLORS.panel,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
  panelHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
    borderBottomColor: COLORS.greenFaint,
    borderBottomWidth: 1,
    paddingBottom: 6,
  },
  panelTitle: {
    color: COLORS.green,
    fontFamily: 'SpaceMono',
    fontSize: 13,
    fontWeight: 'bold',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  panelBadgeOff: {
    color: COLORS.danger,
    fontFamily: 'SpaceMono',
    fontSize: 10,
    borderColor: COLORS.danger,
    borderWidth: 1,
    borderRadius: 4,
    paddingHorizontal: 4,
  },
  dataRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 2 },
  dataLabel: { color: COLORS.textDim, fontFamily: 'SpaceMono', fontSize: 13 },
  dataValue: { color: COLORS.text, fontFamily: 'SpaceMono', fontSize: 13 },
});
