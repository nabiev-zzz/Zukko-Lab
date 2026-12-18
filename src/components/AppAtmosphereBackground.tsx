import React from 'react';
import { StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

/**
 * Calm navy/indigo atmosphere for the app's non-profile screens.
 * Kept behind the UI so translucent cards and the floating dock remain legible.
 */
const DOTS = Array.from({ length: 84 }, (_, index) => index);

function GlowSpot({ style }: { style: object }) {
  return (
    <View pointerEvents="none" style={[styles.glowSpot, style]}>
      <View style={[styles.glowCore, styles.glowCoreOuter]} />
      <View style={[styles.glowCore, styles.glowCoreMiddle]} />
      <View style={[styles.glowCore, styles.glowCoreInner]} />
    </View>
  );
}

export default function AppAtmosphereBackground() {
  return (
    <View pointerEvents="none" style={styles.layer}>
      <LinearGradient
        colors={['#0F1A33', '#111A36', '#0D142B', '#0A0E1F']}
        locations={[0, 0.28, 0.62, 1]}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      <LinearGradient
        colors={['rgba(69,91,174,0.13)', 'rgba(47,107,255,0.035)', 'transparent']}
        locations={[0, 0.42, 1]}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      <GlowSpot style={styles.glowTop} />
      <GlowSpot style={styles.glowMiddleLeft} />
      <GlowSpot style={styles.glowMiddleRight} />
      <GlowSpot style={styles.glowBottomLeft} />
      <GlowSpot style={styles.glowBottomRight} />
      <View style={styles.dotGrid}>
        {DOTS.map((dot) => <View key={dot} style={styles.dot} />)}
      </View>
      <View style={styles.vignette} />
    </View>
  );
}

const styles = StyleSheet.create({
  layer: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    overflow: 'hidden',
    backgroundColor: '#0A0E1F',
  },
  glowSpot: {
    position: 'absolute',
    width: 190,
    height: 190,
    borderRadius: 95,
    alignItems: 'center',
    justifyContent: 'center',
  },
  glowCore: {
    position: 'absolute',
    borderRadius: 999,
    backgroundColor: '#2F6BFF',
  },
  glowCoreOuter: { width: 190, height: 190, opacity: 0.025 },
  glowCoreMiddle: { width: 132, height: 132, opacity: 0.035 },
  glowCoreInner: { width: 76, height: 76, opacity: 0.045 },
  glowTop: { top: -112, left: '28%' },
  glowMiddleLeft: { top: '34%', left: -118 },
  glowMiddleRight: { top: '48%', right: -124 },
  glowBottomLeft: { bottom: -112, left: -62 },
  glowBottomRight: { bottom: -94, right: -66 },
  dotGrid: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignContent: 'space-around',
    justifyContent: 'space-around',
    paddingHorizontal: 8,
    paddingVertical: 14,
    opacity: 0.22,
  },
  dot: {
    width: 1.5,
    height: 1.5,
    borderRadius: 1,
    backgroundColor: '#8CAEFF',
    margin: 7,
    opacity: 0.16,
  },
  vignette: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(3,7,19,0.08)',
  },
});
