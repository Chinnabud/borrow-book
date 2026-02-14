import { Tabs } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';

export default function UserLayout() {
    return (
        <Tabs screenOptions={{
            tabBarActiveTintColor: '#2563eb',
            tabBarInactiveTintColor: '#9ca3af',
            tabBarStyle: { paddingBottom: 5, paddingTop: 5, height: 60 },
            tabBarLabelStyle: { fontSize: 12, marginBottom: 5 },
            headerShown: true,
            headerStyle: { backgroundColor: '#2563eb' },
            headerTintColor: '#fff',
        }}>
            <Tabs.Screen
                name="home"
                options={{
                    title: 'หน้าหลัก',
                    tabBarIcon: ({ color }) => <MaterialIcons name="home" size={24} color={color} />,
                }}
            />
            <Tabs.Screen
                name="booklist"
                options={{
                    title: 'หนังสือ',
                    tabBarIcon: ({ color }) => <MaterialIcons name="library-books" size={24} color={color} />,
                }}
            />
            <Tabs.Screen
                name="borrow"
                options={{
                    title: 'ยืม',
                    tabBarIcon: ({ color }) => <MaterialIcons name="add-box" size={24} color={color} />,
                }}
            />
            <Tabs.Screen
                name="return"
                options={{
                    title: 'คืน',
                    tabBarIcon: ({ color }) => <MaterialIcons name="keyboard-return" size={24} color={color} />,
                }}
            />
            <Tabs.Screen
                name="history"
                options={{
                    title: 'ประวัติ',
                    tabBarIcon: ({ color }) => <MaterialIcons name="history" size={24} color={color} />,
                }}
            />
        </Tabs>
    );
}
