import { useState } from 'react'
import { FlatList, Text, TextInput, Pressable, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import type { RootStackParamList } from '../../../../core/navigation/RootNavigator'
import { useTasks } from '../../hooks/useTasks'
import { TaskItem } from '../../components/TaskItem'
import { styles } from './styles'

export function TasksScreen() {
  const { tasks, loading, onToggleTask, onAddTask } = useTasks()
  const [draft, setDraft] = useState('')
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>()

  if (loading) {
    return <Text style={styles.loadingText}>Cargando tareas...</Text>
  }

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.header}>Mis tareas</Text>
        <Pressable onPress={() => navigation.navigate('Categories')}>
          <Text style={styles.link}>Ver categorías →</Text>
        </Pressable>
      </View>
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Nueva tarea"
          value={draft}
          onChangeText={setDraft}
        />
        <Pressable
          style={styles.addButton}
          onPress={() => {
            onAddTask(draft)
            setDraft('')
          }}
        >
          <Text style={styles.addButtonText}>Agregar</Text>
        </Pressable>
      </View>
      <FlatList
        data={tasks}
        keyExtractor={(task) => String(task.id)}
        renderItem={({ item }) => <TaskItem task={item} onToggle={onToggleTask} />}
      />
    </View>
  )
}
