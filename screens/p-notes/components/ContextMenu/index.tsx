

import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity, Modal, Dimensions } from 'react-native';
import { FontAwesome6 } from '@expo/vector-icons';
import { ContextMenuPosition } from '../../types';
import styles from './styles';

interface ContextMenuProps {
  visible: boolean;
  position: ContextMenuPosition;
  onEdit: () => void;
  onDelete: () => void;
  onClose: () => void;
}

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

const ContextMenu: React.FC<ContextMenuProps> = ({
  visible,
  position,
  onEdit,
  onDelete,
  onClose,
}) => {
  const menuWidth = 160;
  const menuHeight = 120;

  // 确保菜单不超出屏幕边界
  const adjustedPosition = {
    x: Math.min(position.x, screenWidth - menuWidth - 10),
    y: Math.min(position.y, screenHeight - menuHeight - 10),
  };

  const handleBackdropPress = () => {
    onClose();
  };

  return (
    <Modal
      transparent
      visible={visible}
      animationType="fade"
      onRequestClose={onClose}
    >
      <TouchableOpacity
        style={styles.backdrop}
        activeOpacity={1}
        onPress={handleBackdropPress}
      >
        <View
          style={[
            styles.menuContainer,
            {
              left: adjustedPosition.x,
              top: adjustedPosition.y,
            },
          ]}
        >
          <TouchableOpacity style={styles.menuItem} onPress={onEdit}>
            <FontAwesome6 name="pen-to-square" size={16} color="#70533B" />
            <Text style={styles.menuItemText}>编辑笔记</Text>
          </TouchableOpacity>

          <View style={styles.separator} />

          <TouchableOpacity style={styles.menuItem} onPress={onDelete}>
            <FontAwesome6 name="trash" size={16} color="#EF4444" />
            <Text style={styles.menuItemText}>删除笔记</Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    </Modal>
  );
};

export default ContextMenu;

