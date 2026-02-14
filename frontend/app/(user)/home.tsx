import { View, Text, ScrollView, TouchableOpacity, RefreshControl } from 'react-native';
import { Card } from '@/components/Card';
import { useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { useFocusEffect as useNavFocus } from '@react-navigation/native'; // Correct import

export default function UserHomeScreen() {
    const router = useRouter();
    const [user, setUser] = useState<any>(null);

    useNavFocus(
        useCallback(() => {
            const loadUser = async () => {
                const userData = await AsyncStorage.getItem('user');
                if (userData) setUser(JSON.parse(userData));
            };
            loadUser();
        }, [])
    );

    return (
        <ScrollView className="flex-1 bg-gray-50 p-4">
            <View className="mb-6">
                <Text className="text-2xl font-bold text-gray-800">สวัสดี, {user?.full_name || 'ผู้อ่าน'}</Text>
                <Text className="text-gray-500">วันนี้คุณอยากอ่านอะไร?</Text>
            </View>

            <View className="flex-row flex-wrap justify-between">
                <TouchableOpacity
                    className="w-[48%] bg-blue-100 p-4 rounded-xl mb-4 h-32 justify-center items-center"
                    onPress={() => router.push('/(user)/booklist')}
                >
                    <Text className="text-blue-700 font-bold text-lg">รายการหนังสือ</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    className="w-[48%] bg-green-100 p-4 rounded-xl mb-4 h-32 justify-center items-center"
                    onPress={() => router.push('/(user)/borrow')}
                >
                    <Text className="text-green-700 font-bold text-lg">ยืมหนังสือ</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    className="w-[48%] bg-orange-100 p-4 rounded-xl mb-4 h-32 justify-center items-center"
                    onPress={() => router.push('/(user)/return')}
                >
                    <Text className="text-orange-700 font-bold text-lg">คืนหนังสือ</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    className="w-[48%] bg-purple-100 p-4 rounded-xl mb-4 h-32 justify-center items-center"
                    onPress={() => router.push('/(user)/history')}
                >
                    <Text className="text-purple-700 font-bold text-lg">ประวัติการยืม</Text>
                </TouchableOpacity>
            </View>

            <Card title="แนะนำ">
                <Text className="text-gray-600">ตรวจสอบหนังสือมาใหม่ล่าสุดในห้องสมุด!</Text>
            </Card>

            <TouchableOpacity
                className="mt-4 p-4 bg-red-50 rounded-lg border border-red-100"
                onPress={async () => {
                    await AsyncStorage.removeItem('token');
                    await AsyncStorage.removeItem('user');
                    router.replace('/');
                }}
            >
                <Text className="text-red-500 text-center font-medium">ออกจากระบบ</Text>
            </TouchableOpacity>
        </ScrollView>
    );
}
