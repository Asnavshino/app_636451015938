

import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { FontAwesome6 } from '@expo/vector-icons';
import styles from './styles';

interface SubscriptionAlertProps {
  onPress: () => void;
}

const SubscriptionAlert: React.FC<SubscriptionAlertProps> = ({ onPress }) => {
  return (
    <View style={styles.container}>
      <View style={styles.contentWrapper}>
        <FontAwesome6 name="bell" size={16} color="#D97706" />
        <View style={styles.textContainer}>
          <Text style={styles.title}>订阅提醒</Text>
          <Text style={styles.subtitle}>发现3条包含"美联储"的新闻</Text>
        </View>
      </View>
      <TouchableOpacity style={styles.actionButton} onPress={onPress}>
        <Text style={styles.actionButtonText}>查看</Text>
        <FontAwesome6 name="chevron-right" size={12} color="#D97706" />
      </TouchableOpacity>
    </View>
  );
};

export default SubscriptionAlert;

