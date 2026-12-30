import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useLazyGetAllScenesQuery } from '../store/scenesApi';
import { initScenesList } from '../store/scenesListSlice';

/**
 * Dispatches an empty list on mount. Scenes still appear because the effect of `useLoadScenes`,
 * called in the parent component, runs after this one.
 */
export const useRefreshScenes = () => {
  const dispatch = useDispatch();
  const [refreshScenesList, { data, error, isLoading }] = useLazyGetAllScenesQuery();

  useEffect(() => {
    dispatch(initScenesList(data?.data ?? []));
  }, [isLoading, data, error]);

  return { refreshScenesList, isLoading };
};
