import { View, Text, FlatList, ActivityIndicator } from 'react-native';
import { Card } from '@/components/Card';
import { memberService } from '@/services/api';
import { useState, useCallback } from 'react';
import { useFocusEffect } from 'expo-router';

export default function MemberListScreen() {
    const [members, setMembers] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchMembers = async () => {
        try {
            setLoading(true);
            const { data } = await memberService.getAll();
            setMembers(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useFocusEffect(
        useCallback(() => {
            fetchMembers();
        }, [])
    );

    const renderItem = ({ item }: { item: any }) => (
        <Card className="mb-3 border-l-4 border-l-purple-500">
            <View className="flex-row justify-between">
                <View>
                    <Text className="text-lg font-bold text-gray-800">{item.full_name}</Text>
                    <Text className="text-gray-500">@{item.username}</Text>
                </View>
                <View className="justify-center">
                    <Text className="bg-gray-200 px-2 py-1 rounded text-xs text-gray-600 capitalize">{item.role}</Text>
                </View>
            </View>
        </Card>
    );

    return (
        <View className="flex-1 bg-gray-50 p-4">
            <Text className="text-2xl font-bold mb-4 text-gray-800">รายชื่อสมาชิก ({members.length})</Text>
            {loading ? (
                <ActivityIndicator size="large" color="#dc2626" />
            ) : (
                <FlatList
                    data={members}
                    renderItem={renderItem}
                    keyExtractor={(item) => item.member_id.toString()}
                    ListEmptyComponent={<Text className="text-center text-gray-500 mt-10">ไม่พบสมาชิก</Text>}
                />
            )}
        </View>
    );
}
