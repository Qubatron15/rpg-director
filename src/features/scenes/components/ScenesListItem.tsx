import React, { useCallback, useState } from "react";
import { Menu } from "react-native-paper";
import { SceneData } from "@/shared/types/scene";
import SceneTile from "./SceneTile";
import { useNavigation } from "expo-router";
import { useDeleteScene } from "../hooks/useDeleteScene";
import { Pressable, View, StyleSheet } from "react-native";

interface ScenesListItemProps {
    sceneData: SceneData,
    viewMode: 'list' | 'tiles'
}

const ScenesListItem: React.FC<ScenesListItemProps> = ({ sceneData, viewMode }: ScenesListItemProps) => {
    const navigation = useNavigation();
    const deleteScene = useDeleteScene(sceneData);

    const [menuVisible, setMenuVisible] = useState(false);

    const handleOpenMenu = useCallback(() => {
        setMenuVisible(true);
    }, []);

    const handleCloseMenu = useCallback(() => {
        setMenuVisible(false);
    }, []);

    const handleViewScene = useCallback(() => {
        setMenuVisible(false);
        navigation.navigate('view-scene', { sceneId: sceneData.id });
    }, []);

    const handleEditScene = useCallback(() => {
        setMenuVisible(false);
        navigation.navigate('scene-form', { sceneId: sceneData.id });
    }, []);

    const handleDeleteScene = useCallback(() => {
        setMenuVisible(false);
        deleteScene();
    }, []);

    return (
        <View
            style={
                {
                    ...styles.tile,
                    width: viewMode === 'list' ? '100%' : '48%',
                    marginBottom: viewMode === 'list' ? 8 : '4%',
                }
            }
        >
            <Menu
                visible={menuVisible}
                onDismiss={handleCloseMenu}
                anchor={
                    <Pressable onPress={handleViewScene} onLongPress={handleOpenMenu}>
                        <SceneTile sceneData={sceneData} viewMode={viewMode} />
                    </Pressable>
                }
            >

                <Menu.Item onPress={handleViewScene} title="View" />
                <Menu.Item onPress={handleEditScene} title="Edit" />
                <Menu.Item onPress={handleDeleteScene} title="Delete" />
                <Menu.Item onPress={() => { }} title="IDK - move?" />

            </Menu>
        </View>
    )
}

const styles = StyleSheet.create({
    tile: {
        height: 'auto'
    }
});

export default ScenesListItem;
