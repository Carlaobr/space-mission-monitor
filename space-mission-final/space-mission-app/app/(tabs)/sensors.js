import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useMission } from '../../context/MissionContext';

function SensorRow({ icon, name, value, unit, min, max, criticalHigh, criticalLow }) {
  const pct = ((value - min) / (max - min)) * 100;
  const isCritical = (criticalHigh && value > criticalHigh) || (criticalLow && value < criticalLow);
  const color = isCritical ? '#ff1744' : '#00e676';
  const status = isCritical ? '⚠️ CRÍTICO' : '✅ NORMAL';

  return (
    <View style={styles.sensorRow}>
      <View style={styles.sensorHeader}>
        <Text style={styles.sensorIcon}>{icon}</Text>
        <View style={styles.sensorInfo}>
          <Text style={styles.sensorName}>{name}</Text>
          <Text style={[styles.sensorStatus, { color }]}>{status}</Text>
        </View>
        <Text style={[styles.sensorValue, { color }]}>
          {value}<Text style={styles.sensorUnit}> {unit}</Text>
        </Text>
      </View>
      <View style={styles.barBg}>
        <View style={[styles.barFill, { width: `${Math.min(Math.max(pct, 2), 100)}%`, backgroundColor: color }]} />
      </View>
      <View style={styles.sensorRange}>
        <Text style={styles.rangeText}>{min} {unit}</Text>
        <Text style={styles.rangeText}>{max} {unit}</Text>
      </View>
    </View>
  );
}

export default function Sensors() {
  const { sensors } = useMission();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.header}>📡 PAINEL DE SENSORES</Text>
      <Text style={styles.subtitle}>Monitoramento em tempo real</Text>

      <Text style={styles.section}>🌡️ AMBIENTAIS</Text>
      <SensorRow icon="🌡️" name="Temperatura" value={sensors.temperature} unit="°C" min={-20} max={60} criticalHigh={35} criticalLow={-5} />
      <SensorRow icon="🫧" name="Pressão Atmosférica" value={sensors.pressure} unit="hPa" min={900} max={1100} criticalHigh={1050} criticalLow={950} />
      <SensorRow icon="💨" name="Nível de Oxigênio" value={sensors.oxygen} unit="%" min={70} max={100} criticalLow={92} />
      <SensorRow icon="☢️" name="Radiação" value={sensors.radiation} unit="Sv" min={0} max={5} criticalHigh={4} />

      <Text style={styles.section}>⚡ ENERGIA & PROPULSÃO</Text>
      <SensorRow icon="⚡" name="Nível de Energia" value={sensors.energy} unit="%" min={0} max={100} criticalLow={65} />
      <SensorRow icon="🛢️" name="Combustível" value={sensors.fuel} unit="%" min={0} max={100} criticalLow={60} />

      <Text style={styles.section}>🛸 NAVEGAÇÃO</Text>
      <SensorRow icon="📡" name="Sinal de Comunicação" value={sensors.communication} unit="%" min={0} max={100} criticalLow={80} />
      <SensorRow icon="🌍" name="Estabilidade Orbital" value={sensors.orbital} unit="%" min={0} max={100} criticalLow={85} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#070714' },
  content: { padding: 16, paddingBottom: 30 },
  header: { fontSize: 18, fontWeight: 'bold', color: '#4fc3f7', textAlign: 'center', marginBottom: 2 },
  subtitle: { color: '#3a3a8a', textAlign: 'center', fontSize: 12, marginBottom: 20 },
  section: { color: '#4fc3f7', fontSize: 12, fontWeight: 'bold', letterSpacing: 1, marginBottom: 10, marginTop: 8 },
  sensorRow: { backgroundColor: '#0d0d2b', borderRadius: 10, padding: 12, marginBottom: 10, borderWidth: 1, borderColor: '#1a1a4e' },
  sensorHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  sensorIcon: { fontSize: 22, marginRight: 10 },
  sensorInfo: { flex: 1 },
  sensorName: { color: '#fff', fontSize: 13, fontWeight: '600' },
  sensorStatus: { fontSize: 11, marginTop: 2 },
  sensorValue: { fontSize: 18, fontWeight: 'bold' },
  sensorUnit: { fontSize: 12, fontWeight: 'normal', color: '#7a7aaa' },
  barBg: { height: 5, backgroundColor: '#1a1a4e', borderRadius: 3, overflow: 'hidden' },
  barFill: { height: '100%', borderRadius: 3 },
  sensorRange: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 4 },
  rangeText: { color: '#3a3a6a', fontSize: 9 },
});
