import { useCallback, useEffect, useRef, useState } from 'react';
import { useFocusEffect, useNavigation } from 'expo-router';
import { SceneChecklistItemData, SceneData } from '@/shared/types/scene';
import { useUpdateSceneMutation } from '../store/scenesApi';

export const useSceneChecklist = (selectedSceneData: SceneData | undefined) => {
  const navigation = useNavigation();
  const [sceneChecklist, setSceneChecklist] = useState<SceneChecklistItemData[]>([])
  const checklistChangedRef = useRef(false);
  const latestRef = useRef({ selectedSceneData, sceneChecklist });
  latestRef.current = { selectedSceneData, sceneChecklist };
  const [requestUpdateScene, updateSceneQuery] = useUpdateSceneMutation();

  useEffect(() => {
    if (selectedSceneData) {
      // Ticks made while a refetch was pending are not saved yet, so keep them
      const keepLocalTicks = checklistChangedRef.current;
      setSceneChecklist(prevChecklist => selectedSceneData.checklist?.map((item, i) => ({
        name: item.name,
        checked: keepLocalTicks && prevChecklist[i]?.name === item.name ? prevChecklist[i].checked : item.checked
      })) ?? [])
    }
  }, [selectedSceneData, navigation]);

  /**
   * Update scene items list (if changed) when leaving the screen.
   * The callback is created once, so it reads the current scene and checklist through refs.
   */
  useFocusEffect(
    useCallback(() => {
      // Screen is focused
      return () => {
        // Screen is unfocused
        const { selectedSceneData, sceneChecklist } = latestRef.current;
        if (!selectedSceneData || !checklistChangedRef.current) return;

        checklistChangedRef.current = false;
        try {
          requestUpdateScene({
            ...selectedSceneData,
            checklist: sceneChecklist
          });
        } catch (error) {
          console.error("Failed to update scene checklist:", error);
        }
      };
    }, [])
  );

  const toggleItem = (index: number) => {
    checklistChangedRef.current = true;
    setSceneChecklist(prevChecklist => prevChecklist.map((item, i) => i === index ? { ...item, checked: !item.checked } : item));
  }

  return { sceneChecklist, toggleItem };
};
