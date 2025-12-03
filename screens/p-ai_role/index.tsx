

import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Modal, TextInput, Alert, Platform, } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { FontAwesome6 } from '@expo/vector-icons';
import styles from './styles';

interface RoleData {
  id: string;
  name: string;
  description: string;
  personality?: string;
  type: 'system' | 'custom';
  icon: string;
  iconColor: string;
  isSelected?: boolean;
}

const AIRoleScreen = () => {
  const router = useRouter();
  const [currentTab, setCurrentTab] = useState<'system' | 'custom'>('system');
  const [selectedRoleId, setSelectedRoleId] = useState('system-1');
  const [customRoles, setCustomRoles] = useState<RoleData[]>([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingRoleId, setEditingRoleId] = useState<string | null>(null);
  const [roleName, setRoleName] = useState('');
  const [roleDescription, setRoleDescription] = useState('');
  const [rolePersonality, setRolePersonality] = useState('');

  const systemRoles: RoleData[] = [
    {
      id: 'system-1',
      name: '政经分析师',
      description: '专业的政治经济分析专家，提供深度的政策解读和市场分析',
      type: 'system',
      icon: 'chart-line',
      iconColor: '#70533B',
      isSelected: selectedRoleId === 'system-1',
    },
    {
      id: 'system-2',
      name: '投资顾问',
      description: '专注于投资策略和市场机会分析，为投资决策提供专业建议',
      type: 'system',
      icon: 'coins',
      iconColor: '#16A34A',
      isSelected: selectedRoleId === 'system-2',
    },
    {
      id: 'system-3',
      name: '政策研究员',
      description: '深入分析政策法规变化，评估政策对各行业的影响',
      type: 'system',
      icon: 'file-lines',
      iconColor: '#2563EB',
      isSelected: selectedRoleId === 'system-3',
    },
    {
      id: 'system-4',
      name: '地缘政治专家',
      description: '专注于国际关系和地缘政治风险分析',
      type: 'system',
      icon: 'globe',
      iconColor: '#9333EA',
      isSelected: selectedRoleId === 'system-4',
    },
  ];

  const handleBackPress = () => {
    if (router.canGoBack()) {
      router.back();
    }
  };

  const handleTabPress = (tab: 'system' | 'custom') => {
    setCurrentTab(tab);
  };

  const handleRoleSelect = (roleId: string) => {
    setSelectedRoleId(roleId);
  };

  const handleCreateRolePress = () => {
    setEditingRoleId(null);
    setRoleName('');
    setRoleDescription('');
    setRolePersonality('');
    setIsModalVisible(true);
  };

  const handleEditRolePress = (roleId: string) => {
    const role = customRoles.find(r => r.id === roleId);
    if (role) {
      setEditingRoleId(roleId);
      setRoleName(role.name);
      setRoleDescription(role.description);
      setRolePersonality(role.personality || '');
      setIsModalVisible(true);
    }
  };

  const handleSaveRole = () => {
    if (!roleName.trim() || !roleDescription.trim()) {
      Alert.alert('提示', '请填写必填字段');
      return;
    }

    if (editingRoleId) {
      // 编辑现有角色
      setCustomRoles(prev =>
        prev.map(role =>
          role.id === editingRoleId
            ? {
                ...role,
                name: roleName.trim(),
                description: roleDescription.trim(),
                personality: rolePersonality.trim(),
              }
            : role
        )
      );
    } else {
      // 创建新角色
      const newRole: RoleData = {
        id: `custom-${Date.now()}`,
        name: roleName.trim(),
        description: roleDescription.trim(),
        personality: rolePersonality.trim(),
        type: 'custom',
        icon: 'user-tie',
        iconColor: '#EA580C',
      };
      setCustomRoles(prev => [...prev, newRole]);
    }

    setIsModalVisible(false);
    Alert.alert('成功', '角色保存成功');
  };

  const handleCloseModal = () => {
    setIsModalVisible(false);
    setEditingRoleId(null);
    setRoleName('');
    setRoleDescription('');
    setRolePersonality('');
  };

  const renderRoleCard = (role: RoleData) => {
    const isSelected = selectedRoleId === role.id;
    const isCurrentUsing = role.id === 'system-1';

    return (
      <TouchableOpacity
        key={role.id}
        style={[styles.roleCard, isSelected && styles.roleCardSelected]}
        onPress={() => handleRoleSelect(role.id)}
        activeOpacity={0.7}
      >
        <View style={styles.roleCardContent}>
          <View style={[styles.roleIcon, { backgroundColor: role.iconColor }]}>
            <FontAwesome6 name={role.icon} size={18} color="#FFFFFF" />
          </View>
          <View style={styles.roleInfo}>
            <View style={styles.roleHeader}>
              <Text style={styles.roleName}>{role.name}</Text>
              <View style={styles.roleActions}>
                {role.type === 'custom' && (
                  <TouchableOpacity
                    style={styles.editButton}
                    onPress={() => handleEditRolePress(role.id)}
                    activeOpacity={0.7}
                  >
                    <FontAwesome6 name="pen" size={14} color="#6B7280" />
                  </TouchableOpacity>
                )}
                <View style={[styles.checkbox, isSelected && styles.checkboxSelected]}>
                  {isSelected && (
                    <FontAwesome6 name="check" size={12} color="#70533B" />
                  )}
                </View>
              </View>
            </View>
            <Text style={styles.roleDescription}>{role.description}</Text>
            <View style={styles.roleTags}>
              <View style={[styles.roleTag, role.type === 'custom' && styles.customRoleTag]}>
                <Text style={[styles.roleTagText, role.type === 'custom' && styles.customRoleTagText]}>
                  {role.type === 'system' ? '系统角色' : '自定义角色'}
                </Text>
              </View>
              {isCurrentUsing && (
                <Text style={styles.currentUsingText}>当前使用</Text>
              )}
            </View>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <FontAwesome6 name="user-plus" size={48} color="#6B7280" />
      <Text style={styles.emptyStateTitle}>暂无自定义角色</Text>
      <Text style={styles.emptyStateDescription}>
        创建专属于您的AI角色，定制个性化的问答体验
      </Text>
      <TouchableOpacity
        style={styles.createRoleButton}
        onPress={handleCreateRolePress}
        activeOpacity={0.8}
      >
        <Text style={styles.createRoleButtonText}>创建自定义角色</Text>
      </TouchableOpacity>
    </View>
  );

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
        <Text style={styles.headerTitle}>AI角色管理</Text>
        <View style={styles.headerPlaceholder} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* 标签页切换 */}
        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[styles.tab, currentTab === 'system' && styles.tabActive]}
            onPress={() => handleTabPress('system')}
            activeOpacity={0.8}
          >
            <Text style={[styles.tabText, currentTab === 'system' && styles.tabTextActive]}>
              系统角色
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, currentTab === 'custom' && styles.tabActive]}
            onPress={() => handleTabPress('custom')}
            activeOpacity={0.8}
          >
            <Text style={[styles.tabText, currentTab === 'custom' && styles.tabTextActive]}>
              我的角色
            </Text>
          </TouchableOpacity>
        </View>

        {/* 角色列表 */}
        <View style={styles.roleList}>
          {currentTab === 'system'
            ? systemRoles.map(renderRoleCard)
            : customRoles.length > 0
            ? customRoles.map(renderRoleCard)
            : renderEmptyState()}
        </View>
      </ScrollView>

      {/* 创建角色按钮 */}
      <View style={styles.createRoleContainer}>
        <TouchableOpacity
          style={styles.createRoleButtonBottom}
          onPress={handleCreateRolePress}
          activeOpacity={0.8}
        >
          <FontAwesome6 name="plus" size={16} color="#FFFFFF" style={styles.createRoleIcon} />
          <Text style={styles.createRoleButtonBottomText}>创建自定义角色</Text>
        </TouchableOpacity>
      </View>

      {/* 创建/编辑角色模态框 */}
      <Modal
        visible={isModalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={handleCloseModal}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>
                {editingRoleId ? '编辑角色' : '创建自定义角色'}
              </Text>
              <TouchableOpacity
                style={styles.closeButton}
                onPress={handleCloseModal}
                activeOpacity={0.7}
              >
                <FontAwesome6 name="xmark" size={18} color="#6B7280" />
              </TouchableOpacity>
            </View>

            <View style={styles.formContainer}>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>角色名称</Text>
                <TextInput
                  style={styles.textInput}
                  value={roleName}
                  onChangeText={setRoleName}
                  placeholder="请输入角色名称"
                  placeholderTextColor="#9CA3AF"
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>角色描述</Text>
                <TextInput
                  style={[styles.textInput, styles.textArea]}
                  value={roleDescription}
                  onChangeText={setRoleDescription}
                  placeholder="请描述这个角色的专业领域和特点"
                  placeholderTextColor="#9CA3AF"
                  multiline={true}
                  numberOfLines={3}
                  textAlignVertical="top"
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>性格设定</Text>
                <TextInput
                  style={[styles.textInput, styles.textArea]}
                  value={rolePersonality}
                  onChangeText={setRolePersonality}
                  placeholder="请描述这个角色的性格特点，如：专业严谨、温和耐心等"
                  placeholderTextColor="#9CA3AF"
                  multiline={true}
                  numberOfLines={3}
                  textAlignVertical="top"
                />
              </View>

              <View style={styles.buttonContainer}>
                <TouchableOpacity
                  style={styles.cancelButton}
                  onPress={handleCloseModal}
                  activeOpacity={0.8}
                >
                  <Text style={styles.cancelButtonText}>取消</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.saveButton}
                  onPress={handleSaveRole}
                  activeOpacity={0.8}
                >
                  <Text style={styles.saveButtonText}>保存</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default AIRoleScreen;

