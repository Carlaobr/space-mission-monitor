import { Tabs } from 'expo-router';
import { View, Text, StyleSheet } from 'react-native';
import { useMission } from '../../context/MissionContext';

function TabIcon({ label, emoji, focused }) {
  return (
    <View style={[styles.iconContainer, focused && styles.iconFocused]}>
      <Text style={styles.emoji}>{emoji}</Text>
      <Text style={[styles.label, focused && styles.labelFocused]}>{label}</Text>
    </View>
  );
}

function AlertsIcon({ focused }) {
  const { criticalCount } = useMission();
  return (
    <View style={[styles.iconContainer, focused && styles.iconFocused]}>
      <View>
        <Text style={styles.emoji}>🚨</Text>
        {criticalCount > 0 && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{criticalCount > 9 ? '9+' : criticalCount}</Text>
          </View>
        )}
      </View>
      <Text style={[styles.label, focused && styles.labelFocused]}>Alertas</Text>
    </View>
  );
}

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarShowLabel: false,
      }}
    >
      <Tabs.Screen
        name="dashboard"
        options={{
          tabBarIcon: ({ focused }) => <TabIcon label="Dashboard" emoji="🛸" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="sensors"
        options={{
          tabBarIcon: ({ focused }) => <TabIcon label="Sensores" emoji="📡" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="alerts"
        options={{
          tabBarIcon: ({ focused }) => <AlertsIcon focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="mission"
        options={{
          tabBarIcon: ({ focused }) => <TabIcon label="Missão" emoji="🚀" focused={focused} />,
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: '#0d0d2b',
    borderTopColor: '#1a1a4e',
    borderTopWidth: 1,
    height: 70,
    paddingBottom: 8,
  },
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 6,
    opacity: 0.5,
  },
  iconFocused: {
    opacity: 1,
  },
  emoji: {
    fontSize: 22,
    textAlign: 'center',
  },
  label: {
    fontSize: 10,
    color: '#7a7aaa',
    marginTop: 2,
  },
  labelFocused: {
    color: '#4fc3f7',
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -8,
    backgroundColor: '#ff1744',
    borderRadius: 8,
    minWidth: 16,
    height: 16,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  badgeText: {
    color: '#fff',
    fontSize: 9,
    fontWeight: 'bold',
  },
});
