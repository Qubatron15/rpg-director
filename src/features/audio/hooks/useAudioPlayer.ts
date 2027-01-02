import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { isSupportedSoundtrackUrl } from '@/shared/utils/soundtrack-url';
import type { RootState } from '@/store/store';
import { pauseAudio, playAudio } from '../store/audioSlice';
import * as audioService from '../services/audio-service';

export const useAudioPlayer = () => {
  const dispatch = useDispatch();
  const { isPlaying, soundUri } = useSelector((state: RootState) => state.audio);

  const play = async (uri: string) => {
    if (!isSupportedSoundtrackUrl(uri)) return;

    const resumePlay = uri === soundUri;
    dispatch(playAudio(uri));
    await audioService.playSound(uri, resumePlay);
  };

  const pause = useCallback(async () => {
    dispatch(pauseAudio());
    await audioService.pauseSound();
  }, []);

  return { isPlaying, soundUri, play, pause };
};
