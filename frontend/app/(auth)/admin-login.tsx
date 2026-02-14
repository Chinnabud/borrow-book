import { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { Button } from '@/components/Button';
import { Input } from '@/components/Input';
import { authService } from '@/services/api';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSwal } from '@/contexts/SweetAlertContext';

export default function AdminLoginScreen() {
    const router = useRouter();
    const { fire } = useSwal();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const handleLogin = async () => {
        if (!username || !password) {
            fire({
                title: 'ข้อผิดพลาด',
                text: 'กรุณากรอกชื่อผู้ใช้และรหัสผ่าน',
                icon: 'warning'
            });
            return;
        }

        setLoading(true);
        try {
            const { data } = await authService.login({ username, password });

            if (data.user.role !== 'admin') {
                fire({
                    title: 'เข้าถึงถูกปฏิเสธ',
                    text: 'พื้นที่นี้สำหรับผู้ดูแลระบบเท่านั้น',
                    icon: 'error'
                });
                setLoading(false);
                return;
            }

            await AsyncStorage.setItem('token', data.token);
            await AsyncStorage.setItem('user', JSON.stringify(data.user));

            router.replace('/(admin)/dashboard');
        } catch (error: any) {
            fire({
                title: 'เข้าสู่ระบบไม่สำเร็จ',
                text: error.response?.data?.error || 'เกิดข้อผิดพลาดบางอย่าง',
                icon: 'error'
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <SafeAreaView className="flex-1 bg-gray-50">
            <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', padding: 24 }}>
                <View className="items-center mb-8">
                    <Text className="text-3xl font-bold text-red-600">Admin Portal</Text>
                    <Text className="text-gray-500 mt-2">พื้นที่สำหรับผู้ดูแลระบบ</Text>
                </View>

                <Input
                    label="ชื่อผู้ใช้แอดมิน"
                    value={username}
                    onChangeText={setUsername}
                    autoCapitalize="none"
                    placeholder="admin"
                />

                <Input
                    label="รหัสผ่าน"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                    placeholder="********"
                />

                <Button
                    title="เข้าสู่ระบบ"
                    onPress={handleLogin}
                    loading={loading}
                    variant="danger"
                    className="mt-4"
                />

                <View className="flex-row justify-center mt-6">
                    <TouchableOpacity onPress={() => router.back()}>
                        <Text className="text-gray-500 text-sm">ยกเลิก</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
