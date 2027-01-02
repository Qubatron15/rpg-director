import React from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import { Text, TextInput } from 'react-native-paper';

interface GrowingTextInputProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
}

/** A multiline input as high as its text, and about three lines high when empty. */
const GrowingTextInput: React.FC<GrowingTextInputProps> = ({ label, value, onChangeText }) => {
  const isWeb = Platform.OS === 'web';

  const input = (
    <TextInput
      label={label}
      value={value}
      onChangeText={onChangeText}
      mode="outlined"
      multiline={true}
      style={isWeb && styles.fill}
      contentStyle={isWeb ? [styles.webText, styles.noScrollbar] : styles.nativeInput}
    />
  );

  if (!isWeb) return input;

  // On web, a multiline input doesn't grow by itself. An invisible copy of the text, with the same font,
  // padding and width, sets the height, and the input fills it.
  return (
    <View>
      <Text variant="bodyLarge" style={[styles.webText, styles.copy]} selectable={false} aria-hidden={true}>
        {/* The space gives a new empty line at the end its height. */}
        {value + ' '}
      </Text>
      {input}
    </View>
  );
};

const MIN_HEIGHT = 76;

const styles = StyleSheet.create({
  nativeInput: {
    minHeight: MIN_HEIGHT,
  },
  // Everything besides the font that decides the height of the text. Three lines and the padding are 76.
  // Separate top and bottom padding, because Paper sets them this way and they win over paddingVertical.
  webText: {
    lineHeight: 20,
    paddingTop: 8,
    paddingBottom: 8,
    paddingHorizontal: 16,
  },
  copy: {
    minHeight: MIN_HEIGHT,
    // The space that Paper leaves above an outlined input for its label.
    marginTop: 8,
    opacity: 0,
  },
  fill: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
  },
  // A scrollbar would make the lines shorter than in the copy.
  noScrollbar: {
    overflow: 'hidden',
  },
});

export default GrowingTextInput;
