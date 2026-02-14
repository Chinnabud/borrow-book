import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator, TouchableOpacityProps } from 'react-native';

interface ButtonProps extends TouchableOpacityProps {
    title: string;
    loading?: boolean;
    variant?: 'primary' | 'secondary' | 'danger' | 'outline';
}

export const Button = ({ title, loading, variant = 'primary', className, ...props }: ButtonProps) => {
    const getVariantStyle = () => {
        switch (variant) {
            case 'secondary':
                return 'bg-gray-500';
            case 'danger':
                return 'bg-red-500';
            case 'outline':
                return 'bg-transparent border border-blue-500';
            default:
                return 'bg-blue-600';
        }
    };

    const getTextStyle = () => {
        if (variant === 'outline') return 'text-blue-500';
        return 'text-white';
    };

    return (
        <TouchableOpacity
            className={`${getVariantStyle()} p-4 rounded-lg items-center justify-center active:opacity-80 ${props.disabled ? 'opacity-50' : ''} ${className}`}
            disabled={loading || props.disabled}
            {...props}
        >
            {loading ? (
                <ActivityIndicator color={variant === 'outline' ? '#3b82f6' : 'white'} />
            ) : (
                <Text className={`${getTextStyle()} font-bold text-lg`}>{title}</Text>
            )}
        </TouchableOpacity>
    );
};
