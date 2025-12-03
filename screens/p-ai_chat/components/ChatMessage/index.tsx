

import React from 'react';
import { View, Text } from 'react-native';
import { FontAwesome6 } from '@expo/vector-icons';
import styles from './styles';

interface ChatMessageData {
  id: string;
  type: 'user' | 'ai';
  content: string;
  timestamp: string;
  credibility?: number;
}

interface ChatMessageProps {
  message: ChatMessageData;
  aiAvatar: string;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message, aiAvatar }) => {
  const renderUserMessage = () => (
    <View style={styles.userMessageContainer}>
      <View style={styles.userMessageBubble}>
        <Text style={styles.userMessageText}>{message.content}</Text>
        <Text style={styles.userMessageTimestamp}>{message.timestamp}</Text>
      </View>
      <View style={styles.userAvatar}>
        <FontAwesome6 name="user" size={14} color="#FFFFFF" />
      </View>
    </View>
  );

  const renderAIMessage = () => (
    <View style={styles.aiMessageContainer}>
      <View style={styles.aiAvatar}>
        <FontAwesome6 name={aiAvatar} size={14} color="#FFFFFF" />
      </View>
      <View style={styles.aiMessageContent}>
        <View style={styles.aiMessageBubble}>
          <Text style={styles.aiMessageText}>{message.content}</Text>
          <View style={styles.aiMessageFooter}>
            <View style={styles.credibilityContainer}>
              <View style={styles.credibilityBar}>
                <View
                  style={[
                    styles.credibilityFill,
                    { width: (message.credibility || 0) * 0.12 },
                  ]}
                />
              </View>
              <Text style={styles.credibilityText}>
                可信度 {message.credibility}%
              </Text>
            </View>
            <Text style={styles.aiMessageTimestamp}>{message.timestamp}</Text>
          </View>
        </View>
      </View>
    </View>
  );

  return message.type === 'user' ? renderUserMessage() : renderAIMessage();
};

export default ChatMessage;

