import React from 'react';
import { View, Text, ViewProps } from 'react-native';

interface CardProps extends ViewProps {
    title?: string;
    footer?: React.ReactNode;
}

export const Card = ({ title, footer, children, className, ...props }: CardProps) => {
    return (
        <View
            className={`bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-4 ${className}`}
            {...props}
        >
            {title && (
                <View className="border-b border-gray-100 pb-2 mb-3">
                    <Text className="text-lg font-bold text-gray-800">{title}</Text>
                </View>
            )}
            <View>{children}</View>
            {footer && (
                <View className="border-t border-gray-100 pt-3 mt-3">
                    {footer}
                </View>
            )}
        </View>
    );
};
