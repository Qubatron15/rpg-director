import React from 'react';
import { StyleSheet } from 'react-native';
import { IconButton, useTheme } from 'react-native-paper';

interface HeaderIconButtonProps {
    icon: string;
    accessibilityLabel: string;
    onPress: () => void;
}

/** Icon button for the navigation header. */
const HeaderIconButton: React.FC<HeaderIconButtonProps> = ({ icon, accessibilityLabel, onPress }: HeaderIconButtonProps) => {
    const { colors } = useTheme();

    return (
        <IconButton
            icon={icon}
            iconColor={colors.onSurface}
            style={styles.button}
            accessibilityLabel={accessibilityLabel}
            onPress={onPress}
        />
    );
}

const styles = StyleSheet.create({
    // Paper cuts off the hitSlop of IconButton, so the button itself has to be 48 x 48.
    button: {
        width: 48,
        height: 48,
        borderRadius: 24,
    },
});

export default HeaderIconButton;
