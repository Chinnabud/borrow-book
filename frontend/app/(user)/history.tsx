import { View, Text, FlatList, ActivityIndicator } from 'react-native';
import { Card } from '@/components/Card';
import { borrowService } from '@/services/api';
import { useState, useCallback } from 'react';
import { useFocusEffect } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function HistoryScreen() {
    const [history, setHistory] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchHistory = async () => {
        try {
            setLoading(true);
            const userData = await AsyncStorage.getItem('user');
            if (!userData) return;
            const user = JSON.parse(userData);

            const { data } = await borrowService.getHistory(user.member_id || user.id);
            setHistory(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useFocusEffect(
        useCallback(() => {
            fetchHistory();
        }, [])
    );

    const renderItem = ({ item }: { item: any }) => {
        const isReturned = !!item.return_date;
        return (
            <Card className={`mb-3 border-l-4 ${isReturned ? 'border-l-gray-400' : 'border-l-blue-500'}`}>
                <View className="flex-row justify-between mb-1">
                    <Text className="text-lg font-bold text-gray-800 flex-1">{item.book.title}</Text>
                    <Text className={`font-bold ${isReturned ? 'text-gray-500' : 'text-blue-600'}`}>
                        {isReturned ? 'คืนแล้ว' : 'กำลังยืม'}
                    </Text>
                </View>
                <Text className="text-gray-500 text-sm">ยืมเมื่อ: {new Date(item.borrow_date).toLocaleDateString()}</Text>
                {isReturned && (
                    <Text className="text-gray-500 text-sm">คืนเมื่อ: {new Date(item.return_date).toLocaleDateString()}</Text>
                )}
            </Card>
        );
    };

    return (
        <View className="flex-1 bg-gray-50 p-4">
            <Text className="text-2xl font-bold mb-4 text-gray-800">ประวัติการยืม</Text>

            {loading && !history.length ? (
                <ActivityIndicator size="large" color="#2563eb" />
            ) : (
                <FlatList
                    data={history}
                    renderItem={renderItem}
                    keyExtractor={(item) => item.borrow_id.toString()}
                    contentContainerStyle={{ paddingBottom: 20 }}
                    ListEmptyComponent={<Text className="text-center text-gray-500 mt-10">ไม่พบประวัติการยืม</Text>}
                />
            )}
        </View>
    );
}
