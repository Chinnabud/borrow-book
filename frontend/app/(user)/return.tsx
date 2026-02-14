import { View, Text, FlatList, ActivityIndicator } from 'react-native';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { borrowService } from '@/services/api';
import { useState, useCallback } from 'react';
import { useFocusEffect } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSwal } from '@/contexts/SweetAlertContext';

export default function ReturnScreen() {
    const { fire } = useSwal();
    const [borrowings, setBorrowings] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [returningId, setReturningId] = useState<number | null>(null);

    const fetchMyBorrowings = async () => {
        try {
            setLoading(true);
            const userData = await AsyncStorage.getItem('user');
            if (!userData) {
                fire({ title: 'ข้อผิดพลาด', text: 'ไม่พบข้อมูลผู้ใช้ กรุณาเข้าสู่ระบบใหม่', icon: 'error' });
                return;
            }
            const user = JSON.parse(userData);

            const { data } = await borrowService.getHistory(user.member_id || user.id);

            // Filter active borrowings (return_date is null)
            const active = data.filter((item: any) => !item.return_date);
            setBorrowings(active);
        } catch (error) {
            console.error(error);
            fire({ title: 'ข้อผิดพลาด', text: 'ไม่สามารถดึงข้อมูลการยืมได้', icon: 'error' });
        } finally {
            setLoading(false);
        }
    };

    useFocusEffect(
        useCallback(() => {
            fetchMyBorrowings();
        }, [])
    );

    const handleReturn = async (bookId: number) => {
        try {
            setReturningId(bookId);
            const userData = await AsyncStorage.getItem('user');
            if (!userData) return;
            const user = JSON.parse(userData);

            await borrowService.returnBook({
                member_id: user.member_id || user.id,
                book_id: bookId
            });

            await fire({ title: 'สำเร็จ', text: 'คืนหนังสือเรียบร้อยแล้ว!', icon: 'success' });
            fetchMyBorrowings(); // Refresh list
        } catch (error: any) {
            fire({ title: 'ข้อผิดพลาด', text: error.response?.data?.error || 'เกิดข้อผิดพลาดในการคืนหนังสือ', icon: 'error' });
        } finally {
            setReturningId(null);
        }
    };

    const renderItem = ({ item }: { item: any }) => (
        <Card className="mb-3 border-l-4 border-l-orange-500">
            <View className="mb-2">
                <Text className="text-lg font-bold text-gray-800">{item.book.title}</Text>
                <Text className="text-gray-500">ยืมเมื่อ: {new Date(item.borrow_date).toLocaleDateString()}</Text>
            </View>
            <Button
                title="คืนหนังสือ"
                onPress={() => handleReturn(item.book_id)}
                loading={returningId === item.book_id}
                variant="secondary"
                className="py-2"
            />
        </Card>
    );

    return (
        <View className="flex-1 bg-gray-50 p-4">
            <Text className="text-2xl font-bold mb-4 text-gray-800">คืนหนังสือ</Text>
            <Text className="text-gray-500 mb-4">หนังสือที่คุณกำลังยืมอยู่</Text>

            {loading && !borrowings.length ? (
                <ActivityIndicator size="large" color="#2563eb" />
            ) : (
                <FlatList
                    data={borrowings}
                    renderItem={renderItem}
                    keyExtractor={(item) => item.borrow_id.toString()}
                    contentContainerStyle={{ paddingBottom: 20 }}
                    ListEmptyComponent={<Text className="text-center text-gray-500 mt-10">คุณไม่มีหนังสือที่ต้องคืน</Text>}
                />
            )}
        </View>
    );
}
