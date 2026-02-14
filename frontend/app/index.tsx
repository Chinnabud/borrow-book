import { View, Text, TouchableOpacity, ImageBackground } from 'react-native';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function LandingScreen() {
    const router = useRouter();

    return (
        <View className="flex-1 bg-white items-center justify-center p-6">
            <StatusBar style="dark" />
            <View className="w-full max-w-sm items-center">
                <Text className="text-4xl font-bold text-blue-600 mb-2 text-center">ห้องสมุดดิจิทัล</Text>
                <Text className="text-gray-500 mb-12 text-center text-lg">ประตูสู่ความรู้ของคุณ</Text>

                <TouchableOpacity
                    className="w-full bg-blue-600 p-4 rounded-xl mb-4 shadow-lg active:bg-blue-700"
                    onPress={() => router.push('/(auth)/login')}
                >
                    <Text className="text-white text-center font-bold text-lg">เข้าสู่ระบบ (สมาชิก)</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    className="w-full bg-white border-2 border-blue-600 p-4 rounded-xl mb-4 shadow-sm active:bg-blue-50"
                    onPress={() => router.push('/(auth)/register')}
                >
                    <Text className="text-blue-600 text-center font-bold text-lg">สมัครสมาชิกใหม่</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    className="mt-8"
                    onPress={() => router.push('/(auth)/admin-login')}
                >
                    <Text className="text-gray-400 text-center font-medium">เข้าสู่ระบบ (ผู้ดูแลระบบ)</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}
