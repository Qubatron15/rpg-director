import { useCallback, useRef } from 'react';
import { useDispatch } from 'react-redux';
import { SceneData } from '@/shared/types/scene';
import { deleteScene } from '../store/scenesListSlice';
import { useDeleteSceneMutation } from '../store/scenesApi';

export const useDeleteScene = (sceneData: SceneData) => {
  const dispatch = useDispatch();
  const [requestDeleteScene] = useDeleteSceneMutation();
  const isDeletingRef = useRef(false);

  return useCallback(async () => {
    if (isDeletingRef.current) return;
    isDeletingRef.current = true;

    try {
      await requestDeleteScene(sceneData.id).unwrap();
      dispatch(deleteScene(sceneData)); // TODO - use extrareducers here or sht without running it separately
    } catch (error) {
      isDeletingRef.current = false;
      console.error("Failed to delete scene:", error);
    }
  }, []);
};
