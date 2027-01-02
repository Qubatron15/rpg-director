import { FlatList, StyleSheet, View } from 'react-native';
import { Text } from 'react-native-paper';
import { useSelector } from 'react-redux';
import { getAllScenes } from '../store/scenesListSlice';
import { SceneData } from '@/shared/types/scene';
import { colors } from '@/shared/theme/colors';
import { useHasNoScenes } from '../hooks/useHasNoScenes';
import ScenesListItem from './ScenesListItem';

interface ScenesListProps {
  viewMode: 'list' | 'tiles'
}

const ScenesList: React.FC<ScenesListProps> = ({ viewMode }: ScenesListProps) => {
  const scenesList: SceneData[] = useSelector(getAllScenes);
  const hasNoScenes = useHasNoScenes();

  const numColumns = viewMode === 'tiles' ? 2 : 1;

  return (
    <FlatList
      // FlatList cannot change numColumns on the fly, so a new column count needs a new list.
      key={numColumns}
      data={scenesList}
      keyExtractor={scene => scene.id}
      renderItem={({ item }) => <ScenesListItem sceneData={item} viewMode={viewMode} />}
      numColumns={numColumns}
      // Scenes carry full images, so keep few mounted: the initial rows (not scenes) are never
      // unmounted, and the default windowSize would keep 10 screens on each side.
      initialNumToRender={numColumns > 1 ? 4 : 10}
      windowSize={5}
      columnWrapperStyle={numColumns > 1 ? styles.row : undefined}
      ListEmptyComponent={hasNoScenes ? (
        <View style={styles.emptyContainer}>
          <Text variant="titleMedium" style={styles.emptyText}>No scenes yet</Text>
          <Text variant="bodyMedium" style={styles.emptyText}>Press the plus button to add the first one.</Text>
        </View>
      ) : undefined}
      style={styles.list}
      contentContainerStyle={styles.listContent}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    maxWidth: '100%'
  },
  listContent: {
    paddingLeft: 20,
    paddingRight: 20,
  },
  row: {
    justifyContent: 'space-between',
  },
  emptyContainer: {
    padding: 20,
  },
  emptyText: {
    color: colors.onScreenBackground,
    textAlign: 'center',
  }
});

export default ScenesList;
