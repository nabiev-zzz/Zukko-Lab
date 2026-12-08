import React, { useEffect } from 'react';
import { StyleSheet, Text, View, type ViewStyle } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';

interface Props {
  active?: boolean;
  size?: number;
  children: React.ReactNode;
  style?: ViewStyle;
}

/** A delicate animated snowfall orbit that decorates the avatar frame without covering the photo. */
export default function SnowOrbitAvatar({ active = false, size = 112, children, style }: Props) {
  const rotation = useSharedValue(0);
  const glow = useSharedValue(0);

  useEffect(() => {
    if (!active) {
      rotation.value = 0;
      glow.value = 0;
      return;
    }
    rotation.value = withRepeat(withTiming(360, { duration: 7600, easing: Easing.linear }), -1, false);
    glow.value = withRepeat(withTiming(1, { duration: 1800, easing: Easing.inOut(Easing.ease) }), -1, true);
    return () => {
      rotation.value = 0;
      glow.value = 0;
    };
  }, [active, rotation, glow]);

  const orbitStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: rotation.value + 'deg' }],
    opacity: 0.78 + glow.value * 0.22,
  }));
  const sparkleStyle = useAnimatedStyle(() => ({
    opacity: 0.55 + glow.value * 0.45,
    transform: [{ scale: 0.88 + glow.value * 0.18 }],
  }));

  if (!active) return <View style={style}>{children}</View>;

  const orbitSize = size + 16;
  return (
    <View style={[styles.root, { width: orbitSize, height: orbitSize }, style]}>
      <Animated.View pointerEvents="none" style={[styles.orbit, { width: orbitSize, height: orbitSize }, orbitStyle]}>
        <Text style={[styles.flake, styles.topFlake]}>❄</Text>
        <Text style={[styles.flake, styles.rightFlake]}>❄</Text>
        <Text style={[styles.flake, styles.bottomFlake]}>✧</Text>
        <Text style={[styles.flake, styles.leftFlake]}>❄</Text>
      </Animated.View>
      <Animated.View pointerEvents="none" style={[styles.glint, sparkleStyle]}>
        <Text style={styles.glintText}>✦</Text>
      </Animated.View>
      <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
        {children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { alignItems: 'center', justifyContent: 'center', overflow: 'visible' },
  orbit: { position: 'absolute', alignItems: 'center', justifyContent: 'center' },
  flake: {
    position: 'absolute',
    color: '#BDEBFF',
    fontSize: 15,
    fontWeight: '900',
    textShadowColor: '#55BDEB',
    textShadowRadius: 8,
    includeFontPadding: false,
  },
  topFlake: { top: -5, left: '50%', marginLeft: -7 },
  rightFlake: { right: -5, top: '50%', marginTop: -8, fontSize: 13 },
  bottomFlake: { bottom: -4, left: '50%', marginLeft: -6, fontSize: 18, color: '#FFF1B8', textShadowColor: '#E8C76D' },
  leftFlake: { left: -5, top: '50%', marginTop: -8, fontSize: 12 },
  glint: { position: 'absolute', top: 5, right: 7 },
  glintText: { color: '#FFF1B8', fontSize: 11, textShadowColor: '#F4D477', textShadowRadius: 8 },
});
