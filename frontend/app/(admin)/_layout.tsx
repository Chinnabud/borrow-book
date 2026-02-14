import { Tabs } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';

export default function AdminLayout() {
    return (
        <Tabs screenOptions={{
            tabBarActiveTintColor: '#dc2626',
            tabBarInactiveTintColor: '#9ca3af',
            tabBarStyle: { paddingBottom: 5, paddingTop: 5, height: 60 },
            headerShown: true,
            headerStyle: { backgroundColor: '#dc2626' },
            headerTintColor: '#fff',
        }}>
            <Tabs.Screen
                name="dashboard"
                options={{
                    title: 'แผงควบคุม',
                    tabBarIcon: ({ color }) => <MaterialIcons name="dashboard" size={24} color={color} />,
                }}
            />
            <Tabs.Screen
                name="members"
                options={{
                    title: 'สมาชิก',
                    tabBarIcon: ({ color }) => <MaterialIcons name="people" size={24} color={color} />,
                }}
            />
            <Tabs.Screen
                name="books"
                options={{
                    title: 'หนังสือ',
                    tabBarIcon: ({ color }) => <MaterialIcons name="library-books" size={24} color={color} />,
                }}
            />
            <Tabs.Screen
                name="borrowed"
                options={{
                    title: 'การยืม',
                    tabBarIcon: ({ color }) => <MaterialIcons name="assignment-late" size={24} color={color} />,
                }}
            />
        </Tabs>
    );
}
