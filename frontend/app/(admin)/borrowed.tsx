import { View, Text, FlatList, ActivityIndicator } from 'react-native';
import { Card } from '@/components/Card';
import { borrowService } from '@/services/api';
import { useState, useCallback } from 'react';
import { useFocusEffect } from 'expo-router';

export default function BorrowedListScreen() {
    const [borrowedBooks, setBorrowedBooks] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchBorrowedBooks = async () => {
        try {
            setLoading(true);
            const { data } = await borrowService.getHistory(null as any); // Fetch all history
            // Filter for active borrowings only
            const active = data.filter((item: any) => !item.return_date);
            setBorrowedBooks(active);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useFocusEffect(
        useCallback(() => {
            fetchBorrowedBooks();
        }, [])
    );

    const renderItem = ({ item }: { item: any }) => (
        <Card className="mb-3 border-l-4 border-l-orange-500">
            <View>
                <Text className="text-lg font-bold text-gray-800">{item.book.title}</Text>
                <Text className="text-gray-600 mb-1">ยืมโดย: <Text className="font-bold">{item.member.full_name}</Text> ({item.member.username})</Text>
                <Text className="text-gray-500 text-sm">วันที่ยืม: {new Date(item.borrow_date).toLocaleDateString()}</Text>
            </View>
        </Card>
    );

    return (
        <View className="flex-1 bg-gray-50 p-4">
            <Text className="text-2xl font-bold mb-4 text-gray-800">หนังสือที่กำลังถูกยืม</Text>
            {loading ? (
                <ActivityIndicator size="large" color="#dc2626" />
            ) : (
                <FlatList
                    data={borrowedBooks}
                    renderItem={renderItem}
                    keyExtractor={(item) => item.borrow_id.toString()}
                    ListEmptyComponent={<Text className="text-center text-gray-500 mt-10">ไม่มีหนังสือที่ถูกยืมในขณะนี้</Text>}
                />
            )}
        </View>
    );
}
