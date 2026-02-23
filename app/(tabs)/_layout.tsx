import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';

export default function TabLayout() {
    return (
        <Tabs screenOptions={{
            tabBarActiveTintColor: '#FF3B30',
            tabBarInactiveTintColor: '#888',
            headerShown: true,
            headerTitle: "TerriFit",
            headerTitleAlign: 'center',
            headerStyle: { backgroundColor: '#000' },
            headerTintColor: '#FF3B30',
            headerTitleStyle: {
                fontWeight: 'bold',
                fontSize: 22,
            },
            tabBarStyle: {
                backgroundColor: '#000',
                borderTopColor: '#111',
            },
        }}>
            <Tabs.Screen
                name="home"
                options={{
                    tabBarLabel: 'Home',
                    tabBarIcon: ({ color, focused }) =>
                        <Ionicons
                            name="fitness"
                            size={focused ? 28 : 20}
                            color={color}
                        />,
                }}
            />
            <Tabs.Screen
                name="workouts"
                options={{
                    tabBarLabel: 'Workouts',
                    tabBarIcon: ({ color, focused }) =>
                        <Ionicons
                            name="walk"
                            size={focused ? 28 : 20}
                            color={color}
                        />,
                }}
            />
            <Tabs.Screen
                name="exercises"
                options={{
                    tabBarLabel: 'Exercises',
                    tabBarIcon: ({ color, focused }) =>
                        <Ionicons
                            name="basketball"
                            size={focused ? 28 : 20}
                            color={color}
                        />,
                }}
            />
            <Tabs.Screen
                name="profile"
                options={{
                    tabBarLabel: 'Profile',
                    tabBarIcon: ({ color, focused }) =>
                        <Ionicons
                            name="person"
                            size={focused ? 28 : 20}
                            color={color}
                        />,
                }}
            />
        </Tabs>
    );
}