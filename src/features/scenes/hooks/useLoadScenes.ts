import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { initScenesList } from '../store/scenesListSlice';
import { useGetAllScenesQuery } from '../store/scenesApi';

export const useLoadScenes = () => {
  const dispatch = useDispatch();
  const { data, error, isLoading } = useGetAllScenesQuery(''); // TODO - add error handling here

  useEffect(() => {
    console.log(data?.data);
    dispatch(initScenesList(data?.data ?? []));
  }, [isLoading, data, error]);

  return { isLoading };
};
