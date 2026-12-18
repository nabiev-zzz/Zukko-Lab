import React, { useEffect } from 'react';
import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import { Image as ExpoImage } from 'expo-image';
import RiveCosmetic from './RiveCosmetic';
import { API_BASE_URL } from '../services/authService';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';

const SNOW_ORBIT_WEBP = 'data:image/webp;base64,UklGRkADAABXRUJQVlA4WAoAAAASAAAALwAALwAAQU5JTQYAAAAAAAAAAABBTk1GfAIAAAAAAAAAAC8AAC8AALQAAAJBTFBIrAAAAAFgI0lqHN7Od4mJVz5A0viII4KB20aKCrvHfNN9g61SBlOpVyOUmYoIaMlFnb6TmWpm9ifKZbm7/GK5lC3fltid5RpO7U3ZjGVi3bbCu9bNqXhHi97TkkFFXN5UxNyAeMyM6P3oTUogVGoEBqV4XM4UhNu+r5/Bd+Pf++98t6//T/G6wdclvO7hdZWv23gu4LlD5xqRm642N4lcLr8klORt8INDBWVe+uJAxwBWUDggsAEAAHAMAJ0BKjAAMAA+vUqfSqckIqG40kwA4BeJbACuT5zBCLD+tARtl+f/89H1AP8r1Eu8V/4rBIv6fRMXCW4w2B/3Jtc0mZagpBo6nHNK2mAVvLTA3lbO6+Sbsx+K+oymuy5qndyPYqhDdSljgAD+oq++YzujG8okQfwmsEAGyp/QXZOceiKVtUyXh26GU49LSAsVNsILlvFNOtBTGkiPCqPgQuJmBB7zXnzF/vb5GRKEqzn8lgcimrr6gUhU/EqS2dnL0YIcHcEWruYn9MVbP9k4vge8J+F2EdP/rxR6O5mdqUL0PmtoQ7ZZgti+PsfwalxPpA//fd9JvwbsT4ob5sGqErBVFr3uuGUiEpVqvMA/zppfU+G0DXItos/z0/ZT/iXldrs9E9FdA3izndnOZA0W6+skFdHrJY7b0XXLBmdIQo3RTCHXZ9zz/jEsmSh67rwgJuKRXL3P1keWiPTyYOdP70tOsF87WtqzzDw/7X+PLL+yFoM0pMEs/d5zTrHD9QNHpO/7GL3WPqvU37P4Sxr1DUZ8CCCXV00QLPP5HYltrmdwQLEfMp9OUkUJ5EgAAEFOTUaQAAAAFQAACgAABQAABwAAHAIAAkFMUEgbAAAAATDatk1u77vFxUHTXoiIOQgVgvNym0+oEFoAAFZQOCBUAAAAsAEAnQEqBgAIAALASCWwAnQA8nw8AAD+6KWH4f+XiZoQsa9FGKqRD6E0UPyQYgCbSpb7kNcc95P+OmBA3Uyszf/sm3iJ+O/nr1pw9zPw7lZwAAAA';
const FRAME_COLORS: Record<string, string> = {
  aurora: '#C4B5FD', royal: '#F6D77A', ocean: '#60C5FF', neon3d: '#D8B4FE',
  inferno3d: '#FDBA74', frost3d: '#BAE6FD', galaxy3d: '#C4B5FD',
};
interface Props { frame?: string | null; size: number; animated?: boolean; children: React.ReactNode; style?: StyleProp<ViewStyle>; animationAssetKey?: string | null; animationUrl?: string | null; assetFormat?: string; }

/** Always reserves a 1.2x frame slot so framed and unframed avatars stay aligned. */
export default function AvatarFrame({ frame, size, animated = false, children, style, animationAssetKey, animationUrl, assetFormat }: Props) {
  const frameSize = Math.round(size * 1.2);
  const riveSource = animationUrl || (animationAssetKey ? `${API_BASE_URL}/api/store/zc/assets?key=${encodeURIComponent(animationAssetKey)}` : null);\n  const color = frame ? (FRAME_COLORS[frame] ?? '#BDEBFF') : '#BDEBFF';
  const rotation = useSharedValue(0);
  useEffect(() => {
    if (!frame || !animated) { rotation.value = 0; return; }
    rotation.value = withRepeat(withTiming(360, { duration: 9000, easing: Easing.linear }), -1, false);
    return () => { rotation.value = 0; };
  }, [frame, animated, rotation]);
  const orbitStyle = useAnimatedStyle(() => ({ transform: [{ rotate: rotation.value + 'deg' }] }));
  return (
    <View style={[styles.root, { width: frameSize, height: frameSize }, style]}>
      {assetFormat === 'rive' && riveSource ? (\n        <RiveCosmetic source={riveSource} paused={!animated} style={{ width: frameSize, height: frameSize, position: 'absolute', zIndex: 1 }} />\n      ) : frame === 'snow_orbit' ? (
        <Animated.View pointerEvents="none" style={[styles.frameImage, { width: frameSize, height: frameSize }, orbitStyle]}>
          <ExpoImage source={{ uri: SNOW_ORBIT_WEBP }} style={{ width: '100%', height: '100%' }}
            contentFit="contain" autoplay={animated} cachePolicy="memory-disk" transition={0} />
        </Animated.View>
      ) : frame ? (
        <>
          <View pointerEvents="none" style={[styles.glow, { width: frameSize - 3, height: frameSize - 3, borderRadius: frameSize / 2, borderColor: color, shadowColor: color }]} />
          <View pointerEvents="none" style={[styles.ring, { width: frameSize - 5, height: frameSize - 5, borderRadius: frameSize / 2, borderColor: color }]} />
          <Animated.View pointerEvents="none" style={[styles.orbit, { width: frameSize, height: frameSize }, orbitStyle]}>
            <Text style={[styles.crystal, { color, top: 0 }]}>✦</Text>
            <Text style={[styles.crystal, { color, right: 0, top: '50%' }]}>✧</Text>
            <Text style={[styles.crystal, { color, bottom: 0 }]}>✦</Text>
            <Text style={[styles.crystal, { color, left: 0, top: '50%' }]}>✧</Text>
          </Animated.View>
        </>
      ) : null}
      <View style={[styles.content, { width: size, height: size }]}>{children}</View>
    </View>
  );
}
const styles = StyleSheet.create({
  root: { alignItems: 'center', justifyContent: 'center', overflow: 'visible', position: 'relative' },
  content: { alignItems: 'center', justifyContent: 'center', overflow: 'visible', zIndex: 2 },
  frameImage: { position: 'absolute', zIndex: 1 },
  glow: { position: 'absolute', borderWidth: 6, opacity: 0.24, shadowOpacity: 0.85, shadowRadius: 12, elevation: 6, zIndex: 1 },
  ring: { position: 'absolute', borderWidth: 2.5, backgroundColor: 'transparent', zIndex: 1 },
  orbit: { position: 'absolute', alignItems: 'center', justifyContent: 'center', zIndex: 1 },
  crystal: { position: 'absolute', fontSize: 13, fontWeight: '900', textShadowColor: '#FFFFFF', textShadowRadius: 5, includeFontPadding: false },
});
