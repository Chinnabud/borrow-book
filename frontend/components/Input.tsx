import React from 'react';
import { TextInput, View, Text, TextInputProps } from 'react-native';

interface InputProps extends TextInputProps {
    label?: string;
    error?: string;
}

export const Input = ({ label, error, className, ...props }: InputProps) => {
    return (
        <View className="mb-4">
            {label && <Text className="text-gray-700 mb-2 font-medium">{label}</Text>}
            <TextInput
                className={`border border-gray-300 rounded-lg p-3 bg-white focus:border-blue-500 ${error ? 'border-red-500' : ''} ${className}`}
                placeholderTextColor="#9ca3af"
                {...props}
            />
            {error && <Text className="text-red-500 text-sm mt-1">{error}</Text>}
        </View>
    );
};
