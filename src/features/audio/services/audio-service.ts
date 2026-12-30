import { createAudioPlayer, setAudioModeAsync, type AudioPlayer } from 'expo-audio';
import { Platform } from 'react-native';

let audioPlayer: AudioPlayer | null = null;
let hasEnded = false;

// Without this call expo-audio stops the music of other apps. These values keep what expo-av did:
// on iOS it plays along with them and follows the silent switch, on Android it lowers their volume.
// Playback pauses in the background on both. On Android `playsInSilentMode: false` would also block
// playback while the ringer is on silent or vibrate, which expo-av did not do.
const audioModeReady = setAudioModeAsync({
  playsInSilentMode: Platform.OS === 'android',
  interruptionMode: Platform.OS === 'android' ? 'duckOthers' : 'mixWithOthers',
  shouldPlayInBackground: false,
}).catch((error) => console.error('Error setting the audio mode:', error));

const releasePlayer = () => {
  if (!audioPlayer) return;

  // On Android and iOS `remove` does not stop the sound, and `release` frees the player at once.
  // On web both unload the audio, and doing it twice is harmless.
  audioPlayer.pause();
  audioPlayer.remove();
  audioPlayer.release();
  audioPlayer = null;
};

const createPlayer = (uri: string) => {
  // By default iOS closes the audio session shortly after a pause, even if the next track is
  // already loading. Keeping it open is safe there, because the session doesn't silence other apps.
  // On Android it would keep the music of other apps quieter while ours is paused.
  const player = createAudioPlayer({ uri }, { keepAudioSessionActive: Platform.OS === 'ios' });

  player.addListener('playbackStatusUpdate', ({ didJustFinish }) => {
    if (didJustFinish && player === audioPlayer) hasEnded = true;
  });

  hasEnded = false;
  audioPlayer = player;
};

export const playSound = async (uri: string, resumePlay: boolean) => {
  if (!uri) return;

  if (!resumePlay) {
    await audioModeReady;
    releasePlayer();
    createPlayer(uri);
  }

  const player = audioPlayer;
  if (!player) return;

  if (hasEnded) {
    // On Android and iOS a player that reached the end stays there until it is rewound.
    // The zeros are iOS tolerances: by default it may land away from the requested position.
    hasEnded = false;
    await player.seekTo(0, 0, 0);
    if (player !== audioPlayer) return;
  }

  player.play();
};

export const pauseSound = async () => {
  audioPlayer?.pause();
};

export const stopSound = async () => {
  releasePlayer();
};
