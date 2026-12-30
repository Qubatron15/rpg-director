import { useCallback, useEffect, useRef, useState } from 'react';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { SceneChecklistItemData, SceneData } from '@/shared/types/scene';
import { useUpdateSceneMutation } from '../store/scenesApi';

export const useSceneChecklist = (selectedSceneData: SceneData | undefined) => {
  const navigation = useNavigation();
  const [sceneChecklist, setSceneChecklist] = useState<SceneChecklistItemData[]>([])
  const [checklistChanged, setChecklistChanged] = useState<boolean>(false);
  const checklistChangedRef = useRef(checklistChanged);
  const [requestUpdateScene, updateSceneQuery] = useUpdateSceneMutation();

  useEffect(() => {
    if (selectedSceneData) {
      setSceneChecklist([...(selectedSceneData.checklist?.map(item => ({ name: item.name, checked: item.checked })) ?? [])])
    }
  }, [selectedSceneData, navigation]);

  /**
   * Update scene items list (if changed) when leaving the screen.
   * It saves the array captured at the first toggle, and sees later toggles only because
   * `toggleItem` mutates the items.
   */
  useFocusEffect(
    useCallback(() => {
      // Screen is focused
      return () => {
        // Screen is unfocused
        if (!selectedSceneData || !checklistChanged) return;

        try {
          requestUpdateScene({
            ...selectedSceneData,
            checklist: sceneChecklist
          });
        } catch (error) {
          console.error("Failed to update scene checklist:", error);
        }
      };
    }, [checklistChanged])
  );

  const toggleItem = (index: number) => {
    setChecklistChanged(true);
    const updatdChecklist = [...sceneChecklist];
    updatdChecklist[index].checked = !sceneChecklist[index].checked
    setSceneChecklist(updatdChecklist);
  }

  return { sceneChecklist, toggleItem };
};
