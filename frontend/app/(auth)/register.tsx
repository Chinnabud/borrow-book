import { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Button } from '@/components/Button';
import { Input } from '@/components/Input';
import { authService } from '@/services/api';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSwal } from '@/contexts/SweetAlertContext';

export default function RegisterScreen() {
    const router = useRouter();
    const { fire } = useSwal();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [fullName, setFullName] = useState('');
    const [loading, setLoading] = useState(false);

    const handleRegister = async () => {
        if (!username || !password || !fullName) {
            fire({
                title: 'ข้อผิดพลาด',
                text: 'กรุณากรอกข้อมูลให้ครบทุกช่อง',
                icon: 'warning'
            });
            return;
        }

        setLoading(true);
        try {
            await authService.register({
                username,
                password,
                full_name: fullName,
                role: 'user'
            });

            await fire({
                title: 'สำเร็จ',
                text: 'สร้างบัญชีเรียบร้อยแล้ว กรุณาเข้าสู่ระบบ',
                icon: 'success'
            });
            router.replace('/(auth)/login');
        } catch (error: any) {
            fire({
                title: 'การสมัครสมาชิกล้มเหลว',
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
                    <Text className="text-3xl font-bold text-blue-600">สร้างบัญชีใหม่</Text>
                    <Text className="text-gray-500 mt-2">เข้าร่วมสังคมแห่งการเรียนรู้กับเรา</Text>
                </View>

                <Input
                    label="ชื่อ-นามสกุล"
                    value={fullName}
                    onChangeText={setFullName}
                    placeholder="สมชาย ใจดี"
                />

                <Input
                    label="ชื่อผู้ใช้"
                    value={username}
                    onChangeText={setUsername}
                    autoCapitalize="none"
                    placeholder="somchai123"
                />

                <Input
                    label="รหัสผ่าน"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                    placeholder="ตั้งรหัสผ่านที่คาดเดายาก"
                />

                <Button
                    title="สมัครสมาชิก"
                    onPress={handleRegister}
                    loading={loading}
                    className="mt-4"
                />

                <View className="flex-row justify-center mt-6">
                    <Text className="text-gray-600">มีบัญชีอยู่แล้ว? </Text>
                    <TouchableOpacity onPress={() => router.replace('/(auth)/login')}>
                        <Text className="text-blue-600 font-bold">เข้าสู่ระบบ</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
