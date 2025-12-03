

import React, { useEffect } from 'react';
import { View, Text } from 'react-native';
import { FontAwesome6 } from '@expo/vector-icons';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
  withDelay,
} from 'react-native-reanimated';
import styles from './styles';

interface AITypingIndicatorProps {
  aiAvatar: string;
  showNoteTip?: boolean;
}

const AITypingIndicator: React.FC<AITypingIndicatorProps> = ({
  aiAvatar,
  showNoteTip = false,
}) => {
  const dot1Scale = useSharedValue(0.8);
  const dot2Scale = useSharedValue(0.8);
  const dot3Scale = useSharedValue(0.8);

  useEffect(() => {
    const scaleAnimation = withRepeat(
      withSequence(
        withTiming(1.2, { duration: 750 }),
        withTiming(0.8, { duration: 750 })
      ),
      -1,
      false
    );

    dot1Scale.value = scaleAnimation;
    dot2Scale.value = withDelay(200, scaleAnimation);
    dot3Scale.value = withDelay(400, scaleAnimation);
  }, []);

  const dot1Style = useAnimatedStyle(() => ({
    transform: [{ scale: dot1Scale.value }],
  }));

  const dot2Style = useAnimatedStyle(() => ({
    transform: [{ scale: dot2Scale.value }],
  }));

  const dot3Style = useAnimatedStyle(() => ({
    transform: [{ scale: dot3Scale.value }],
  }));

  return (
    <View>
      <View style={styles.typingContainer}>
        <View style={styles.aiAvatar}>
          <FontAwesome6 name={aiAvatar} size={14} color="#FFFFFF" />
        </View>
        <View style={styles.typingBubble}>
          <View style={styles.dotsContainer}>
            <Animated.View style={[styles.dot, dot1Style]} />
            <Animated.View style={[styles.dot, dot2Style]} />
            <Animated.View style={[styles.dot, dot3Style]} />
          </View>
          <Text style={styles.typingText}>AI正在思考中...</Text>
        </View>
      </View>

      {showNoteTip && (
        <View style={styles.noteTipContainer}>
          <FontAwesome6 name="lightbulb" size={16} color="#70533B" />
          <Text style={styles.noteTipText}>
            正在结合您的笔记提供更个性化的回答...
          </Text>
        </View>
      )}
    </View>
  );
};

export default AITypingIndicator;

