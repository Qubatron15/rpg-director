import React, { useCallback, useLayoutEffect } from 'react';
import { KeyboardAvoidingView, View, StyleSheet, ScrollView } from 'react-native';
import { Button, HelperText, TextInput, useTheme } from 'react-native-paper';
import { useNavigation, useRoute } from 'expo-router';
import { useHeaderHeight } from 'expo-router/react-navigation';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import FormSection from '../components/FormSection';
import GrowingTextInput from '../components/GrowingTextInput';
import LoaderIndicator from '../components/LoaderIndicator';
import SceneChecklist from '../components/SceneChecklist';
import SceneImagePicker from '../components/SceneImagePicker';
import { useSceneForm } from '../hooks/useSceneForm';


const SceneFormScreen: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();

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

  // Follows the name field as the user types. The header cuts a long title to one line.
  const title = `${isEditing ? 'Edit' : 'Add'} ${formValues.sceneName.trim() || 'scene'}`;

  // A layout effect, so that the title is right before the screen is painted.
  useLayoutEffect(() => {
    navigation.setOptions({ title });
  }, [navigation, title]);

  return (
    // The offset leaves out the bottom inset: the bar doesn't need that space above an open keyboard.
    <KeyboardAvoidingView
      style={styles.container}
      behavior="padding"
      keyboardVerticalOffset={headerHeight - insets.bottom}
    >
      <LoaderIndicator />

      <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">
        <SceneImagePicker
          image={formValues.image}
          onPickFromGallery={pickImageFromGallery}
          onTakePhoto={takePhoto}
        />

        <View style={styles.form}>
          <FormSection icon="text-box-outline" title="Details">
            <TextInput
              label="Name *"
              value={formValues.sceneName}
              onChangeText={text => handleTextChange('sceneName', text)}
              mode="outlined"
            />
            <HelperText type="error" visible={formDirty && !formValues.sceneName}>
              Scene name is required
            </HelperText>

            <GrowingTextInput
              label="Description"
              value={formValues.sceneDescription}
              onChangeText={text => handleTextChange('sceneDescription', text)}
            />
          </FormSection>

          <FormSection icon="music-note" title="Soundtrack">
            <TextInput
              label="Link to audio"
              value={formValues.sceneSoundtrack}
              onChangeText={text => handleTextChange('sceneSoundtrack', text)}
              mode="outlined"
            />
            <HelperText type={soundtrackValid ? 'info' : 'error'}>
              {soundtrackValid
                ? 'Optional. Starts with http:// or https://'
                : 'Soundtrack must be an http:// or https:// URL'}
            </HelperText>
          </FormSection>

          <FormSection icon="format-list-checks" title="Scene items">
            <SceneChecklist
              onItemUpdate={handleChecklistItemChange}
              checklistData={formValues?.checklist ?? []}>
            </SceneChecklist>
          </FormSection>
        </View>
      </ScrollView>

      <View
        style={[
          styles.saveBar,
          {
            backgroundColor: theme.colors.background,
            borderTopColor: theme.colors.outlineVariant,
            paddingBottom: 10 + insets.bottom,
          },
        ]}>
        <Button
          icon="content-save"
          mode="contained"
          contentStyle={styles.saveButtonContent}
          disabled={!formValid}
          onPress={handleFormSubmit}
        >
          {isEditing ? 'Save changes' : 'Add scene'}
        </Button>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  form: {
    padding: 20,
    gap: 20,
  },
  saveBar: {
    paddingHorizontal: 20,
    paddingTop: 10,
    borderTopWidth: 1,
  },
  // Paper's default button is 40 high.
  saveButtonContent: {
    minHeight: 48,
  },
});

export default SceneFormScreen;
