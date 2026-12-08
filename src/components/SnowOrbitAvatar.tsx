import React, { useEffect } from 'react';
import { StyleSheet, Text, View, type ViewStyle } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';

interface Props {
  active?: boolean;
  size?: number;
  children: React.ReactNode;
  style?: ViewStyle;
}

/** A continuous frosted avatar frame with rotating ice crystals and soft snow-glow. */
export default function SnowOrbitAvatar({ active = false, size = 112, children, style }: Props) {
  const rotation = useSharedValue(0);
  const shimmer = useSharedValue(0);

  useEffect(() => {
    if (!active) {
      rotation.value = 0;
      shimmer.value = 0;
      return;
    }
    rotation.value = withRepeat(withTiming(360, { duration: 9800, easing: Easing.linear }), -1, false);
    shimmer.value = withRepeat(withTiming(1, { duration: 2100, easing: Easing.inOut(Easing.ease) }), -1, true);
    return () => { rotation.value = 0; shimmer.value = 0; };
  }, [active, rotation, shimmer]);

  const orbitStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: rotation.value + 'deg' }],
    opacity: 0.82 + shimmer.value * 0.18,
  }));
  const glowStyle = useAnimatedStyle(() => ({
    opacity: 0.35 + shimmer.value * 0.4,
    transform: [{ scale: 0.98 + shimmer.value * 0.035 }],
  }));

  if (!active) return <View style={style}>{children}</View>;

  const frameSize = size + 24;
  return (
    <View style={[styles.root, { width: frameSize, height: frameSize }, style]}>
      <Animated.View pointerEvents="none" style={[styles.glow, { width: frameSize - 2, height: frameSize - 2, borderRadius: frameSize / 2 }, glowStyle]} />
      <View pointerEvents="none" style={[styles.solidFrame, { width: frameSize - 5, height: frameSize - 5, borderRadius: frameSize / 2 }]} />
      <Animated.View pointerEvents="none" style={[styles.crystalOrbit, { width: frameSize, height: frameSize }, orbitStyle]}>
        <Text style={[styles.crystal, styles.north]}>❄</Text>
        <Text style={[styles.crystal, styles.east]}>❄</Text>
        <Text style={[styles.crystal, styles.south]}>❄</Text>
        <Text style={[styles.crystal, styles.west]}>❄</Text>
        <Text style={[styles.smallCrystal, styles.northEast]}>✧</Text>
        <Text style={[styles.smallCrystal, styles.southEast]}>✧</Text>
        <Text style={[styles.smallCrystal, styles.southWest]}>✧</Text>
        <Text style={[styles.smallCrystal, styles.northWest]}>✧</Text>
      </Animated.View>
      <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
        {children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { alignItems: 'center', justifyContent: 'center', overflow: 'visible' },
  glow: { position: 'absolute', borderWidth: 7, borderColor: 'rgba(119,210,255,0.16)' },
  solidFrame: {
    position: 'absolute',
    borderWidth: 2,
    borderColor: '#BDEBFF',
    backgroundColor: 'rgba(107,196,239,0.035)',
    shadowColor: '#69CFFF',
    shadowOpacity: 0.9,
    shadowRadius: 10,
    elevation: 7,
  },
  crystalOrbit: { position: 'absolute', alignItems: 'center', justifyContent: 'center' },
  crystal: {
    position: 'absolute',
    color: '#D9F5FF',
    fontSize: 17,
    fontWeight: '900',
    textShadowColor: '#55BDEB',
    textShadowRadius: 9,
    includeFontPadding: false,
  },
  smallCrystal: {
    position: 'absolute',
    color: '#FFF0B8',
    fontSize: 15,
    fontWeight: '900',
    textShadowColor: '#E8C76D',
    textShadowRadius: 8,
    includeFontPadding: false,
  },
  north: { top: -1, left: '50%', marginLeft: -8 },
  east: { right: -1, top: '50%', marginTop: -9 },
  south: { bottom: -1, left: '50%', marginLeft: -8 },
  west: { left: -1, top: '50%', marginTop: -9 },
  northEast: { top: 13, right: 13 },
  southEast: { bottom: 13, right: 13 },
  southWest: { bottom: 13, left: 13 },
  northWest: { top: 13, left: 13 },
});
