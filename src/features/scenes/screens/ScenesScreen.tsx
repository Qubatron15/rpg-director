import React, { useEffect } from 'react';
import { ActivityIndicator } from 'react-native-paper';
import { useDispatch } from 'react-redux';
import ScenesBrowser from '../components/ScenesBrowser';
import { initScenesList } from '../store/scenesListSlice';
import { useGetAllScenesQuery } from '../store/scenesApi';
import { View, StyleSheet } from 'react-native';
import LoaderIndicator from '../components/LoaderIndicator';

const ScenesScreen = () => {
  const dispatch = useDispatch();
  const { data, error, isLoading } = useGetAllScenesQuery(''); // TODO - add error handling here

  useEffect(() => { 
    console.log(data?.data);
    dispatch(initScenesList(data?.data ?? []));
  }, [isLoading, data, error]);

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
