import React, { useCallback, useRef, useState } from "react";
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

    const tileRef = useRef<React.ComponentRef<typeof View>>(null);
    const [menuVisible, setMenuVisible] = useState(false);
    const [menuAnchorSize, setMenuAnchorSize] = useState<{ width: number, height: number } | null>(null);

    const handleOpenMenu = useCallback(() => {
        tileRef.current?.measure((_x, _y, width, height) => {
            setMenuAnchorSize({ width, height });
            setMenuVisible(true);
        });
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
            ref={tileRef}
            style={
                {
                    ...styles.tile,
                    width: viewMode === 'list' ? '100%' : '48%',
                }
            }
        >
            <Pressable onPress={handleViewScene} onLongPress={handleOpenMenu}>
                <SceneTile sceneData={sceneData} viewMode={viewMode} />
            </Pressable>
            {/* On mount, a hidden Menu focuses its anchor, and the browser scrolls the list to it. So the Menu
                is mounted on the first long press, with an empty anchor of the tile's size to keep its position. */}
            {menuAnchorSize && (
                <View style={styles.menuAnchor}>
                    <Menu
                        visible={menuVisible}
                        onDismiss={handleCloseMenu}
                        anchor={<View style={menuAnchorSize} />}
                    >

                        <Menu.Item onPress={handleViewScene} title="View" />
                        <Menu.Item onPress={handleEditScene} title="Edit" />
                        <Menu.Item onPress={handleDeleteScene} title="Delete" />
                        <Menu.Item onPress={() => { }} title="IDK - move?" />

                    </Menu>
                </View>
            )}
        </View>
    )
}

const styles = StyleSheet.create({
    tile: {
        marginBottom: '4%',
        height: 'auto'
    },
    menuAnchor: {
        position: 'absolute',
        top: 0,
        left: 0,
        pointerEvents: 'none'
    }
});

export default React.memo(ScenesListItem);
