import React, { useState } from 'react';
import { View, StyleSheet, Image } from 'react-native';
import { Button, Icon, Menu, Surface, Text, useTheme } from 'react-native-paper';
import { colors } from '@/shared/theme/colors';

interface SceneImagePickerProps {
  image?: string;
  onPickFromGallery: () => void;
  onTakePhoto: () => void;
}

const SceneImagePicker: React.FC<SceneImagePickerProps> = ({ image, onPickFromGallery, onTakePhoto }) => {
  const theme = useTheme();
  const [menuVisible, setMenuVisible] = useState(false);

  const closeMenu = () => setMenuVisible(false);

  const handlePickFromGallery = () => {
    closeMenu();
    onPickFromGallery();
  };

  const handleTakePhoto = () => {
    closeMenu();
    onTakePhoto();
  };

  if (!image) {
    return (
      <View
        style={[
          styles.placeholder,
          { backgroundColor: theme.colors.elevation.level1, borderColor: theme.colors.outline },
        ]}>
        <Icon source="image-plus" size={48} color={theme.colors.primary} />
        <Text variant="bodyLarge" style={styles.placeholderText}>Add an image</Text>
        <View style={styles.placeholderButtons}>
          <Button
            icon="image"
            mode="outlined"
            style={styles.button}
            contentStyle={styles.buttonContent}
            onPress={onPickFromGallery}
          >
            Gallery
          </Button>
          <Button
            icon="camera"
            mode="outlined"
            style={styles.button}
            contentStyle={styles.buttonContent}
            onPress={onTakePhoto}
          >
            Camera
          </Button>
        </View>
      </View>
    );
  }

  return (
    <Surface style={styles.banner} elevation={4}>
      <Image style={styles.image} source={{ uri: image }} />

      <Menu
        visible={menuVisible}
        onDismiss={closeMenu}
        anchor={
          <Button
            icon="image-edit-outline"
            mode="contained"
            buttonColor={colors.overlay}
            textColor={colors.onOverlay}
            style={styles.button}
            contentStyle={styles.buttonContent}
            onPress={() => setMenuVisible(true)}
          >
            Change image
          </Button>
        }
      >
        <Menu.Item
          onPress={handlePickFromGallery}
          leadingIcon="image"
          title="From gallery" />
        <Menu.Item
          onPress={handleTakePhoto}
          leadingIcon="camera"
          title="From camera" />
      </Menu>
    </Surface>
  );
};

const styles = StyleSheet.create({
  banner: {
    width: '100%',
    minHeight: 190,
    // On the banner, not as a button margin: the menu is placed by the bounds of its anchor.
    padding: 20,
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
  },
  image: {
    width: '100%',
    height: '100%',
    position: 'absolute',
    left: 0,
    top: 0,
  },
  placeholder: {
    minHeight: 190,
    marginTop: 20,
    marginHorizontal: 20,
    padding: 15,
    gap: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderStyle: 'dashed',
    borderRadius: 12,
  },
  placeholderText: {
    textAlign: 'center',
  },
  placeholderButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 10,
  },
  button: {
    borderRadius: 100,
  },
  // Paper's default button is 40 high.
  buttonContent: {
    minHeight: 48,
  },
});

export default SceneImagePicker;
