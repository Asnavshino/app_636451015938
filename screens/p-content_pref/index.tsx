

import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { FontAwesome6 } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import PreferenceItem from './components/PreferenceItem';
import styles from './styles';

interface PreferenceData {
  id: string;
  title: string;
  description: string;
  isSelected: boolean;
}

const ContentPreferenceScreen = () => {
  const router = useRouter();
  const [preferences, setPreferences] = useState<PreferenceData[]>([
    {
      id: 'finance',
      title: '财经',
      description: '股票、债券、基金、货币政策等',
      isSelected: true,
    },
    {
      id: 'politics',
      title: '政治',
      description: '政府政策、选举、政治事件等',
      isSelected: true,
    },
    {
      id: 'macro-policy',
      title: '宏观政策',
      description: '财政政策、产业政策、区域发展等',
      isSelected: true,
    },
    {
      id: 'regulation',
      title: '监管',
      description: '金融监管、行业监管、合规要求等',
      isSelected: false,
    },
    {
      id: 'tech-regulation',
      title: '科技监管',
      description: '数据隐私、AI监管、互联网政策等',
      isSelected: true,
    },
    {
      id: 'geopolitics',
      title: '地缘事件',
      description: '国际关系、区域冲突、贸易争端等',
      isSelected: false,
    },
  ]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadUserPreferences();
  }, []);

  const loadUserPreferences = async () => {
    try {
      setIsLoading(true);
      const savedPreferences = await AsyncStorage.getItem('@contentPreferences');
      if (savedPreferences) {
        const parsedPreferences = JSON.parse(savedPreferences);
        const updatedPreferences = preferences.map(preference => ({
          ...preference,
          isSelected: parsedPreferences[preference.id] !== undefined 
            ? parsedPreferences[preference.id] 
            : preference.isSelected,
        }));
        setPreferences(updatedPreferences);
      }
    } catch (error) {
      console.error('加载偏好设置失败:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const saveUserPreferences = async (newPreferences: PreferenceData[]) => {
    try {
      const preferencesObject = newPreferences.reduce((acc, preference) => {
        acc[preference.id] = preference.isSelected;
        return acc;
      }, {} as Record<string, boolean>);
      
      await AsyncStorage.setItem('@contentPreferences', JSON.stringify(preferencesObject));
      showSaveSuccess();
    } catch (error) {
      console.error('保存偏好设置失败:', error);
      Alert.alert('错误', '保存失败，请重试');
    }
  };

  const handlePreferenceToggle = (preferenceId: string) => {
    const updatedPreferences = preferences.map(preference =>
      preference.id === preferenceId
        ? { ...preference, isSelected: !preference.isSelected }
        : preference
    );
    setPreferences(updatedPreferences);
    saveUserPreferences(updatedPreferences);
  };

  const handleBackPress = () => {
    if (router.canGoBack()) {
      router.back();
    }
  };

  const showSaveSuccess = () => {
    Alert.alert('成功', '偏好设置已保存', [{ text: '确定' }]);
  };

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>加载中...</Text>
        </View>
      </SafeAreaView>
    );
  }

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
        <Text style={styles.headerTitle}>内容偏好</Text>
        <View style={styles.headerPlaceholder} />
      </View>

      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* 新闻领域偏好设置 */}
        <View style={styles.preferenceCard}>
          <View style={styles.sectionTitleContainer}>
            <FontAwesome6 name="sliders" size={16} color="#70533B" />
            <Text style={styles.sectionTitle}>新闻领域偏好</Text>
          </View>
          
          <View style={styles.preferencesContent}>
            {preferences.map((preference) => (
              <PreferenceItem
                key={preference.id}
                title={preference.title}
                description={preference.description}
                isSelected={preference.isSelected}
                onToggle={() => handlePreferenceToggle(preference.id)}
              />
            ))}
          </View>
        </View>

        {/* 偏好说明 */}
        <View style={styles.infoCard}>
          <View style={styles.infoContent}>
            <FontAwesome6 name="circle-info" size={18} color="#70533B" style={styles.infoIcon} />
            <View style={styles.infoTextContainer}>
              <Text style={styles.infoTitle}>偏好设置说明</Text>
              <Text style={styles.infoDescription}>
                选择您感兴趣的新闻领域后，系统将优先为您推送相关内容，并在每日简报中重点展示。您可以随时在此页面调整您的偏好设置。
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ContentPreferenceScreen;

