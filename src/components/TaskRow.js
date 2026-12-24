import { View, Text, Button, Pressable } from 'react-native';

export default function TaskRow({ task, onToggle, onEdit, onDelete }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 8, gap: 8 }}>
      <Pressable style={{ flex: 1 }} onPress={onToggle}>
        <Text style={{ fontSize: 18, textDecorationLine: task.completed ? 'line-through' : 'none' }}>
          {task.title}
        </Text>
      </Pressable>
      <Button title="Sửa" onPress={onEdit} />
      <Button title="Xóa" color="red" onPress={onDelete} />
    </View>
  );
}