

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Switch,
  Modal,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { FontAwesome6 } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import styles from './styles';

interface PushTime {
  id: string;
  time: string;
}

const PushSettingsScreen = () => {
  const router = useRouter();
  const [isPushEnabled, setIsPushEnabled] = useState(true);
  const [pushTimes, setPushTimes] = useState<PushTime[]>([
    { id: '1', time: '07:30' },
    { id: '2', time: '12:00' },
    { id: '3', time: '18:30' },
  ]);
  const [isTimePickerVisible, setIsTimePickerVisible] = useState(false);
  const [selectedHour, setSelectedHour] = useState('07');
  const [selectedMinute, setSelectedMinute] = useState('30');
  const MAX_TIMES = 5;

  // 生成小时选项
  const generateHourOptions = () => {
    const hours = [];
    for (let i = 0; i < 24; i++) {
      hours.push(i.toString().padStart(2, '0'));
    }
    return hours;
  };

  // 生成分钟选项（每15分钟）
  const generateMinuteOptions = () => {
    return ['00', '15', '30', '45'];
  };

  // 从本地存储加载设置
  const loadSettings = async () => {
    try {
      const pushEnabled = await AsyncStorage.getItem('@pushEnabled');
      const savedTimes = await AsyncStorage.getItem('@pushTimes');
      
      if (pushEnabled !== null) {
        setIsPushEnabled(JSON.parse(pushEnabled));
      }
      
      if (savedTimes !== null) {
        const parsedTimes = JSON.parse(savedTimes);
        setPushTimes(parsedTimes);
      }
    } catch (error) {
      console.error('加载推送设置失败:', error);
    }
  };

  // 保存推送总开关设置
  const savePushEnabled = async (enabled: boolean) => {
    try {
      await AsyncStorage.setItem('@pushEnabled', JSON.stringify(enabled));
    } catch (error) {
      console.error('保存推送开关失败:', error);
    }
  };

  // 保存推送时间设置
  const savePushTimes = async (times: PushTime[]) => {
    try {
      await AsyncStorage.setItem('@pushTimes', JSON.stringify(times));
    } catch (error) {
      console.error('保存推送时间失败:', error);
    }
  };

  // 处理返回按钮
  const handleBackPress = () => {
    if (router.canGoBack()) {
      router.back();
    }
  };

  // 处理推送总开关变化
  const handlePushToggle = (value: boolean) => {
    setIsPushEnabled(value);
    savePushEnabled(value);
  };

  // 处理删除推送时间
  const handleDeleteTime = (id: string) => {
    const updatedTimes = pushTimes.filter(time => time.id !== id);
    setPushTimes(updatedTimes);
    savePushTimes(updatedTimes);
  };

  // 处理添加推送时间
  const handleAddTime = () => {
    if (pushTimes.length >= MAX_TIMES) {
      Alert.alert('提示', '最多只能设置5个推送时段');
      return;
    }
    setIsTimePickerVisible(true);
  };

  // 确认添加时间
  const handleConfirmTime = () => {
    const newTime = `${selectedHour}:${selectedMinute}`;
    
    // 检查是否已存在
    if (pushTimes.some(time => time.time === newTime)) {
      Alert.alert('提示', '该时间已存在');
      return;
    }
    
    const newPushTime: PushTime = {
      id: Date.now().toString(),
      time: newTime,
    };
    
    const updatedTimes = [...pushTimes, newPushTime].sort((a, b) => 
      a.time.localeCompare(b.time)
    );
    
    setPushTimes(updatedTimes);
    savePushTimes(updatedTimes);
    setIsTimePickerVisible(false);
  };

  // 取消添加时间
  const handleCancelTime = () => {
    setIsTimePickerVisible(false);
  };

  // 渲染时间选择器
  const renderTimePicker = () => {
    const hourOptions = generateHourOptions();
    const minuteOptions = generateMinuteOptions();

    return (
      <Modal
        visible={isTimePickerVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={handleCancelTime}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.timePickerContainer}>
            <View style={styles.timePicker}>
              <Text style={styles.timePickerTitle}>选择推送时间</Text>
              
              <View style={styles.timeSelector}>
                <View style={styles.timeColumn}>
                  <Text style={styles.timeLabel}>小时</Text>
                  <ScrollView
                    style={styles.timeScrollView}
                    showsVerticalScrollIndicator={false}
                  >
                    {hourOptions.map((hour) => (
                      <TouchableOpacity
                        key={hour}
                        style={[
                          styles.timeOption,
                          selectedHour === hour && styles.timeOptionSelected
                        ]}
                        onPress={() => setSelectedHour(hour)}
                      >
                        <Text style={[
                          styles.timeOptionText,
                          selectedHour === hour && styles.timeOptionTextSelected
                        ]}>
                          {hour}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </ScrollView>
                </View>
                
                <Text style={styles.timeSeparator}>:</Text>
                
                <View style={styles.timeColumn}>
                  <Text style={styles.timeLabel}>分钟</Text>
                  <ScrollView
                    style={styles.timeScrollView}
                    showsVerticalScrollIndicator={false}
                  >
                    {minuteOptions.map((minute) => (
                      <TouchableOpacity
                        key={minute}
                        style={[
                          styles.timeOption,
                          selectedMinute === minute && styles.timeOptionSelected
                        ]}
                        onPress={() => setSelectedMinute(minute)}
                      >
                        <Text style={[
                          styles.timeOptionText,
                          selectedMinute === minute && styles.timeOptionTextSelected
                        ]}>
                          {minute}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </ScrollView>
                </View>
              </View>
              
              <View style={styles.timePickerButtons}>
                <TouchableOpacity
                  style={styles.cancelButton}
                  onPress={handleCancelTime}
                >
                  <Text style={styles.cancelButtonText}>取消</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.confirmButton}
                  onPress={handleConfirmTime}
                >
                  <Text style={styles.confirmButtonText}>确认</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      </Modal>
    );
  };

  useEffect(() => {
    loadSettings();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      {/* 顶部导航栏 */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBackPress}>
          <FontAwesome6 name="arrow-left" size={18} color="#2D2D2D" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>推送设置</Text>
        <View style={styles.headerPlaceholder} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* 推送总开关 */}
        <View style={styles.settingCard}>
          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <View style={styles.settingTitleRow}>
                <FontAwesome6 name="bell" size={16} color="#70533B" />
                <Text style={styles.settingTitle}>推送通知</Text>
              </View>
              <Text style={styles.settingDescription}>
                开启后将按设定时间推送每日简报
              </Text>
            </View>
            <Switch
              value={isPushEnabled}
              onValueChange={handlePushToggle}
              trackColor={{ false: '#ccc', true: '#70533B' }}
              thumbColor="#ffffff"
            />
          </View>
        </View>

        {/* 推送时段设置 */}
        <View style={styles.settingCard}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionTitleRow}>
              <FontAwesome6 name="clock" size={16} color="#70533B" />
              <Text style={styles.sectionTitle}>推送时段</Text>
            </View>
            <Text style={styles.timeCount}>{pushTimes.length}/{MAX_TIMES}</Text>
          </View>
          
          <View style={styles.timeList}>
            {pushTimes.length > 0 ? (
              pushTimes.map((timeItem) => (
                <View key={timeItem.id} style={styles.timeItem}>
                  <View style={styles.timeItemInfo}>
                    <FontAwesome6 name="clock" size={14} color="#70533B" />
                    <Text style={styles.timeText}>{timeItem.time}</Text>
                  </View>
                  <TouchableOpacity
                    style={styles.deleteButton}
                    onPress={() => handleDeleteTime(timeItem.id)}
                  >
                    <FontAwesome6 name="trash" size={14} color="#6B7280" />
                  </TouchableOpacity>
                </View>
              ))
            ) : (
              <View style={styles.emptyState}>
                <FontAwesome6 name="clock" size={48} color="#E5E7EB" />
                <Text style={styles.emptyStateText}>暂无推送时段</Text>
                <Text style={styles.emptyStateSubtext}>点击下方按钮添加推送时间</Text>
              </View>
            )}
          </View>
          
          <TouchableOpacity
            style={styles.addTimeButton}
            onPress={handleAddTime}
          >
            <FontAwesome6 name="plus" size={14} color="#6B7280" />
            <Text style={styles.addTimeButtonText}>添加推送时段</Text>
          </TouchableOpacity>
        </View>

        {/* 提示信息 */}
        <View style={styles.settingCard}>
          <View style={styles.tipsContainer}>
            <FontAwesome6 name="circle-info" size={18} color="#70533B" style={styles.tipsIcon} />
            <View style={styles.tipsContent}>
              <Text style={styles.tipsTitle}>推送说明</Text>
              <View style={styles.tipsList}>
                <Text style={styles.tipsItem}>• 最多可设置5个推送时段</Text>
                <Text style={styles.tipsItem}>• 推送时间将按24小时制显示</Text>
                <Text style={styles.tipsItem}>• 开启推送后，系统将在设定时间自动发送通知</Text>
                <Text style={styles.tipsItem}>• 您可以随时在此页面修改推送设置</Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* 时间选择器模态框 */}
      {renderTimePicker()}
    </SafeAreaView>
  );
};

export default PushSettingsScreen;

