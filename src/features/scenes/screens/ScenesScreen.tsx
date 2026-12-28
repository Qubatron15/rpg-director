import React from 'react';
import { ActivityIndicator } from 'react-native-paper';
import ScenesBrowser from '../components/ScenesBrowser';
import { useLoadScenes } from '../hooks/useLoadScenes';
import { View, StyleSheet } from 'react-native';
import LoaderIndicator from '../components/LoaderIndicator';

const ScenesScreen = () => {
  const { isLoading } = useLoadScenes();

  return (
    <View style={styles.view}>
      { !isLoading && <LoaderIndicator /> }
      {isLoading ? <ActivityIndicator size="large" animating={true} style={styles.spinner}/> : <ScenesBrowser />}
    </View>
  );
};

const styles = StyleSheet.create({
  view: {
    flex: 1,
  },
  spinner: {
    flex: 1,
    verticalAlign: 'middle'
  }
});

export default ScenesScreen;
