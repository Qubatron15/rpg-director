import { MD3Colors } from 'react-native-paper';

/**
 * Custom colors, named by purpose. They are the same in light and dark mode.
 * For everything else rely on the default colors of Paper components.
 */
export const colors = {
  /** Text and buttons placed on top of a scene image. */
  overlay: 'rgba(0, 0, 0, .6)',
  onOverlay: MD3Colors.primary100,
  placeholderOnOverlay: MD3Colors.primary80,
  errorOnOverlay: MD3Colors.error90,

  /** Player and playlist buttons. */
  controlBackground: MD3Colors.primary90,
  onControl: MD3Colors.primary0,

  /** The most important player button: play / pause. */
  mainControlBackground: MD3Colors.primary60,
  onMainControl: MD3Colors.primary100,

  /** Row with the input for adding or renaming a checklist item. */
  editRowBackground: MD3Colors.primary90,

  modalBackground: 'white',
};
