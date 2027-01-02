import { ScrollView, StyleSheet, View } from 'react-native';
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

  return (
    <ScrollView style={styles.scrollView}>
      {hasNoScenes && (
        <View style={styles.emptyContainer}>
          <Text variant="titleMedium" style={styles.emptyText}>No scenes yet</Text>
          <Text variant="bodyMedium" style={styles.emptyText}>Press the plus button to add the first one.</Text>
        </View>
      )}
      <View style={styles.scenesListContainer}>
        {
          scenesList
            .map(scene => (
              <ScenesListItem sceneData={scene} viewMode={viewMode} key={scene.id} />
            ))
        }
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    maxWidth: '100%'
  },
  scenesListContainer: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    paddingLeft: 20,
    paddingRight: 20,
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
