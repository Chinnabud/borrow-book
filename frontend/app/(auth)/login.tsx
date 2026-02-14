import { useState } from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Button } from '@/components/Button';
import { Input } from '@/components/Input';
import { authService } from '@/services/api';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSwal } from '@/contexts/SweetAlertContext';

export default function LoginScreen() {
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

            if (data.user.role === 'admin') {
                fire({
                    title: 'เข้าถึงถูกปฏิเสธ',
                    text: 'กรุณาใช้หน้าเข้าสู่ระบบสำหรับแอดมิน',
                    icon: 'error'
                });
                setLoading(false);
                return;
            }

            await AsyncStorage.setItem('token', data.token);
            await AsyncStorage.setItem('user', JSON.stringify(data.user));

            router.replace('/(user)/home');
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
        <SafeAreaView className="flex-1 bg-white">
            <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', padding: 24 }}>
                <View className="items-center mb-8">
                    <Text className="text-3xl font-bold text-blue-600">ยินดีต้อนรับกลับ</Text>
                    <Text className="text-gray-500 mt-2">ลงชื่อเข้าใช้เพื่อดำเนินการต่อ</Text>
                </View>

                <Input
                    label="ชื่อผู้ใช้"
                    value={username}
                    onChangeText={setUsername}
                    autoCapitalize="none"
                    placeholder="กรอกชื่อผู้ใช้ของคุณ"
                />

                <Input
                    label="รหัสผ่าน"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                    placeholder="กรอกรหัสผ่านของคุณ"
                />

                <Button
                    title="เข้าสู่ระบบ"
                    onPress={handleLogin}
                    loading={loading}
                    className="mt-4"
                />

                <View className="flex-row justify-center mt-6">
                    <Text className="text-gray-600">ยังไม่มีบัญชี? </Text>
                    <TouchableOpacity onPress={() => router.push('/(auth)/register')}>
                        <Text className="text-blue-600 font-bold">สมัครสมาชิก</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
