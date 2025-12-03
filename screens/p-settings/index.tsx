

import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { FontAwesome6 } from '@expo/vector-icons';
import styles from './styles';

const SettingsScreen = () => {
  const router = useRouter();

  const handleBackPress = () => {
    if (router.canGoBack()) {
      router.back();
    }
  };

  const handlePushSettingsPress = () => {
    router.push('/p-push_settings');
  };

  const handleContentPrefPress = () => {
    router.push('/p-content_pref');
  };

  const handleAISettingsPress = () => {
    router.push('/p-ai_role');
  };

  const handleSourceManagePress = () => {
    router.push('/p-source_manage');
  };

  const handleHistoryPress = () => {
    router.push('/p-history');
  };

  const handleNotesPress = () => {
    router.push('/p-notes');
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* 顶部导航栏 */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton} 
          onPress={handleBackPress}
          activeOpacity={0.7}
        >
          <FontAwesome6 name="arrow-left" size={18} color="#2D2D2D" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>设置</Text>
        <View style={styles.headerPlaceholder} />
      </View>

      {/* 主要内容区域 */}
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* 推送设置 */}
        <View style={styles.settingsSection}>
          <TouchableOpacity 
            style={styles.settingItem} 
            onPress={handlePushSettingsPress}
            activeOpacity={0.7}
          >
            <View style={styles.settingItemContent}>
              <View style={styles.settingIconContainer}>
                <FontAwesome6 name="bell" size={18} color="#70533B" />
              </View>
              <View style={styles.settingTextContainer}>
                <Text style={styles.settingTitle}>推送设置</Text>
                <Text style={styles.settingSubtitle}>管理每日简报推送时间</Text>
              </View>
            </View>
            <FontAwesome6 name="chevron-right" size={14} color="#6B7280" />
          </TouchableOpacity>
        </View>

        {/* 内容偏好 */}
        <View style={styles.settingsSection}>
          <TouchableOpacity 
            style={styles.settingItem} 
            onPress={handleContentPrefPress}
            activeOpacity={0.7}
          >
            <View style={styles.settingItemContent}>
              <View style={styles.settingIconContainer}>
                <FontAwesome6 name="heart" size={18} color="#70533B" />
              </View>
              <View style={styles.settingTextContainer}>
                <Text style={styles.settingTitle}>内容偏好</Text>
                <Text style={styles.settingSubtitle}>选择感兴趣的新闻领域</Text>
              </View>
            </View>
            <FontAwesome6 name="chevron-right" size={14} color="#6B7280" />
          </TouchableOpacity>
        </View>

        {/* AI设置 */}
        <View style={styles.settingsSection}>
          <TouchableOpacity 
            style={styles.settingItem} 
            onPress={handleAISettingsPress}
            activeOpacity={0.7}
          >
            <View style={styles.settingItemContent}>
              <View style={styles.settingIconContainer}>
                <FontAwesome6 name="robot" size={18} color="#70533B" />
              </View>
              <View style={styles.settingTextContainer}>
                <Text style={styles.settingTitle}>AI设置</Text>
                <Text style={styles.settingSubtitle}>管理AI角色和模型</Text>
              </View>
            </View>
            <FontAwesome6 name="chevron-right" size={14} color="#6B7280" />
          </TouchableOpacity>
        </View>

        {/* 信息来源管理 */}
        <View style={styles.settingsSection}>
          <TouchableOpacity 
            style={styles.settingItem} 
            onPress={handleSourceManagePress}
            activeOpacity={0.7}
          >
            <View style={styles.settingItemContent}>
              <View style={styles.settingIconContainer}>
                <FontAwesome6 name="rss" size={18} color="#70533B" />
              </View>
              <View style={styles.settingTextContainer}>
                <Text style={styles.settingTitle}>信息来源管理</Text>
                <Text style={styles.settingSubtitle}>管理新闻信息来源</Text>
              </View>
            </View>
            <FontAwesome6 name="chevron-right" size={14} color="#6B7280" />
          </TouchableOpacity>
        </View>

        {/* 历史记录 */}
        <View style={styles.settingsSection}>
          <TouchableOpacity 
            style={styles.settingItem} 
            onPress={handleHistoryPress}
            activeOpacity={0.7}
          >
            <View style={styles.settingItemContent}>
              <View style={styles.settingIconContainer}>
                <FontAwesome6 name="clock-rotate-left" size={18} color="#70533B" />
              </View>
              <View style={styles.settingTextContainer}>
                <Text style={styles.settingTitle}>历史记录</Text>
                <Text style={styles.settingSubtitle}>查看过往简报</Text>
              </View>
            </View>
            <FontAwesome6 name="chevron-right" size={14} color="#6B7280" />
          </TouchableOpacity>
        </View>

        {/* 我的笔记 */}
        <View style={styles.settingsSection}>
          <TouchableOpacity 
            style={styles.settingItem} 
            onPress={handleNotesPress}
            activeOpacity={0.7}
          >
            <View style={styles.settingItemContent}>
              <View style={styles.settingIconContainer}>
                <FontAwesome6 name="note-sticky" size={18} color="#70533B" />
              </View>
              <View style={styles.settingTextContainer}>
                <Text style={styles.settingTitle}>我的笔记</Text>
                <Text style={styles.settingSubtitle}>查看和管理笔记</Text>
              </View>
            </View>
            <FontAwesome6 name="chevron-right" size={14} color="#6B7280" />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default SettingsScreen;

