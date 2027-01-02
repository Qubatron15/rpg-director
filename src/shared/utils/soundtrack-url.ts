/** Uses a regex, because the `URL` class built into React Native is incomplete. */
export const isSupportedSoundtrackUrl = (url: string): boolean => /^https?:\/\/\S+$/i.test(url.trim());
