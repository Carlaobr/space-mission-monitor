import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useMission } from '../../context/MissionContext';

function GaugeBar({ value, max = 100, colorOk = '#00e676', colorWarn = '#ffea00', colorCrit = '#ff1744', warnAt = 30, critAt = 15 }) {
  const pct = Math.min(Math.max(value, 0), max) / max;
  const color = pct * 100 <= critAt ? colorCrit : pct * 100 <= warnAt ? colorWarn : colorOk;
  return (
    <View style={styles.barBg}>
      <View style={[styles.barFill, { width: `${pct * 100}%`, backgroundColor: color }]} />
    </View>
  );
}

function Card({ title, value, unit, icon, sub }) {
  return (
    <View style={styles.card}>
      <Text style={styles.cardIcon}>{icon}</Text>
      <Text style={styles.cardTitle}>{title}</Text>
      <Text style={styles.cardValue}>{value}<Text style={styles.cardUnit}> {unit}</Text></Text>
      {sub && <Text style={styles.cardSub}>{sub}</Text>}
    </View>
  );
}

export default function Dashboard() {
  const { sensors, mission, alerts } = useMission();
  const criticals = alerts.filter(a => a.type === 'CRÍTICO').length;
  const warnings = alerts.filter(a => a.type === 'AVISO').length;
  const status = criticals > 0 ? '🔴 CRÍTICO' : warnings > 0 ? '🟡 ATENÇÃO' : '🟢 NORMAL';

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.header}>🛸 SPACE MISSION MONITOR</Text>
      {mission.name ? (
        <Text style={styles.missionName}>Missão: {mission.name}</Text>
      ) : (
        <Text style={styles.missionName}>Nenhuma missão configurada</Text>
      )}
      <Text style={styles.statusBadge}>{status}</Text>

      <Text style={styles.sectionTitle}>⚡ ENERGIA & SISTEMAS</Text>
      <View style={styles.row}>
        <View style={styles.halfCard}>
          <Text style={styles.halfLabel}>Energia</Text>
          <Text style={styles.halfValue}>{sensors.energy}%</Text>
          <GaugeBar value={sensors.energy} />
        </View>
        <View style={styles.halfCard}>
          <Text style={styles.halfLabel}>Combustível</Text>
          <Text style={styles.halfValue}>{sensors.fuel}%</Text>
          <GaugeBar value={sensors.fuel} />
        </View>
      </View>

      <Text style={styles.sectionTitle}>📡 COMUNICAÇÃO & ORBITAL</Text>
      <View style={styles.row}>
        <View style={styles.halfCard}>
          <Text style={styles.halfLabel}>Comunicação</Text>
          <Text style={styles.halfValue}>{sensors.communication}%</Text>
          <GaugeBar value={sensors.communication} />
        </View>
        <View style={styles.halfCard}>
          <Text style={styles.halfLabel}>Estabilidade Orbital</Text>
          <Text style={styles.halfValue}>{sensors.orbital}%</Text>
          <GaugeBar value={sensors.orbital} />
        </View>
      </View>

      <Text style={styles.sectionTitle}>🌡️ SENSORES AMBIENTAIS</Text>
      <View style={styles.cardsGrid}>
        <Card icon="🌡️" title="Temperatura" value={sensors.temperature} unit="°C" />
        <Card icon="🫧" title="Pressão" value={sensors.pressure} unit="hPa" />
        <Card icon="☢️" title="Radiação" value={sensors.radiation} unit="Sv" />
        <Card icon="💨" title="Oxigênio" value={sensors.oxygen} unit="%" />
      </View>

      <Text style={styles.sectionTitle}>📊 RESUMO DE ALERTAS</Text>
      <View style={styles.alertSummary}>
        <View style={styles.alertBox}>
          <Text style={styles.alertCount}>{criticals}</Text>
          <Text style={styles.alertLabel}>🔴 Críticos</Text>
        </View>
        <View style={styles.alertBox}>
          <Text style={styles.alertCount}>{warnings}</Text>
          <Text style={styles.alertLabel}>🟡 Avisos</Text>
        </View>
        <View style={styles.alertBox}>
          <Text style={styles.alertCount}>{alerts.length}</Text>
          <Text style={styles.alertLabel}>📋 Total</Text>
        </View>
      </View>
      <Text style={styles.updateNote}>⟳ Dados atualizam a cada 5 segundos</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#070714' },
  content: { padding: 16, paddingBottom: 30 },
  header: { fontSize: 18, fontWeight: 'bold', color: '#4fc3f7', textAlign: 'center', marginBottom: 4, letterSpacing: 1 },
  missionName: { color: '#90caf9', textAlign: 'center', fontSize: 13, marginBottom: 8 },
  statusBadge: { textAlign: 'center', fontSize: 13, fontWeight: 'bold', color: '#fff', marginBottom: 18, backgroundColor: '#0d0d2b', padding: 6, borderRadius: 8 },
  sectionTitle: { color: '#4fc3f7', fontSize: 12, fontWeight: 'bold', letterSpacing: 1, marginBottom: 10, marginTop: 4 },
  row: { flexDirection: 'row', gap: 10, marginBottom: 16 },
  halfCard: { flex: 1, backgroundColor: '#0d0d2b', borderRadius: 10, padding: 12, borderWidth: 1, borderColor: '#1a1a4e' },
  halfLabel: { color: '#7a7aaa', fontSize: 11, marginBottom: 4 },
  halfValue: { color: '#fff', fontSize: 20, fontWeight: 'bold', marginBottom: 8 },
  barBg: { height: 6, backgroundColor: '#1a1a4e', borderRadius: 3, overflow: 'hidden' },
  barFill: { height: '100%', borderRadius: 3 },
  cardsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 16 },
  card: { width: '47%', backgroundColor: '#0d0d2b', borderRadius: 10, padding: 12, borderWidth: 1, borderColor: '#1a1a4e', alignItems: 'center' },
  cardIcon: { fontSize: 22, marginBottom: 4 },
  cardTitle: { color: '#7a7aaa', fontSize: 10, marginBottom: 2 },
  cardValue: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  cardUnit: { color: '#7a7aaa', fontSize: 12, fontWeight: 'normal' },
  cardSub: { color: '#7a7aaa', fontSize: 10, marginTop: 2 },
  alertSummary: { flexDirection: 'row', gap: 10, marginBottom: 8 },
  alertBox: { flex: 1, backgroundColor: '#0d0d2b', borderRadius: 10, padding: 12, alignItems: 'center', borderWidth: 1, borderColor: '#1a1a4e' },
  alertCount: { color: '#fff', fontSize: 26, fontWeight: 'bold' },
  alertLabel: { color: '#7a7aaa', fontSize: 11, marginTop: 2 },
  updateNote: { color: '#3a3a6a', fontSize: 10, textAlign: 'center', marginTop: 8 },
});
