import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { TasksScreen } from '../../features/tasks/screens'
import { CategoriesScreen } from '../../features/categories/screens'
import { colors } from '../../shared/theme'

export type RootStackParamList = {
  Tasks: undefined
  Categories: undefined
}

const Stack = createNativeStackNavigator<RootStackParamList>()

const screenOptions = {
  headerStyle: { backgroundColor: colors.primary[900] },
  headerTintColor: colors.white,
  headerTitleStyle: { fontWeight: '600' as const },
  contentStyle: { backgroundColor: colors.neutral[50] },
}

export function RootNavigator() {
  return (
    <Stack.Navigator screenOptions={screenOptions}>
      <Stack.Screen name="Categories" component={CategoriesScreen} options={{ title: 'Categorías' }} />
      <Stack.Screen name="Tasks" component={TasksScreen} options={{ title: 'Tareas' }} />
    </Stack.Navigator>
  )
}
