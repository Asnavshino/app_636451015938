

import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { FontAwesome6 } from '@expo/vector-icons';
import styles from './styles';

interface AIRoleInfo {
  name: string;
  description: string;
  avatar: string;
  noteAccess: boolean;
}

interface AIRoleCardProps {
  aiInfo: AIRoleInfo;
  onSwitchRole: () => void;
}

const AIRoleCard: React.FC<AIRoleCardProps> = ({ aiInfo, onSwitchRole }) => {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.leftSection}>
          <View style={styles.avatarContainer}>
            <FontAwesome6 name={aiInfo.avatar} size={24} color="#FFFFFF" />
          </View>
          
          <View style={styles.infoContainer}>
            <Text style={styles.aiName}>{aiInfo.name}</Text>
            <Text style={styles.aiDescription}>{aiInfo.description}</Text>
            
            <View style={styles.statusContainer}>
              <View style={styles.onlineStatus}>
                <View style={styles.onlineIndicator} />
                <Text style={styles.onlineText}>在线</Text>
              </View>
              
              <View style={styles.noteAccessStatus}>
                <FontAwesome6 name="book" size={10} color="#6B7280" />
                <Text style={styles.noteAccessText}>
                  {aiInfo.noteAccess ? '已授权笔记访问' : '未授权笔记访问'}
                </Text>
              </View>
            </View>
          </View>
        </View>
        
        <TouchableOpacity
          style={styles.switchButton}
          onPress={onSwitchRole}
          activeOpacity={0.8}
        >
          <Text style={styles.switchButtonText}>切换角色</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default AIRoleCard;

