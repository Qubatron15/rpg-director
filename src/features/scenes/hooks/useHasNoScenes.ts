import { mongoDbApi } from '../store/scenesApi';

/**
 * True only when the last load succeeded and returned no scenes. The `scenesList` slice can't tell this:
 * it is also empty after a failed load, and until the effect of `useLoadScenes` fills it.
 *
 * Uses `useQueryState` because another `useGetAllScenesQuery` would repeat a failed request on mount.
 */
export const useHasNoScenes = () => {
  const { data, isSuccess, isFetching } = mongoDbApi.endpoints.getAllScenes.useQueryState('');

  return isSuccess && !isFetching && data?.data.length === 0;
};
