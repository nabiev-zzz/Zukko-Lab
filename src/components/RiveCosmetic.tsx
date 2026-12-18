import React from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { Fit, RiveView, useRiveFile } from '@rive-app/react-native';
import { API_BASE_URL } from '../services/authService';

type Props = {
  assetKey?: string | null;
  url?: string | null;
  width: number;
  height: number;
  paused?: boolean;
  style?: StyleProp<ViewStyle>;
};

/** Plays a designer-authored .riv asset with the native Rive renderer. */
export default function RiveCosmetic({ assetKey, url, width, height, paused = false, style }: Props) {
  const source = url || (assetKey
    ? `${API_BASE_URL}/api/store/zc/assets?key=${encodeURIComponent(assetKey)}`
    : '');
  const { riveFile } = useRiveFile({ url: source });
  if (!source || !riveFile) return null;
  return (
    <View pointerEvents="none" style={[styles.stage, { width, height }, style]}>
      <RiveView
        file={riveFile}
        autoPlay
        paused={paused}
        fit={Fit.Contain}
        style={StyleSheet.absoluteFill}
        onError={(error) => console.warn('Cosmetic Rive asset failed:', error.message)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  stage: { alignItems: 'center', justifyContent: 'center', overflow: 'visible' },
});
