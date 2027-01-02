import React, { useCallback, useLayoutEffect } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Button, HelperText, TextInput, Divider } from 'react-native-paper';
import { useNavigation, useRoute } from 'expo-router';
import LoaderIndicator from '../components/LoaderIndicator';
import SceneChecklist from '../components/SceneChecklist';
import SceneImagePicker from '../components/SceneImagePicker';
import { useSceneForm } from '../hooks/useSceneForm';


const SceneFormScreen: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute();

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

  // A layout effect, so that the title is right before the screen is painted.
  useLayoutEffect(() => {
    navigation.setOptions({ title: isEditing ? 'Edit scene' : 'New scene' });
  }, [navigation, isEditing]);

  return (
    <ScrollView style={styles.container}>
      <LoaderIndicator />

      <SceneImagePicker
        image={formValues.image}
        onPickFromGallery={pickImageFromGallery}
        onTakePhoto={takePhoto}
      />

      <View style={styles.form}>
        <TextInput
          label="Name"
          value={formValues.sceneName}
          onChangeText={text => handleTextChange('sceneName', text)}
          mode="outlined"
        />
        <HelperText type="error" visible={formDirty && !formValues.sceneName}>
          Scene name is required
        </HelperText>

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
  button: {
    margin: '10%',
    width: '80%',
  },
});

export default SceneFormScreen;
