import { FlatList, StyleSheet } from 'react-native';
import { useSelector } from 'react-redux';
import { getAllScenes } from '../store/scenesListSlice';
import { SceneData } from '@/shared/types/scene';
import ScenesListItem from './ScenesListItem';

interface ScenesListProps {
  viewMode: 'list' | 'tiles'
}

const ScenesList: React.FC<ScenesListProps> = ({ viewMode }: ScenesListProps) => {
  const scenesList: SceneData[] = useSelector(getAllScenes);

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
  }
});

export default ScenesList;
