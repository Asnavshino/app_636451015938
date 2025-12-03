

import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { FontAwesome6 } from '@expo/vector-icons';
import styles from './styles';

interface HistoryBriefing {
  id: string;
  date: string;
  title: string;
  summary: string;
  modules: string[];
  newsCount: number;
}

interface HistoryBriefingItemProps {
  briefing: HistoryBriefing;
  onPress: () => void;
}

const HistoryBriefingItem: React.FC<HistoryBriefingItemProps> = ({ briefing, onPress }) => {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.contentContainer}>
        <View style={styles.textContainer}>
          <Text style={styles.title} numberOfLines={1}>
            {briefing.title}
          </Text>
          <Text style={styles.summary} numberOfLines={2}>
            {briefing.summary}
          </Text>
        </View>
        <FontAwesome6 name="chevron-right" size={16} color="#6B7280" style={styles.chevronIcon} />
      </View>
      <View style={styles.metaContainer}>
        <View style={styles.metaItem}>
          <FontAwesome6 name="calendar-days" size={12} color="#6B7280" />
          <Text style={styles.metaText}>{briefing.date}</Text>
        </View>
        <View style={styles.metaItem}>
          <FontAwesome6 name="newspaper" size={12} color="#6B7280" />
          <Text style={styles.metaText}>{briefing.newsCount}条新闻</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default HistoryBriefingItem;

