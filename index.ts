import React, { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import * as SplashScreen from 'expo-splash-screen';
import { registerRootComponent } from 'expo';

type AppComponent = React.ComponentType;

function Root() {
  const [App, setApp] = useState<AppComponent | null>(null);
  const [UpdateGate, setUpdateGate] = useState<AppComponent | null>(null);
  const [startupError, setStartupError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    void SplashScreen.hideAsync()
      .catch(() => undefined)
      .then(() => {
        if (!active) return;
        try {
          const appModule = require('./App') as { default: AppComponent };
          const updateModule = require('./src/components/UpdateGate') as { default: AppComponent };
          setApp(() => appModule.default);
          setUpdateGate(() => updateModule.default);
        } catch (error) {
          const message = error instanceof Error ? error.message : String(error);
          setStartupError(message);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  if (startupError) {
    return React.createElement(
      View,
      { style: styles.screen },
      React.createElement(Text, { style: styles.title }, 'ZukkoLab ishga tushmadi'),
      React.createElement(Text, { style: styles.message }, startupError),
    );
  }

  if (!App) {
    return React.createElement(
      View,
      { style: styles.screen },
      React.createElement(ActivityIndicator, { size: 'large', color: '#FFC233' }),
      React.createElement(Text, { style: styles.message }, 'ZukkoLab yuklanmoqda...'),
    );
  }

  return React.createElement(
    React.Fragment,
    null,
    React.createElement(App),
    UpdateGate ? React.createElement(UpdateGate) : null,
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#07080D',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 12,
  },
  message: {
    color: '#C4CAD8',
    fontSize: 13,
    textAlign: 'center',
    marginTop: 14,
  },
});

registerRootComponent(Root);
