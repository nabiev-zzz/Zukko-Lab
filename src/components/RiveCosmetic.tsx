import React from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { Fit, RiveView, useRiveFile } from '@rive-app/react-native';

type Props = {
  source: string;
  style?: StyleProp<ViewStyle>;
  paused?: boolean;
  fallback?: React.ReactNode;
};

/**
 * Native Rive surface for premium profile cosmetics.
 * The .riv file owns the artwork and state-machine motion; this component
 * deliberately does not fake missing animation with drawn placeholders.
 */
export default function RiveCosmetic({ source, style, paused = false, fallback = null }: Props) {
  const { riveFile } = useRiveFile({ url: source });

  if (!riveFile) {
    return <View pointerEvents="none" style={[styles.loading, style]}>{fallback}</View>;
  }

  return (
    <View pointerEvents="none" style={[styles.root, style]}>
      <RiveView
        file={riveFile}
        autoPlay={!paused}
        paused={paused}
        fit={Fit.Contain}
        onError={(error) => {
          if (__DEV__) console.warn('Rive cosmetic failed:', error.message);
        }}
        style={StyleSheet.absoluteFill}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { alignItems: 'center', justifyContent: 'center', overflow: 'visible' },
  loading: { backgroundColor: 'transparent' },
});
