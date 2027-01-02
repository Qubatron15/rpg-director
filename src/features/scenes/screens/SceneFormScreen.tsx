import React, { useState, useCallback } from 'react';
import { View, StyleSheet, Image, ScrollView } from 'react-native';
import { Button, HelperText, TextInput, IconButton, Menu, Surface, Divider, useTheme } from 'react-native-paper';
import { useNavigation, useRoute } from 'expo-router';
import LoaderIndicator from '../components/LoaderIndicator';
import SceneChecklist from '../components/SceneChecklist';
import { useSceneForm } from '../hooks/useSceneForm';
import { colors } from '@/shared/theme/colors';


const SceneFormScreen: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const theme = useTheme();

  const sceneId = (route.params as { sceneId: string } | undefined)?.sceneId;

  const handleSaved = useCallback(() => navigation.goBack(), [navigation]);
  const {
    isEditing,
    formValues,
    formDirty,
    formValid,
    soundtrackValid,
    handleTextChange,
    handleChecklistItemChange,
    pickImageFromGallery,
    takePhoto,
    handleFormSubmit
  } = useSceneForm(sceneId, handleSaved);

  const [addImageMenuVisible, setAddImageMenuVisible] = useState(false);

  const handleOpenMenu = useCallback(() => {
    setAddImageMenuVisible(true);
  }, []);

  const handleCloseMenu = useCallback(() => {
    setAddImageMenuVisible(false);
  }, []);

  const handleAddImageFromGallery = () => {
    handleCloseMenu();
    pickImageFromGallery();
  };

  const handleTakePhoto = () => {
    handleCloseMenu();
    takePhoto();
  };

  // Pasted text may contain line breaks, even in a single-line input
  const handleNameChange = (text: string) => {
    handleTextChange('sceneName', text.replace(/[\r\n]+/g, ' '));
  };

  return (
    <ScrollView style={styles.container}>
      <LoaderIndicator />

      <Surface style={styles.banner} elevation={4}>
        <Image
          style={styles.sceneImage}
          source={{ uri: formValues.image }}></Image>

        <Menu
          visible={addImageMenuVisible}
          onDismiss={handleCloseMenu}
          anchor={
            <IconButton
              icon="plus"
              iconColor={colors.onOverlay}
              containerColor={colors.overlay}
              style={styles.addImageButton}
              size={50}
              onPress={handleOpenMenu}
            />
          }
        >

          <Menu.Item
            onPress={handleAddImageFromGallery}
            leadingIcon="image"
            title="From gallery" />
          <Menu.Item
            onPress={handleTakePhoto}
            leadingIcon="camera"
            title="From camera" />
        </Menu>


        <View style={styles.sceneTitle}>
          <TextInput
            value={formValues.sceneName}
            onChangeText={handleNameChange}
            mode="flat"
            placeholder="Scene name"
            accessibilityLabel="Scene name"
            style={styles.sceneTitleInput}
            contentStyle={theme.fonts.headlineMedium}
            textColor={colors.onOverlay}
            placeholderTextColor={colors.placeholderOnOverlay}
            underlineColor={colors.onOverlay}
            activeUnderlineColor={colors.onOverlay}
            right={
              <TextInput.Icon
                icon="pencil"
                color={colors.onOverlay}
                accessibilityLabel="Edit scene name"
              />
            }
          />
          <HelperText
            type="error"
            visible={formDirty && !formValues.sceneName}
            style={styles.sceneTitleError}>
            Scene name is required
          </HelperText>
        </View>
      </Surface>

      <View style={styles.form}>
        <TextInput
          label="Description"
          value={formValues.sceneDescription}
          onChangeText={text => handleTextChange('sceneDescription', text)}
          mode="outlined"
          multiline={true}
        />

        <Divider style={{ marginTop: 15, marginBottom: 15 }}/>

        <SceneChecklist
          onItemUpdate={handleChecklistItemChange}
          checklistData={formValues?.checklist ?? []}>
        </SceneChecklist>

        <Divider style={{ marginTop: 15, marginBottom: 15 }}/>

        <TextInput
          label="Soundtrack"
          value={formValues.sceneSoundtrack}
          onChangeText={text => handleTextChange('sceneSoundtrack', text)}
          mode="outlined"
        />
        <HelperText type="error" visible={!soundtrackValid}>
          Soundtrack must be an http:// or https:// URL
        </HelperText>

        <Button
          icon="content-save"
          mode="contained"
          compact={true}
          style={styles.button}
          disabled={!formValid}
          onPress={handleFormSubmit}
        >
          {isEditing ? 'Update' : 'Add'}
        </Button>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  form: {
    padding: 20,
  },
  banner: {
    width: '100%',
    height: '20%',
    minHeight: 190,

    position: 'relative',

    display: 'flex',
    flexDirection: 'column',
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
  addImageButton: {
    margin: 20
  },
  sceneTitle: {
    backgroundColor: colors.overlay,
    zIndex: 50,
    width: '100%'
  },
  sceneTitleInput: {
    backgroundColor: 'transparent',
  },
  sceneTitleError: {
    color: colors.errorOnOverlay,
    paddingHorizontal: 16,
  },
  button: {
    margin: '10%',
    width: '80%',
  },
});

export default SceneFormScreen;
