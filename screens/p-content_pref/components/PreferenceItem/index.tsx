

import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { FontAwesome6 } from '@expo/vector-icons';
import styles from './styles';

interface PreferenceItemProps {
  title: string;
  description: string;
  isSelected: boolean;
  onToggle: () => void;
}

const PreferenceItem: React.FC<PreferenceItemProps> = ({
  title,
  description,
  isSelected,
  onToggle,
}) => {
  return (
    <TouchableOpacity 
      style={styles.container} 
      onPress={onToggle}
      activeOpacity={0.7}
    >
      <View style={styles.content}>
        <View style={styles.checkboxContainer}>
          <View style={[styles.checkbox, isSelected && styles.checkboxSelected]}>
            {isSelected && (
              <FontAwesome6 name="check" size={12} color="#FFFFFF" />
            )}
          </View>
          <View style={styles.textContainer}>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.description}>{description}</Text>
          </View>
        </View>
        <FontAwesome6 name="chevron-right" size={14} color="#6B7280" />
      </View>
    </TouchableOpacity>
  );
};

export default PreferenceItem;

