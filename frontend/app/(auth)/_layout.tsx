import { Stack } from 'expo-router';

export default function AuthLayout() {
    return (
        <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="login" options={{ title: 'Login' }} />
            <Stack.Screen name="register" options={{ title: 'Create Account' }} />
            <Stack.Screen name="admin-login" options={{ title: 'Admin Access' }} />
        </Stack>
    );
}
