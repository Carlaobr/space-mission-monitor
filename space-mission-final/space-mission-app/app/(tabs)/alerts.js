import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { useMission } from '../../context/MissionContext';

export default function Alerts() {
  const { alerts, dismissAlert, clearAllAlerts } = useMission();
  const criticals = alerts.filter(a => a.type === 'CRÍTICO');
  const warnings = alerts.filter(a => a.type === 'AVISO');

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.header}>🚨 CENTRAL DE ALERTAS</Text>

      <View style={styles.summaryRow}>
        <View style={[styles.summaryBox, { borderColor: '#ff1744' }]}>
          <Text style={[styles.summaryCount, { color: '#ff1744' }]}>{criticals.length}</Text>
          <Text style={styles.summaryLabel}>Críticos</Text>
        </View>
        <View style={[styles.summaryBox, { borderColor: '#ffea00' }]}>
          <Text style={[styles.summaryCount, { color: '#ffea00' }]}>{warnings.length}</Text>
          <Text style={styles.summaryLabel}>Avisos</Text>
        </View>
      </View>

      {alerts.length > 0 && (
        <TouchableOpacity style={styles.clearBtn} onPress={clearAllAlerts}>
          <Text style={styles.clearBtnText}>🗑️ Limpar todos os alertas</Text>
        </TouchableOpacity>
      )}

      {alerts.length === 0 && (
        <View style={styles.emptyBox}>
          <Text style={styles.emptyIcon}>✅</Text>
          <Text style={styles.emptyText}>Nenhum alerta ativo</Text>
          <Text style={styles.emptySubtext}>Todos os sistemas operando normalmente</Text>
        </View>
      )}

      {criticals.length > 0 && (
        <>
          <Text style={styles.groupTitle}>🔴 ALERTAS CRÍTICOS</Text>
          {criticals.map(alert => (
            <View key={alert.id} style={[styles.alertCard, styles.criticalCard]}>
              <View style={styles.alertTop}>
                <View style={styles.alertBadge}>
                  <Text style={styles.alertBadgeText}>CRÍTICO</Text>
                </View>
                <Text style={styles.alertTime}>{alert.time}</Text>
              </View>
              <Text style={styles.alertMessage}>{alert.message}</Text>
              <TouchableOpacity style={styles.dismissBtn} onPress={() => dismissAlert(alert.id)}>
                <Text style={styles.dismissText}>Dispensar ✕</Text>
              </TouchableOpacity>
            </View>
          ))}
        </>
      )}

      {warnings.length > 0 && (
        <>
          <Text style={styles.groupTitle}>🟡 AVISOS</Text>
          {warnings.map(alert => (
            <View key={alert.id} style={[styles.alertCard, styles.warningCard]}>
              <View style={styles.alertTop}>
                <View style={[styles.alertBadge, styles.warningBadge]}>
                  <Text style={styles.alertBadgeText}>AVISO</Text>
                </View>
                <Text style={styles.alertTime}>{alert.time}</Text>
              </View>
              <Text style={styles.alertMessage}>{alert.message}</Text>
              <TouchableOpacity style={styles.dismissBtn} onPress={() => dismissAlert(alert.id)}>
                <Text style={styles.dismissText}>Dispensar ✕</Text>
              </TouchableOpacity>
            </View>
          ))}
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#070714' },
  content: { padding: 16, paddingBottom: 30 },
  header: { fontSize: 18, fontWeight: 'bold', color: '#4fc3f7', textAlign: 'center', marginBottom: 16 },
  summaryRow: { flexDirection: 'row', gap: 10, marginBottom: 14 },
  summaryBox: { flex: 1, backgroundColor: '#0d0d2b', borderRadius: 10, padding: 14, alignItems: 'center', borderWidth: 1 },
  summaryCount: { fontSize: 30, fontWeight: 'bold' },
  summaryLabel: { color: '#7a7aaa', fontSize: 12, marginTop: 2 },
  clearBtn: { backgroundColor: '#1a0a0a', borderWidth: 1, borderColor: '#ff1744', borderRadius: 8, padding: 10, alignItems: 'center', marginBottom: 16 },
  clearBtnText: { color: '#ff6b6b', fontSize: 13 },
  emptyBox: { alignItems: 'center', paddingVertical: 50 },
  emptyIcon: { fontSize: 50, marginBottom: 12 },
  emptyText: { color: '#00e676', fontSize: 16, fontWeight: 'bold' },
  emptySubtext: { color: '#3a3a6a', fontSize: 12, marginTop: 4 },
  groupTitle: { color: '#7a7aaa', fontSize: 12, fontWeight: 'bold', letterSpacing: 1, marginBottom: 8, marginTop: 4 },
  alertCard: { borderRadius: 10, padding: 14, marginBottom: 10, borderWidth: 1 },
  criticalCard: { backgroundColor: '#1a0505', borderColor: '#ff1744' },
  warningCard: { backgroundColor: '#1a1500', borderColor: '#ffea00' },
  alertTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  alertBadge: { backgroundColor: '#ff1744', borderRadius: 4, paddingHorizontal: 8, paddingVertical: 2 },
  warningBadge: { backgroundColor: '#ffea00' },
  alertBadgeText: { color: '#000', fontSize: 10, fontWeight: 'bold' },
  alertTime: { color: '#5a5a8a', fontSize: 11 },
  alertMessage: { color: '#fff', fontSize: 13, marginBottom: 10 },
  dismissBtn: { alignSelf: 'flex-end' },
  dismissText: { color: '#5a5a8a', fontSize: 12 },
});
