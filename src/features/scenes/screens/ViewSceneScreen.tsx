import React, { useEffect } from "react";
import { View, StyleSheet, Image, ScrollView } from "react-native";
import { Chip, Divider, Surface, Text } from "react-native-paper";
import { useNavigation, useRoute } from "expo-router";
import { useSelector } from "react-redux";
import type { RootState } from "@/store/store";
import { getSceneById } from "../store/scenesListSlice";
import { SceneChecklistItemData } from "@/shared/types/scene";
import HeaderIconButton from "../components/HeaderIconButton";
import LoaderIndicator from "../components/LoaderIndicator";
import BottomPlayer from "@/features/audio/components/BottomPlayer";
import { useSceneChecklist } from "../hooks/useSceneChecklist";
import { colors } from "@/shared/theme/colors";

const ViewSceneScreen: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const sceneId = (route.params as { sceneId: string } | undefined)?.sceneId ?? '';
  const selectedSceneData = useSelector((state: RootState) => getSceneById(state, sceneId));

  useEffect(() => {
    if (!selectedSceneData) {
      navigation.navigate("index"); // TODO - here we can consider fetching only one scene from DB if it's missing
    } else {
      navigation.setOptions({
        headerRight: () => (
          <HeaderIconButton
            icon="pencil-outline"
            accessibilityLabel="Edit scene"
            onPress={() => navigation.navigate('scene-form', { sceneId: selectedSceneData.id })}
          />
        ),
      });
    }
  }, [selectedSceneData, navigation]);

  const { sceneChecklist, toggleItem } = useSceneChecklist(selectedSceneData);

  if (!selectedSceneData) return null;

  return (
    <View style={styles.container}>
      <ScrollView>
        <LoaderIndicator />

        <Surface style={styles.banner} elevation={4}>
          <Image
            style={styles.sceneImage}
            source={{ uri: selectedSceneData.image }}></Image>

          <Text
            style={styles.sceneTitle}
            variant="headlineMedium">
            {selectedSceneData.name}
          </Text>
        </Surface>

        <View style={styles.sceneDataContainer}>
          <Text variant="bodyLarge">{selectedSceneData.description}</Text>

          {sceneChecklist.length && selectedSceneData.description ? <Divider style={{ marginTop: 15, marginBottom: 15 }} /> : null}

          {sceneChecklist.length ? <Text variant="headlineSmall">Checklist</Text> : null}
          <View style={styles.chipsContainer}>
            {sceneChecklist.map((itemData: SceneChecklistItemData, index: number) => {
              return (
                <Chip
                  key={index}
                  style={styles.itemChip}
                  selected={itemData.checked}
                  showSelectedOverlay={true}
                  showSelectedCheck={true}
                  onPress={() => toggleItem(index)}>
                  {itemData.name}
                </Chip>
              )
            })}
          </View>
        </View>
      </ScrollView>
      <BottomPlayer />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: '100%',
  },
  banner: {
    width: '100%',
    minHeight: 190,
    // Keeps part of the image visible above a long name.
    paddingTop: 80,

    position: 'relative',

    display: 'flex',
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between'
  },
  sceneImage: {
    width: '100%',
    height: '100%',
    position: 'absolute',
    left: 0,
    top: 0,
  },
  sceneTitle: {
    color: colors.onOverlay,
    backgroundColor: colors.overlay,
    padding: 20,
    width: '100%',
    zIndex: 50,
  },
  sceneDataContainer: {
    padding: 20,
  },
  chipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 15,
    marginTop: 10,
    marginBottom: 10
  },
  itemChip: {
    maxWidth: '100%'
  },
});

export default ViewSceneScreen;
