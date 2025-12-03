

import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { FontAwesome6 } from '@expo/vector-icons';
import { NoteItem } from '../../types';
import styles from './styles';

interface NoteCardProps {
  note: NoteItem;
  searchText: string;
  onPress: () => void;
  onLongPress: (x: number, y: number) => void;
  onMorePress: (x: number, y: number) => void;
}

const NoteCard: React.FC<NoteCardProps> = ({
  note,
  searchText,
  onPress,
  onLongPress,
  onMorePress,
}) => {
  const highlightText = (text: string, searchTerm: string) => {
    if (!searchTerm.trim()) {
      return text;
    }

    const regex = new RegExp(`(${searchTerm})`, 'gi');
    const parts = text.split(regex);

    return parts.map((part, index) => {
      if (regex.test(part)) {
        return (
          <Text key={index} style={styles.highlightText}>
            {part}
          </Text>
        );
      }
      return part;
    });
  };

  const handleMorePress = (event: any) => {
    event.stopPropagation();
    const { pageX, pageY } = event.nativeEvent;
    onMorePress(pageX, pageY);
  };

  const handleLongPress = (event: any) => {
    const { pageX, pageY } = event.nativeEvent;
    onLongPress(pageX, pageY);
  };

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      onLongPress={handleLongPress}
      activeOpacity={0.7}
    >
      <View style={styles.header}>
        <Text style={styles.title} numberOfLines={1}>
          {highlightText(note.title, searchText)}
        </Text>
        <TouchableOpacity style={styles.moreButton} onPress={handleMorePress}>
          <FontAwesome6 name="ellipsis-vertical" size={14} color="#6B7280" />
        </TouchableOpacity>
      </View>

      <Text style={styles.content} numberOfLines={2}>
        {highlightText(note.content, searchText)}
      </Text>

      <View style={styles.footer}>
        <View style={styles.sourceContainer}>
          <FontAwesome6 name="link" size={10} color="#6B7280" />
          <Text style={styles.sourceText}>来源：{note.source}</Text>
        </View>
        <Text style={styles.dateText}>{note.date}</Text>
      </View>
    </TouchableOpacity>
  );
};

export default NoteCard;

