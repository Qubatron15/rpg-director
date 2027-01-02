import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Icon, Text, useTheme } from 'react-native-paper';

interface FormSectionProps {
  icon: string;
  title: string;
  children: React.ReactNode;
}

const FormSection: React.FC<FormSectionProps> = ({ icon, title, children }) => {
  const theme = useTheme();

  return (
    <View>
      <View style={styles.header}>
        <Icon source={icon} size={24} color={theme.colors.primary} />
        <Text variant="titleMedium" accessibilityRole="header" style={styles.title}>{title}</Text>
      </View>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 5,
  },
  title: {
    flexShrink: 1,
  },
});

export default FormSection;
