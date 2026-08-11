import React, { useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Circle, G, Line, Text as SvgText, Polygon } from 'react-native-svg';
import { COLORS } from '@/constants/theme';
import { headingToCardinal } from '@/hooks/useSensors';

const SIZE = 280;
const CENTER = SIZE / 2;
const RADIUS = SIZE / 2 - 20;

const CARDINALS: { deg: number; label: string }[] = [
  { deg: 0, label: 'N' },
  { deg: 45, label: 'NE' },
  { deg: 90, label: 'E' },
  { deg: 135, label: 'SE' },
  { deg: 180, label: 'S' },
  { deg: 225, label: 'SO' },
  { deg: 270, label: 'O' },
  { deg: 315, label: 'NO' },
];

function polar(deg: number, r: number) {
  const rad = ((deg - 90) * Math.PI) / 180;
  return { x: CENTER + r * Math.cos(rad), y: CENTER + r * Math.sin(rad) };
}

export default function Compass({ heading }: { heading: number }) {
  const ticks = useMemo(() => {
    const arr: React.ReactNode[] = [];
    for (let deg = 0; deg < 360; deg += 10) {
      const major = deg % 90 === 0;
      const minor = deg % 30 === 0;
      const outer = polar(deg, RADIUS);
      const inner = polar(deg, RADIUS - (major ? 18 : minor ? 12 : 7));
      arr.push(
        <Line
          key={deg}
          x1={outer.x}
          y1={outer.y}
          x2={inner.x}
          y2={inner.y}
          stroke={major ? COLORS.green : COLORS.greenDim}
          strokeWidth={major ? 2 : 1}
        />
      );
    }
    return arr;
  }, []);

  const roundedHeading = Math.round(heading);

  return (
    <View style={styles.wrap}>
      <Svg width={SIZE} height={SIZE}>
        <Circle
          cx={CENTER}
          cy={CENTER}
          r={RADIUS}
          stroke={COLORS.borderBright}
          strokeWidth={2}
          fill={COLORS.panel}
        />
        <G rotation={-roundedHeading} originX={CENTER} originY={CENTER}>
          {ticks}
          {CARDINALS.map(({ deg, label }) => {
            const pos = polar(deg, RADIUS - 34);
            return (
              <SvgText
                key={label}
                x={pos.x}
                y={pos.y + 5}
                fill={label === 'N' ? COLORS.green : COLORS.text}
                fontSize={label === 'N' ? 18 : 13}
                fontWeight={label === 'N' ? 'bold' : 'normal'}
                textAnchor="middle">
                {label}
              </SvgText>
            );
          })}
        </G>
        {/* fixed needle pointing to the top, representing where the phone is facing */}
        <Polygon
          points={`${CENTER},${CENTER - RADIUS + 6} ${CENTER - 7},${CENTER - RADIUS + 24} ${CENTER + 7},${CENTER - RADIUS + 24}`}
          fill={COLORS.green}
        />
        <Circle cx={CENTER} cy={CENTER} r={4} fill={COLORS.green} />
      </Svg>
      <View style={styles.readout}>
        <Text style={styles.degrees}>{roundedHeading.toString().padStart(3, '0')}°</Text>
        <Text style={styles.cardinal}>{headingToCardinal(roundedHeading)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'center', justifyContent: 'center' },
  readout: { position: 'absolute', alignItems: 'center' },
  degrees: {
    color: COLORS.green,
    fontSize: 34,
    fontFamily: 'SpaceMono',
    fontWeight: 'bold',
  },
  cardinal: {
    color: COLORS.textDim,
    fontSize: 16,
    fontFamily: 'SpaceMono',
    marginTop: 2,
  },
});
