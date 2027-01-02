import React, { useCallback, useState } from "react";
import { StyleSheet } from "react-native";
import { IconButton, Modal, Portal, Surface, Text, useTheme } from "react-native-paper";
import ModalPlaylist from "./ModalPlaylist";
import { useAudioPlayer } from "../hooks/useAudioPlayer";
import { colors } from "@/shared/theme/colors";

const BottomPlayer: React.FC = () => {
  const theme = useTheme();
  const { isPlaying, soundUri, play, pause } = useAudioPlayer();

  const [modalVisible, setModalVisible] = useState(false);

  const showModal = useCallback(() => setModalVisible(true), []);
  const hideModal = useCallback(() => setModalVisible(false), []);

  return (
    <Surface
      style={styles.container}
      elevation={1}>
      <Text
        variant="headlineMedium"
        style={styles.songTitle}>title</Text>
      <IconButton
        icon="volume-minus"
        mode='contained'
        iconColor={colors.onControl}
        containerColor={colors.controlBackground}
        size={35}
        onPress={() => console.log('Pressed')}
      />
      <IconButton
        icon="volume-plus"
        mode='contained'
        iconColor={colors.onControl}
        containerColor={colors.controlBackground}
        size={35}
        onPress={() => console.log('Pressed')}
      />
      <IconButton
        icon={isPlaying ? 'pause' : 'play'}
        mode='contained'
        iconColor={colors.onMainControl}
        containerColor={colors.mainControlBackground}
        size={50}
        onPress={isPlaying ? pause : () => play(soundUri)}
      />
      <IconButton
        icon="playlist-music"
        mode='contained'
        iconColor={colors.onControl}
        containerColor={colors.controlBackground}
        size={45}
        onPress={showModal}
      />

      <Portal>
        <Modal
          visible={modalVisible}
          onDismiss={hideModal}
          contentContainerStyle={[styles.modalContainer, { backgroundColor: theme.colors.surface }]}>
          <ModalPlaylist />
        </Modal>
      </Portal>
    </Surface>
  )
}

const styles = StyleSheet.create({
  container: {
    width: '100%',

    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',

    paddingHorizontal: 4
  },
  songTitle: {
    width: '30%',
  },
  modalContainer: {
    height: '80%',
    padding: 20,
    margin: 20
  }
});

export default BottomPlayer;