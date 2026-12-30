import { useCallback } from 'react';
import { useDispatch } from 'react-redux';
import { SceneData } from '@/shared/types/scene';
import { deleteScene } from '../store/scenesListSlice';
import { useDeleteSceneMutation } from '../store/scenesApi';

export const useDeleteScene = (sceneData: SceneData) => {
  const dispatch = useDispatch();
  const [requestDeleteScene] = useDeleteSceneMutation();

  return useCallback(async () => {
    try {
      await requestDeleteScene(sceneData.id).unwrap();
      dispatch(deleteScene(sceneData)); // TODO - use extrareducers here or sht without running it separately
    } catch (error) {
      console.error("Failed to delete scene:", error);
    }
  }, []);
};
