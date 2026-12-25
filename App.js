import { useState, useEffect } from 'react';
import { View, TextInput, Button, FlatList, Text, Alert } from 'react-native';
import { initDb, loadTasks, insertTask, updateTask, deleteTask } from './src/db/tasksDb';
import TaskRow from './src/components/TaskRow';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [editing, setEditing] = useState(null);
  const [keyword, setKeyword] = useState('');
  const [ready, setReady] = useState(false);

  const run = async (action) => {
    try {
      await action();
      setTasks(await loadTasks());
    } catch (e) {
      Alert.alert('Lỗi cơ sở dữ liệu', e.message);
    }
  };

  useEffect(() => {
    run(async () => { await initDb(); setReady(true); });
  }, []);

  const save = () => {
    const text = title.trim();
    if (!text) return Alert.alert('Nhập tên công việc');
    run(async () => {
      if (editing) await updateTask(editing.id, text, tasks.find((t) => t.id === editing.id).completed);
      else await insertTask(text);
      setTitle('');
      setEditing(null);
    });
  };

  const remove = (task) =>
    Alert.alert('Xóa công việc?', task.title, [
      { text: 'Hủy' },
      { text: 'Xóa', onPress: () => run(async () => {
        await deleteTask(task.id);
        if (editing?.id === task.id) { setEditing(null); setTitle(''); }
      }) },
    ]);

  const result = tasks.filter((t) => t.title.toLowerCase().includes(keyword.trim().toLowerCase()));
  const input = { borderWidth: 1, borderColor: '#ccc', padding: 10, marginBottom: 8 };

  return (
    <View style={{ flex: 1, paddingTop: 50, paddingHorizontal: 16 }}>
      <TextInput style={input} placeholder="Tên công việc" value={title} onChangeText={setTitle} maxLength={100} />
      <Button title={editing ? 'Lưu sửa' : 'Thêm'} onPress={save} disabled={!ready} />
      <TextInput style={[input, { marginTop: 12 }]} placeholder="Tìm kiếm" value={keyword} onChangeText={setKeyword} />
      <FlatList
        data={result}
        keyExtractor={(item) => item.id.toString()}
        ListEmptyComponent={<Text>Không có công việc</Text>}
        renderItem={({ item }) => (
          <TaskRow
            task={item}
            onToggle={() => run(() => updateTask(item.id, item.title, item.completed ? 0 : 1))}
            onEdit={() => { setEditing(item); setTitle(item.title); }}
            onDelete={() => remove(item)}
          />
        )}
      />
    </View>
  );
}
