import { useNavigation } from 'expo-router';
import React, { useCallback } from 'react';
import { View, StyleSheet } from 'react-native';
import { FAB, IconButton, SegmentedButtons, Text } from 'react-native-paper';
import ScenesList from './ScenesList';
import ScenesMap from './ScenesMap';
import BottomPlayer from '@/features/audio/components/BottomPlayer';
import { useRefreshScenes } from '../hooks/useRefreshScenes';

const ScenesBrowser: React.FC = () => {
    const navigation = useNavigation();
    const { refreshScenesList, isLoading } = useRefreshScenes();

    const [selectedView, setSelectedView] = React.useState('list');

    const handleAddScene = useCallback(() => navigation.navigate('scene-form', {}), [])

    return (
        <View style={styles.view}>
            <View style={styles.selectViewContainer}>
                <IconButton
                    icon="refresh"
                    mode='outlined'
                    size={25}
                    onPress={() => refreshScenesList('')}
                />
                <View style={styles.selectViewContainer}>
                    <Text variant="labelLarge">Select view {isLoading}:</Text>
                    <SegmentedButtons
                        style={styles.segmentedButtons}
                        value={selectedView}
                        onValueChange={setSelectedView}
                        density='regular'
                        buttons={[
                            {
                                style: styles.segmentedButtonSingle,
                                value: 'list',
                                icon: 'view-list',
                            },
                            {
                                style: styles.segmentedButtonSingle,
                                value: 'tiles',
                                icon: 'view-grid',
                            },
                            {
                                style: styles.segmentedButtonSingle,
                                value: 'map',
                                icon: 'map',
                            }
                        ]}
                    />
                </View>
            </View>
            {selectedView === 'map' ? <ScenesMap /> : <ScenesList viewMode={selectedView as any} />}
            <FAB
                style={styles.addButton}
                icon="plus"
                onPress={handleAddScene}
            />
            <BottomPlayer />
        </View>
    );
}

const styles = StyleSheet.create({
    view: {
        height: '100%',
    },
    selectViewContainer: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 10
    },
    segmentedButtons: {
        marginLeft: 4,
        width: 160
    },
    segmentedButtonSingle: {
        minWidth: 'auto'
    },
    addButton: {
        position: 'absolute',
        bottom: 100,
        right: 20,
    },
});

export default ScenesBrowser;
