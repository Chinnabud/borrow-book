import { View, Text, FlatList, ActivityIndicator } from 'react-native';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { bookService, borrowService } from '@/services/api';
import { useState, useCallback } from 'react';
import { useFocusEffect } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSwal } from '@/contexts/SweetAlertContext';

export default function BorrowScreen() {
    const { fire } = useSwal();
    const [books, setBooks] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [borrowingId, setBorrowingId] = useState<number | null>(null);

    const fetchAvailableBooks = async () => {
        try {
            setLoading(true);
            const { data } = await bookService.getAll();
            // Filter only available books
            setBooks(data.filter((b: any) => b.status === 'available'));
        } catch (error) {
            console.error(error);
            fire({ title: 'ข้อผิดพลาด', text: 'ไม่สามารถดึงข้อมูลหนังสือได้', icon: 'error' });
        } finally {
            setLoading(false);
        }
    };

    useFocusEffect(
        useCallback(() => {
            fetchAvailableBooks();
        }, [])
    );

    const handleBorrow = async (bookId: number) => {
        try {
            setBorrowingId(bookId);
            const userData = await AsyncStorage.getItem('user');
            if (!userData) {
                fire({ title: 'ข้อผิดพลาด', text: 'ไม่พบข้อมูลผู้ใช้ กรุณาเข้าสู่ระบบใหม่', icon: 'error' });
                return;
            }
            const user = JSON.parse(userData);

            await borrowService.borrow({
                member_id: user.member_id || user.id, // Handle different id fields if needed
                book_id: bookId
            });

            await fire({ title: 'สำเร็จ', text: 'ยืมหนังสือเรียบร้อยแล้ว!', icon: 'success' });
            fetchAvailableBooks(); // Refresh list
        } catch (error: any) {
            fire({ title: 'ข้อผิดพลาด', text: error.response?.data?.error || 'เกิดข้อผิดพลาดในการยืมหนังสือ', icon: 'error' });
        } finally {
            setBorrowingId(null);
        }
    };

    const renderItem = ({ item }: { item: any }) => (
        <Card className="mb-3 border-l-4 border-l-green-500">
            <View className="flex-row justify-between items-center mb-2">
                <View className="flex-1 pr-2">
                    <Text className="text-lg font-bold text-gray-800">{item.title}</Text>
                    <Text className="text-gray-500">โดย {item.author}</Text>
                </View>
            </View>
            <Button
                title="ยืมหนังสือ"
                onPress={() => handleBorrow(item.book_id)}
                loading={borrowingId === item.book_id}
                variant="primary"
                className="py-2"
            />
        </Card>
    );

    return (
        <View className="flex-1 bg-gray-50 p-4">
            <Text className="text-2xl font-bold mb-4 text-gray-800">ยืมหนังสือ</Text>
            <Text className="text-gray-500 mb-4">เลือกหนังสือที่ต้องการยืมจากรายการที่มีอยู่</Text>

            {loading && !books.length ? (
                <ActivityIndicator size="large" color="#2563eb" />
            ) : (
                <FlatList
                    data={books}
                    renderItem={renderItem}
                    keyExtractor={(item) => item.book_id.toString()}
                    contentContainerStyle={{ paddingBottom: 20 }}
                    ListEmptyComponent={<Text className="text-center text-gray-500 mt-10">ไม่มีหนังสือว่างให้ยืมในขณะนี้</Text>}
                />
            )}
        </View>
    );
}
