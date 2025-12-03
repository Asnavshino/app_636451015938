

import React, { useState, useRef, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform, Alert, RefreshControl, } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { FontAwesome6 } from '@expo/vector-icons';
import styles from './styles';
import AITypingIndicator from './components/AITypingIndicator';
import ChatMessage from './components/ChatMessage';
import AIRoleCard from './components/AIRoleCard';

interface ChatMessageData {
  id: string;
  type: 'user' | 'ai';
  content: string;
  timestamp: string;
  credibility?: number;
}

interface AIRoleInfo {
  name: string;
  description: string;
  avatar: string;
  noteAccess: boolean;
}

const AIChatScreen: React.FC = () => {
  const router = useRouter();
  const params = useLocalSearchParams();
  const scrollViewRef = useRef<ScrollView>(null);
  const textInputRef = useRef<TextInput>(null);

  const [chatHistory, setChatHistory] = useState<ChatMessageData[]>([]);
  const [inputText, setInputText] = useState('');
  const [isAITyping, setIsAITyping] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [currentAI, setCurrentAI] = useState<AIRoleInfo>({
    name: '政经分析师',
    description: '专业的全球政经分析专家，为您提供深度洞察',
    avatar: 'robot',
    noteAccess: true,
  });

  const welcomeMessage: ChatMessageData = {
    id: 'welcome',
    type: 'ai',
    content: '您好！我是您的专属政经分析师。我可以为您解读全球政经动态、分析政策影响，或者回答任何相关问题。您可以直接提问，或者告诉我您感兴趣的领域。',
    timestamp: '刚刚',
    credibility: 85,
  };

  useEffect(() => {
    // 如果有传入的问题参数，自动提问
    if (params.question && typeof params.question === 'string') {
      const question = decodeURIComponent(params.question);
      setTimeout(() => {
        handleSendMessage(question);
      }, 500);
    }
  }, [params.question]);

  const handleBackPress = () => {
    if (router.canGoBack()) {
      router.back();
    }
  };

  const handleClearChat = () => {
    if (chatHistory.length > 0) {
      Alert.alert(
        '确认清空',
        '确定要清空当前对话吗？',
        [
          { text: '取消', style: 'cancel' },
          {
            text: '确定',
            style: 'destructive',
            onPress: () => setChatHistory([]),
          },
        ]
      );
    }
  };

  const handleSwitchRole = () => {
    router.push('/p-ai_role');
  };

  const handleSendMessage = (message?: string) => {
    const finalMessage = message || inputText.trim();
    if (!finalMessage) return;

    // 添加用户消息
    const userMessage: ChatMessageData = {
      id: Date.now().toString(),
      type: 'user',
      content: finalMessage,
      timestamp: new Date().toLocaleTimeString('zh-CN', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    setChatHistory(prev => [...prev, userMessage]);

    // 清空输入框并失去焦点
    setInputText('');
    textInputRef.current?.blur();

    // 显示AI思考指示器
    setIsAITyping(true);

    // 滚动到底部
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 100);

    // 模拟AI回答
    setTimeout(() => {
      setIsAITyping(false);
      
      const responses = [
        {
          content: '感谢您的问题。根据最新的数据分析，当前全球政经形势呈现以下几个主要特点：首先，主要经济体货币政策分化明显；其次，地缘政治风险持续影响市场情绪；第三，绿色转型成为各国政策重点。我建议您关注美联储的下一步政策动向以及中国经济复苏的具体数据。',
          credibility: 92,
        },
        {
          content: '关于您提到的问题，我需要从多个角度进行分析。从短期来看，市场可能会受到情绪面的影响出现波动；但从长期投资价值的角度，某些优质资产仍然具备配置价值。建议您结合自身的风险承受能力和投资周期来制定策略。',
          credibility: 88,
        },
        {
          content: '根据您的问题和过往笔记中提到的关注点，我认为这个政策变化对您关注的科技行业可能产生以下影响：一方面，监管加强可能会增加合规成本；另一方面，规范的市场环境也有利于优质企业的长期发展。建议关注龙头企业的应对策略。',
          credibility: 95,
        },
      ];

      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      const aiMessage: ChatMessageData = {
        id: (Date.now() + 1).toString(),
        type: 'ai',
        content: randomResponse.content,
        timestamp: new Date().toLocaleTimeString('zh-CN', {
          hour: '2-digit',
          minute: '2-digit',
        }),
        credibility: randomResponse.credibility,
      };

      setChatHistory(prev => [...prev, aiMessage]);

      // 再次滚动到底部显示AI回复
      setTimeout(() => {
        scrollViewRef.current?.scrollToEnd({ animated: true });
      }, 100);
    }, 2000 + Math.random() * 1000);
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    // 模拟刷新延迟
    setTimeout(() => {
      setIsRefreshing(false);
    }, 1000);
  };

  const handleAttachPress = () => {
    console.log('需要调用第三方接口实现文件上传功能');
  };

  const renderChatContent = () => {
    const content = [];

    // 添加欢迎消息
    content.push(
      <ChatMessage
        key={welcomeMessage.id}
        message={welcomeMessage}
        aiAvatar={currentAI.avatar}
      />
    );

    // 添加对话历史
    chatHistory.forEach(message => {
      content.push(
        <ChatMessage
          key={message.id}
          message={message}
          aiAvatar={currentAI.avatar}
        />
      );
    });

    // 添加AI正在思考指示器
    if (isAITyping) {
      content.push(
        <AITypingIndicator
          key="typing"
          aiAvatar={currentAI.avatar}
          showNoteTip={currentAI.noteAccess}
        />
      );
    }

    return content;
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.keyboardAvoidingView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        {/* 顶部导航栏 */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={handleBackPress}
            activeOpacity={0.7}
          >
            <FontAwesome6 name="arrow-left" size={18} color="#2D2D2D" />
          </TouchableOpacity>
          
          <Text style={styles.headerTitle}>AI问答</Text>
          
          <TouchableOpacity
            style={styles.clearButton}
            onPress={handleClearChat}
            activeOpacity={0.7}
          >
            <FontAwesome6 name="trash-can" size={18} color="#6B7280" />
          </TouchableOpacity>
        </View>

        {/* AI角色信息区域 */}
        <View style={styles.aiRoleSection}>
          <AIRoleCard
            aiInfo={currentAI}
            onSwitchRole={handleSwitchRole}
          />
        </View>

        {/* 对话区域 */}
        <ScrollView
          ref={scrollViewRef}
          style={styles.chatContent}
          contentContainerStyle={styles.chatContentContainer}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={isRefreshing}
              onRefresh={handleRefresh}
              tintColor="#70533B"
            />
          }
        >
          {renderChatContent()}
        </ScrollView>

        {/* 底部输入区域 */}
        <View style={styles.bottomInput}>
          <View style={styles.inputWrapper}>
            <View style={styles.textInputContainer}>
              <TextInput
                ref={textInputRef}
                style={styles.textInput}
                placeholder="请输入您的问题..."
                placeholderTextColor="#9CA3AF"
                value={inputText}
                onChangeText={setInputText}
                multiline
                maxLength={500}
                onSubmitEditing={() => handleSendMessage()}
                blurOnSubmit={false}
              />
              <TouchableOpacity
                style={styles.attachButton}
                onPress={handleAttachPress}
                activeOpacity={0.7}
              >
                <FontAwesome6 name="paperclip" size={16} color="#6B7280" />
              </TouchableOpacity>
            </View>
            
            <TouchableOpacity
              style={styles.sendButton}
              onPress={() => handleSendMessage()}
              activeOpacity={0.8}
            >
              <FontAwesome6 name="paper-plane" size={16} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default AIChatScreen;

