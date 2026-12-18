import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { API_BASE_URL } from '../services/authService';
import RiveCosmetic from './RiveCosmetic';

interface Props {
  value: string;
  active?: boolean;
  assetKey?: string | null;
  animationAssetKey?: string | null;
  animationUrl?: string | null;
  assetFormat?: string;
}

/**
 * Premium wings must come from authored artwork: a Rive state machine or a
 * supplied transparent preview image. Never substitute emoji or flat feather
 * shapes when the real asset is missing.
 */
export default function ProfileWings({
  active = true,
  assetKey,
  animationAssetKey,
  animationUrl,
  assetFormat,
}: Props) {
  const riveSource = animationUrl || (animationAssetKey
    ? `${API_BASE_URL}/api/store/zc/assets?key=${encodeURIComponent(animationAssetKey)}`
    : null);

  if (assetFormat === 'rive' && riveSource) {
    return (
      <View pointerEvents="none" style={styles.root}>
        <RiveCosmetic source={riveSource} paused={!active} style={styles.stage} />
      </View>
    );
  }

  if (!assetKey) return null;

  return (
    <View pointerEvents="none" style={styles.root}>
      <Image
        source={{ uri: `${API_BASE_URL}/api/store/zc/assets?key=${encodeURIComponent(assetKey)}` }}
        resizeMode="contain"
        style={styles.stage}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    position: 'absolute',
    width: 186,
    height: 112,
    left: -29,
    top: 8,
    zIndex: 0,
    overflow: 'visible',
  },
  stage: {
    width: '100%',
    height: '100%',
  },
});
