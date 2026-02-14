import { View, Text, FlatList, ActivityIndicator, Image } from 'react-native';
import { Card } from '@/components/Card';
import { bookService } from '@/services/api';
import { useEffect, useState, useCallback } from 'react';
import { useFocusEffect } from 'expo-router';

export default function BookListScreen() {
    const [books, setBooks] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchBooks = async () => {
        try {
            setLoading(true);
            const { data } = await bookService.getAll();
            setBooks(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useFocusEffect(
        useCallback(() => {
            fetchBooks();
        }, [])
    );

    const renderItem = ({ item }: { item: any }) => (
        <Card className="mb-3 border-l-4 border-l-blue-500">
            <View className="flex-row justify-between items-center">
                <View className="flex-1">
                    <Text className="text-lg font-bold text-gray-800">{item.title}</Text>
                    <Text className="text-gray-500">โดย {item.author}</Text>
                </View>
                <View className={`px-2 py-1 rounded-full ${item.status === 'available' ? 'bg-green-100' : 'bg-red-100'}`}>
                    <Text className={`text-xs font-bold ${item.status === 'available' ? 'text-green-700' : 'text-red-700'}`}>
                        {item.status === 'available' ? 'ว่าง' : 'ถูกยืม'}
                    </Text>
                </View>
            </View>
        </Card>
    );

    return (
        <View className="flex-1 bg-gray-50 p-4">
            <Text className="text-2xl font-bold mb-4 text-gray-800">รายการหนังสือในห้องสมุด</Text>
            {loading ? (
                <ActivityIndicator size="large" color="#2563eb" />
            ) : (
                <FlatList
                    data={books}
                    renderItem={renderItem}
                    keyExtractor={(item) => item.book_id.toString()}
                    contentContainerStyle={{ paddingBottom: 20 }}
                    ListEmptyComponent={<Text className="text-center text-gray-500 mt-10">ไม่พบหนังสือ</Text>}
                />
            )}
        </View>
    );
}
