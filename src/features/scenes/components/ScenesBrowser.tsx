import { useNavigation } from 'expo-router';
import React, { useCallback, useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import { FAB, SegmentedButtons, Text, useTheme } from 'react-native-paper';
import { useSelector } from 'react-redux';
import HeaderIconButton from './HeaderIconButton';
import ScenesList from './ScenesList';
import ScenesMap from './ScenesMap';
import BottomPlayer from '@/features/audio/components/BottomPlayer';
import { useRefreshScenes } from '../hooks/useRefreshScenes';
import { getAllScenes } from '../store/scenesListSlice';

const ScenesBrowser: React.FC = () => {
    const navigation = useNavigation();
    const { colors } = useTheme();
    const { refreshScenesList } = useRefreshScenes();
    const scenesCount = useSelector(getAllScenes).length;

    const [selectedView, setSelectedView] = React.useState('list');

    const handleAddScene = useCallback(() => navigation.navigate('scene-form', {}), [])

    useEffect(() => {
        navigation.setOptions({
            headerRight: () => (
                <HeaderIconButton
                    icon="refresh"
                    accessibilityLabel="Refresh scenes"
                    onPress={() => refreshScenesList('')}
                />
            ),
        });
    }, [navigation, refreshScenesList]);

    return (
        <View style={styles.view}>
            <View style={styles.topBar}>
                {selectedView !== 'map' && (
                    <Text variant="bodyMedium" style={[styles.scenesCount, { color: colors.onSurfaceVariant }]}>
                        {scenesCount} {scenesCount === 1 ? 'scene' : 'scenes'}
                    </Text>
                )}
                <SegmentedButtons
                    style={styles.segmentedButtons}
                    value={selectedView}
                    onValueChange={setSelectedView}
                    density='regular'
                    buttons={[
                        {
                            style: styles.segmentedButtonSingle,
                            labelStyle: styles.segmentedButtonLabel,
                            value: 'list',
                            icon: 'view-list',
                            accessibilityLabel: 'List view',
                        },
                        {
                            style: styles.segmentedButtonSingle,
                            labelStyle: styles.segmentedButtonLabel,
                            value: 'tiles',
                            icon: 'view-grid',
                            accessibilityLabel: 'Tiles view',
                        },
                        {
                            style: styles.segmentedButtonSingle,
                            labelStyle: styles.segmentedButtonLabel,
                            value: 'map',
                            icon: 'map',
                            accessibilityLabel: 'Map view',
                        },
                    ]}
                />
            </View>
            {selectedView === 'map' ? <ScenesMap /> : <ScenesList viewMode={selectedView as any} />}
            <FAB
                style={styles.addButton}
                icon="plus"
                accessibilityLabel="New scene"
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
    topBar: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 10,
        // The same as the side padding in ScenesList.
        paddingHorizontal: 20,
    },
    scenesCount: {
        flexShrink: 1,
    },
    segmentedButtons: {
        marginLeft: 'auto',
        width: 160,
    },
    segmentedButtonSingle: {
        minWidth: 'auto',
    },
    // Paper always renders a label, here an empty one. With Paper's padding (2 x 9) it makes the button 48 high.
    segmentedButtonLabel: {
        minHeight: 30,
    },
    addButton: {
        position: 'absolute',
        bottom: 100,
        right: 20,
    },
});

export default ScenesBrowser;
