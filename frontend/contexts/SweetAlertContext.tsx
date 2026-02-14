import React, { createContext, useContext, useState, useCallback } from 'react';
import { View, Text, Modal, TouchableOpacity, ActivityIndicator } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

type SweetAlertIcon = 'success' | 'error' | 'warning' | 'info' | 'question';

interface SweetAlertOptions {
    title?: string;
    text?: string;
    icon?: SweetAlertIcon;
    confirmButtonText?: string;
    showCancelButton?: boolean;
    cancelButtonText?: string;
    onConfirm?: () => void;
    onCancel?: () => void;
}

interface SweetAlertContextType {
    fire: (options: SweetAlertOptions) => Promise<boolean>;
    close: () => void;
}

const SweetAlertContext = createContext<SweetAlertContextType | undefined>(undefined);

export const SweetAlertProvider = ({ children }: { children: React.ReactNode }) => {
    const [visible, setVisible] = useState(false);
    const [options, setOptions] = useState<SweetAlertOptions>({});
    const [resolver, setResolver] = useState<((value: boolean) => void) | null>(null);

    const fire = useCallback((opts: SweetAlertOptions) => {
        setOptions({
            confirmButtonText: 'ตกลง',
            cancelButtonText: 'ยกเลิก',
            ...opts,
        });
        setVisible(true);
        return new Promise<boolean>((resolve) => {
            setResolver(() => resolve);
        });
    }, []);

    const close = useCallback(() => {
        setVisible(false);
        if (resolver) resolver(false);
        setResolver(null);
    }, [resolver]);

    const handleConfirm = () => {
        setVisible(false);
        if (options.onConfirm) options.onConfirm();
        if (resolver) resolver(true);
        setResolver(null);
    };

    const handleCancel = () => {
        setVisible(false);
        if (options.onCancel) options.onCancel();
        if (resolver) resolver(false);
        setResolver(null);
    };

    const getIcon = () => {
        switch (options.icon) {
            case 'success': return <MaterialIcons name="check-circle" size={60} color="#10b981" />; // green-500
            case 'error': return <MaterialIcons name="error" size={60} color="#ef4444" />; // red-500
            case 'warning': return <MaterialIcons name="warning" size={60} color="#f59e0b" />; // amber-500
            case 'info': return <MaterialIcons name="info" size={60} color="#3b82f6" />; // blue-500
            case 'question': return <MaterialIcons name="help" size={60} color="#6b7280" />; // gray-500
            default: return null;
        }
    };

    return (
        <SweetAlertContext.Provider value={{ fire, close }}>
            {children}
            <Modal visible={visible} transparent animationType="fade">
                <View className="flex-1 justify-center items-center bg-black/50 px-6">
                    <View className="bg-white w-full max-w-sm rounded-2xl p-6 items-center shadow-xl">
                        {options.icon && <View className="mb-4">{getIcon()}</View>}

                        {options.title && (
                            <Text className="text-xl font-bold text-gray-800 text-center mb-2">
                                {options.title}
                            </Text>
                        )}

                        {options.text && (
                            <Text className="text-gray-600 text-center mb-6 leading-5">
                                {options.text}
                            </Text>
                        )}

                        <View className="flex-row gap-3 w-full justify-center">
                            {options.showCancelButton && (
                                <TouchableOpacity
                                    onPress={handleCancel}
                                    className="flex-1 py-3 rounded-lg bg-gray-200"
                                >
                                    <Text className="text-gray-700 font-bold text-center">
                                        {options.cancelButtonText}
                                    </Text>
                                </TouchableOpacity>
                            )}

                            <TouchableOpacity
                                onPress={handleConfirm}
                                className={`flex-1 py-3 rounded-lg ${options.icon === 'error' ? 'bg-red-500' : 'bg-blue-600'}`}
                            >
                                <Text className="text-white font-bold text-center">
                                    {options.confirmButtonText}
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
        </SweetAlertContext.Provider>
    );
};

export const useSwal = () => {
    const context = useContext(SweetAlertContext);
    if (!context) throw new Error('useSwal must be used within a SweetAlertProvider');
    return context;
};
