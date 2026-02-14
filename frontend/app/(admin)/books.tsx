import { useState, useCallback } from 'react';
import { View, Text, FlatList, ActivityIndicator, TouchableOpacity, Modal } from 'react-native';
import { Button } from '@/components/Button';
import { Input } from '@/components/Input';
import { Card } from '@/components/Card';
import { bookService } from '@/services/api';
import { useFocusEffect } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { useSwal } from '@/contexts/SweetAlertContext';

export default function BooksScreen() {
    const { fire } = useSwal();
    const [books, setBooks] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [showAddModal, setShowAddModal] = useState(false);

    // Form state
    const [title, setTitle] = useState('');
    const [author, setAuthor] = useState('');
    const [adding, setAdding] = useState(false);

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

    const handleAddBook = async () => {
        if (!title || !author) {
            fire({
                title: 'ข้อผิดพลาด',
                text: 'กรุณากรอกชื่อหนังสือและชื่อผู้แต่ง',
                icon: 'warning'
            });
            return;
        }

        setAdding(true);
        try {
            await bookService.create({ title, author });
            await fire({
                title: 'สำเร็จ',
                text: 'เพิ่มหนังสือเรียบร้อยแล้ว',
                icon: 'success'
            });
            setTitle('');
            setAuthor('');
            setShowAddModal(false);
            fetchBooks();
        } catch (error: any) {
            fire({
                title: 'ข้อผิดพลาด',
                text: error.response?.data?.error || 'ไม่สามารถเพิ่มหนังสือได้',
                icon: 'error'
            });
        } finally {
            setAdding(false);
        }
    };

    const handleDeleteBook = async (id: number) => {
        fire({
            title: 'ลบหนังสือ?',
            text: 'คุณแน่ใจหรือไม่ที่จะลบหนังสือเล่มนี้?',
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'ใช่, ลบเลย',
            cancelButtonText: 'ยกเลิก',
            onConfirm: async () => {
                try {
                    await bookService.delete(id);
                    fire({ title: 'ลบสำเร็จ!', text: 'หนังสือถูกลบแล้ว', icon: 'success' });
                    fetchBooks();
                } catch (error) {
                    fire({ title: 'ข้อผิดพลาด', text: 'ไม่สามารถลบหนังสือได้', icon: 'error' });
                }
            }
        });
    };

    const renderItem = ({ item }: { item: any }) => (
        <Card className="mb-3 border-l-4 border-l-red-500">
            <View className="flex-row justify-between items-center">
                <View className="flex-1">
                    <Text className="text-lg font-bold text-gray-800">{item.title}</Text>
                    <Text className="text-gray-500">โดย {item.author}</Text>
                    <Text className={`text-xs mt-1 ${item.status === 'available' ? 'text-green-600' : 'text-red-500'}`}>
                        {item.status === 'available' ? 'ว่าง' : 'ถูกยืม'}
                    </Text>
                </View>
                <TouchableOpacity
                    onPress={() => handleDeleteBook(item.book_id)}
                    className="p-2 bg-red-100 rounded-full"
                >
                    <MaterialIcons name="delete" size={24} color="#dc2626" />
                </TouchableOpacity>
            </View>
        </Card>
    );

    return (
        <View className="flex-1 bg-gray-50 p-4">
            <View className="flex-row justify-between items-center mb-4">
                <Text className="text-2xl font-bold text-gray-800">รายการหนังสือ</Text>
                <TouchableOpacity
                    onPress={() => setShowAddModal(true)}
                    className="flex-row items-center bg-red-600 px-4 py-2 rounded-lg"
                >
                    <MaterialIcons name="add" size={20} color="white" />
                    <Text className="text-white font-bold ml-1">เพิ่มใหม่</Text>
                </TouchableOpacity>
            </View>

            {loading && !books.length ? (
                <ActivityIndicator size="large" color="#dc2626" />
            ) : (
                <FlatList
                    data={books}
                    renderItem={renderItem}
                    keyExtractor={(item) => item.book_id.toString()}
                    ListEmptyComponent={<Text className="text-center text-gray-500 mt-10">ไม่พบหนังสือ</Text>}
                    contentContainerStyle={{ paddingBottom: 20 }}
                />
            )}

            {/* Add Book Modal */}
            <Modal visible={showAddModal} animationType="slide" transparent>
                <View className="flex-1 justify-end bg-black/50">
                    <View className="bg-white rounded-t-3xl p-6">
                        <View className="flex-row justify-between items-center mb-6">
                            <Text className="text-2xl font-bold text-gray-800">เพิ่มหนังสือใหม่</Text>
                            <TouchableOpacity onPress={() => setShowAddModal(false)}>
                                <MaterialIcons name="close" size={24} color="#6b7280" />
                            </TouchableOpacity>
                        </View>

                        <Input
                            label="ชื่อหนังสือ"
                            value={title}
                            onChangeText={setTitle}
                            placeholder="เช่น แฮร์รี่ พอตเตอร์"
                        />

                        <Input
                            label="ผู้แต่ง"
                            value={author}
                            onChangeText={setAuthor}
                            placeholder="เช่น เจ.เค. โรว์ลิง"
                        />

                        <Button
                            title="บันทึก"
                            onPress={handleAddBook}
                            loading={adding}
                            variant="primary"
                            className="mt-4 bg-red-600 mb-6"
                        />
                    </View>
                </View>
            </Modal>
        </View>
    );
}
