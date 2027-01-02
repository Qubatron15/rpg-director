import { useState, useCallback, useEffect } from 'react';
import { Alert } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import * as ImagePicker from 'expo-image-picker';
import { SceneChecklistItemData, SceneData } from '@/shared/types/scene';
import { isSupportedSoundtrackUrl } from '@/shared/utils/soundtrack-url';
import type { RootState } from '@/store/store';
import { getSceneById } from '../store/scenesListSlice';
import { useAddNewSceneMutation, useUpdateSceneMutation } from '../store/scenesApi';

/** Pass a stable `onSaved`: the submit handler is memoized on it. */
export const useSceneForm = (sceneId: string | undefined, onSaved: () => void) => {
  const dispatch = useDispatch();

  let selectedSceneData: SceneData | undefined;
  if (sceneId) {
    selectedSceneData = useSelector((state: RootState[]) => getSceneById(state, sceneId));
  }

  const [formValues, setFormValues] = useState({
    sceneName: '',
    sceneDescription: '',
    sceneSoundtrack: '',
    image: '',
    checklist: []
  });
  const [formDirty, setFormDirty] = useState(false);
  const [formValid, setFormValid] = useState(false);

  const [requestAddNewScene, addSceneQuery] = useAddNewSceneMutation();
  const [requestUpdateScene, updateSceneQuery] = useUpdateSceneMutation();

  // rendering the first loaded image
  useEffect(() => {
    setFormValues({
      sceneName: selectedSceneData?.name ?? '',
      sceneDescription: selectedSceneData?.description ?? '',
      sceneSoundtrack: selectedSceneData?.soundtrack ?? '',
      image: selectedSceneData?.image ?? '',
      checklist: selectedSceneData?.checklist ?? [] as any, // TODO - sth wrong with the type here
    })
  }, [selectedSceneData])

  const soundtrack = formValues.sceneSoundtrack.trim();
  const soundtrackValid = !soundtrack || isSupportedSoundtrackUrl(soundtrack);

  // setting the form validity
  useEffect(
    () => setFormValid(!!(formDirty && formValues.sceneName && soundtrackValid && !addSceneQuery.isLoading && !updateSceneQuery.isLoading)),
    [formDirty, formValues, soundtrackValid, addSceneQuery, updateSceneQuery]
  );

  // checking the camera permissions
  useEffect(() => {
    (async () => {
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert("Permission Required", "Camera access is needed to take photos.");
      }
    })();
  }, []);

  const handleTextChange = useCallback((fieldName: string, newValue: string) => {
    setFormValues(prevState => ({
      ...prevState,
      [fieldName]: newValue,
    }));
    setFormDirty(true);
  }, []);

  const handleChecklistItemChange = (updatdChecklist: SceneChecklistItemData[]) => {
    setFormValues(prevState => ({
      ...prevState,
      checklist: [...updatdChecklist] as any,
    }));
    setFormDirty(true);
  }

  const pickImageFromGallery = useCallback(async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images', 'livePhotos'],
      allowsEditing: false,
      quality: 0.3,
      base64: true,
      // iOS: the default returns the original file (often HEIC) and ignores quality
      preferredAssetRepresentationMode: ImagePicker.UIImagePickerPreferredAssetRepresentationMode.Automatic
    });

    if (result.canceled) return;

    setFormValues(prevState => ({
      ...prevState,
      image: `data:image/jpeg;base64,${result.assets[0].base64}`
    }));
    setFormDirty(true);
  }, []);

  const takePhoto = async () => {
    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: false,
      quality: 0.3,
      base64: true,
    } as any);

    if (result.canceled) return;

    setFormValues(prevState => ({
      ...prevState,
      image: `data:image/jpeg;base64,${result.assets[0].base64}`
    }));
    setFormDirty(true);
  };

  const handleFormSubmit = useCallback(async () => {
    const formSceneData = {
      id: selectedSceneData?.id,
      name: formValues.sceneName,
      description: formValues.sceneDescription,
      soundtrack,
      image: formValues.image,
      checklist: formValues.checklist
    };

    try {
      let result;

      if (selectedSceneData) {
        result = await requestUpdateScene({
          id: selectedSceneData.id,
          name: formSceneData.name,
          description: formSceneData.description,
          soundtrack: formSceneData.soundtrack,
          image: formSceneData.image,
          checklist: formSceneData.checklist
        })
      } else {
        result = await requestAddNewScene({
          name: formSceneData.name,
          description: formSceneData.description,
          soundtrack: formSceneData.soundtrack,
          image: formSceneData.image,
          checklist: formSceneData.checklist
        }).unwrap();
      }

      // TODO - add error handling here

      setFormValues({
        sceneName: '',
        sceneDescription: '',
        sceneSoundtrack: '',
        image: '',
        checklist: []
      });
      setFormDirty(false);
      onSaved();

    } catch (error) {
      console.error("Failed to add/update scene:", error);
    }
  }, [formValues, dispatch, onSaved]);

  return {
    isEditing: !!selectedSceneData,
    formValues,
    formDirty,
    formValid,
    soundtrackValid,
    handleTextChange,
    handleChecklistItemChange,
    pickImageFromGallery,
    takePhoto,
    handleFormSubmit
  };
};
