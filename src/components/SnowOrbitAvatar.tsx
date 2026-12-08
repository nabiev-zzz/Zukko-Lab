import React, { useEffect } from 'react';
import { StyleSheet, View, type ViewStyle } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';

interface Props {
  active?: boolean;
  size?: number;
  children: React.ReactNode;
  style?: ViewStyle;
}

/** Fine orbit frame: the avatar remains fully visible inside the rotating perimeter. */
export default function SnowOrbitAvatar({ active = false, size = 112, children, style }: Props) {
  const rotation = useSharedValue(0);
  const glow = useSharedValue(0);
  useEffect(() => {
    if (!active) { rotation.value = 0; glow.value = 0; return; }
    rotation.value = withRepeat(withTiming(360, { duration: 9000, easing: Easing.linear }), -1, false);
    glow.value = withRepeat(withTiming(1, { duration: 1900, easing: Easing.inOut(Easing.ease) }), -1, true);
    return () => { rotation.value = 0; glow.value = 0; };
  }, [active, rotation, glow]);
  const orbitStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: rotation.value + 'deg' }],
    opacity: 0.72 + glow.value * 0.28,
  }));
  const haloStyle = useAnimatedStyle(() => ({ opacity: 0.22 + glow.value * 0.2 }));
  if (!active) return <View style={style}>{children}</View>;
  const ringSize = size + 12;
  return (
    <View style={[styles.root, { width: ringSize, height: ringSize }, style]}>
      <Animated.View pointerEvents="none" style={[styles.halo, { width: size + 3, height: size + 3, borderRadius: (size + 3) / 2 }, haloStyle]} />
      <Animated.View pointerEvents="none" style={[styles.orbit, { width: ringSize, height: ringSize, borderRadius: ringSize / 2 }, orbitStyle]}>
        <View style={styles.satellite} />
        <View style={styles.spark} />
      </Animated.View>
      <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { alignItems: 'center', justifyContent: 'center', overflow: 'visible' },
  halo: { position: 'absolute', borderWidth: 1, borderColor: 'rgba(125,211,252,0.72)', shadowColor: '#7DD3FC', shadowOpacity: 0.75, shadowRadius: 9, elevation: 4 },
  orbit: { position: 'absolute', borderWidth: 1.5, borderColor: 'rgba(251,191,36,0.78)', borderStyle: 'dashed' },
  satellite: { position: 'absolute', top: -3, left: '50%', marginLeft: -3, width: 6, height: 6, borderRadius: 3, backgroundColor: '#FDE68A', borderWidth: 1, borderColor: '#FFF7D6', shadowColor: '#FBBF24', shadowOpacity: 1, shadowRadius: 5, elevation: 5 },
  spark: { position: 'absolute', right: 7, bottom: 12, width: 3, height: 3, borderRadius: 2, backgroundColor: '#BAE6FD' },
});
