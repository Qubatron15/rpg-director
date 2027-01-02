import React from "react";
import { SceneData } from "@/shared/types/scene";
import { Surface, Text, useTheme } from "react-native-paper";
import { StyleSheet, Image, View, useWindowDimensions } from 'react-native';
import { colors } from '@/shared/theme/colors';


const LIST_TITLE_LINES = 2;
const LIST_PADDING_VERTICAL = 12;

interface SceneTileProps {
    sceneData: SceneData
    viewMode: 'list' | 'tiles'
}

const SceneTile: React.FC<SceneTileProps> = ({ sceneData, viewMode }: SceneTileProps) => {
    const { fonts } = useTheme();
    const { fontScale } = useWindowDimensions();

    // Keeps all list rows as high as a full title, also with a larger system font.
    const listMinHeight = fonts.titleMedium.lineHeight * LIST_TITLE_LINES * fontScale + 2 * LIST_PADDING_VERTICAL;

    return (
        <Surface
            style={
                {
                    ...styles.tile,
                    aspectRatio: viewMode === 'list' ? undefined : '1 / 1'
                }
            }
            elevation={4}>
            <Image
                style={styles.sceneImage}
                source={{ uri: sceneData.image }}></Image>
            <View style={[styles.titleOverlay, viewMode === 'list' ? [styles.listTitleOverlay, { minHeight: listMinHeight }] : styles.tilesTitleOverlay]}>
                <Text
                    style={styles.title}
                    variant={viewMode === 'list' ? 'titleMedium' : 'headlineSmall'}
                    numberOfLines={viewMode === 'list' ? LIST_TITLE_LINES : 1}>{sceneData.name}</Text>
            </View>
        </Surface>
    )
}

const styles = StyleSheet.create({
    tile: {
        width: '100%',
        position: 'relative',
        display: 'flex',
        justifyContent: 'flex-end'
    },
    sceneImage: {
        width: '100%',
        height: '100%',
        position: 'absolute',
        left: 0,
        top: 0,
    },
    titleOverlay: {
        backgroundColor: colors.overlay,
    },
    listTitleOverlay: {
        justifyContent: 'center',
        paddingVertical: LIST_PADDING_VERTICAL,
        paddingHorizontal: 16,
    },
    tilesTitleOverlay: {
        padding: 5,
    },
    title: {
        color: colors.onOverlay,
    }
});

export default SceneTile;