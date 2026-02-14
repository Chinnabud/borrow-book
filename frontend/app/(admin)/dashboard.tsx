import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { Card } from '@/components/Card';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';

export default function AdminDashboard() {
    const router = useRouter();

    return (
        <ScrollView className="flex-1 bg-gray-50 p-4">
            <Card title="แผงควบคุมผู้ดูแลระบบ">
                <Text className="text-gray-600 mb-4">ยินดีต้อนรับ ผู้ดูแลระบบ จัดการห้องสมุดของคุณได้ที่นี่</Text>

                <View className="flex-row justify-between mb-4">
                    <View className="w-[48%] bg-blue-100 p-4 rounded-lg items-center">
                        <Text className="text-2xl font-bold text-blue-700">หนังสือ</Text>
                        <Text className="text-blue-600">จัดการแคตตาล็อก</Text>
                    </View>
                    <View className="w-[48%] bg-orange-100 p-4 rounded-lg items-center">
                        <Text className="text-2xl font-bold text-orange-700">ผู้ใช้</Text>
                        <Text className="text-orange-600">ดูสมาชิก</Text>
                    </View>
                </View>

                <TouchableOpacity
                    className="bg-red-50 border border-red-200 p-4 rounded-lg items-center mt-4"
                    onPress={async () => {
                        await AsyncStorage.removeItem('token');
                        await AsyncStorage.removeItem('user');
                        router.replace('/(auth)/admin-login');
                    }}
                >
                    <Text className="text-red-600 font-bold">ออกจากระบบ</Text>
                </TouchableOpacity>
            </Card>
        </ScrollView>
    );
}
