import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, Alert } from 'react-native';
import { useState, useEffect } from 'react';
import { useMission } from '../../context/MissionContext';

export default function Mission() {
  const { mission, updateMission } = useMission();
  const [form, setForm] = useState({ ...mission });
  const [errors, setErrors] = useState({});
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setForm({ ...mission });
  }, []);

  const validate = () => {
    const newErrors = {};

    if (!form.name.trim())
      newErrors.name = 'Nome da missão é obrigatório';
    else if (form.name.trim().length < 3)
      newErrors.name = 'Nome deve ter ao menos 3 caracteres';

    if (!form.commander.trim())
      newErrors.commander = 'Comandante é obrigatório';

    if (!form.destination.trim())
      newErrors.destination = 'Destino é obrigatório';

    if (!form.duration.trim())
      newErrors.duration = 'Duração é obrigatória';
    else if (isNaN(Number(form.duration)) || Number(form.duration) <= 0)
      newErrors.duration = 'Duração deve ser um número maior que 0';
    else if (Number(form.duration) > 3650)
      newErrors.duration = 'Duração máxima é 3650 dias (10 anos)';

    if (!form.crew.trim())
      newErrors.crew = 'Número de tripulantes é obrigatório';
    else if (isNaN(Number(form.crew)) || Number(form.crew) < 1)
      newErrors.crew = 'Mínimo 1 tripulante';
    else if (Number(form.crew) > 100)
      newErrors.crew = 'Máximo 100 tripulantes';

    if (!form.objective.trim())
      newErrors.objective = 'Objetivo é obrigatório';
    else if (form.objective.trim().length < 10)
      newErrors.objective = 'Descreva o objetivo com ao menos 10 caracteres';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (!validate()) {
      Alert.alert('Formulário inválido', 'Corrija os campos destacados antes de salvar.');
      return;
    }
    updateMission(form);
    setSaved(true);
    Alert.alert('✅ Salvo', 'Dados da missão salvos com sucesso!');
    setTimeout(() => setSaved(false), 3000);
  };

  const handleClear = () => {
    Alert.alert('Limpar missão', 'Tem certeza que deseja apagar os dados da missão?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Limpar', style: 'destructive', onPress: () => {
          const empty = { name: '', commander: '', destination: '', duration: '', crew: '', objective: '' };
          setForm(empty);
          setErrors({});
          updateMission(empty);
        }
      }
    ]);
  };

  const Field = ({ label, field, placeholder, keyboardType = 'default', multiline = false }) => (
    <View style={styles.fieldGroup}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <TextInput
        style={[styles.input, multiline && styles.inputMulti, errors[field] && styles.inputError]}
        value={form[field]}
        onChangeText={val => {
          setForm(prev => ({ ...prev, [field]: val }));
          if (errors[field]) setErrors(prev => ({ ...prev, [field]: null }));
        }}
        placeholder={placeholder}
        placeholderTextColor="#2a2a5a"
        keyboardType={keyboardType}
        multiline={multiline}
        numberOfLines={multiline ? 3 : 1}
        textAlignVertical={multiline ? 'top' : 'center'}
      />
      {errors[field] && <Text style={styles.errorText}>⚠ {errors[field]}</Text>}
    </View>
  );

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <Text style={styles.header}>🚀 DADOS DA MISSÃO</Text>
      <Text style={styles.subtitle}>Preencha todos os campos para configurar a missão</Text>

      {mission.name ? (
        <View style={styles.activeMission}>
          <Text style={styles.activeMissionText}>✅ Missão ativa: {mission.name}</Text>
        </View>
      ) : (
        <View style={styles.noMission}>
          <Text style={styles.noMissionText}>⚠️ Nenhuma missão configurada</Text>
        </View>
      )}

      <Field label="🏷️ Nome da Missão *" field="name" placeholder="Ex: Apollo 12" />
      <Field label="👨‍✈️ Comandante *" field="commander" placeholder="Ex: Neil Armstrong" />
      <Field label="🌍 Destino *" field="destination" placeholder="Ex: Marte, Lua, ISS..." />
      <Field label="⏱️ Duração (dias) *" field="duration" placeholder="Ex: 180" keyboardType="numeric" />
      <Field label="👥 Tripulantes *" field="crew" placeholder="Ex: 6" keyboardType="numeric" />
      <Field label="🎯 Objetivo da Missão *" field="objective" placeholder="Descreva o objetivo principal da missão..." multiline />

      <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
        <Text style={styles.saveBtnText}>{saved ? '✅ Salvo!' : '💾 Salvar Missão'}</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.clearBtn} onPress={handleClear}>
        <Text style={styles.clearBtnText}>🗑️ Limpar Dados</Text>
      </TouchableOpacity>

      <Text style={styles.note}>* Campos obrigatórios — dados salvos com AsyncStorage</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#070714' },
  content: { padding: 16, paddingBottom: 40 },
  header: { fontSize: 18, fontWeight: 'bold', color: '#4fc3f7', textAlign: 'center', marginBottom: 4 },
  subtitle: { color: '#3a3a8a', textAlign: 'center', fontSize: 12, marginBottom: 16 },
  activeMission: { backgroundColor: '#0a1a0a', borderRadius: 8, padding: 10, borderWidth: 1, borderColor: '#00e676', marginBottom: 16 },
  activeMissionText: { color: '#00e676', fontSize: 12, textAlign: 'center' },
  noMission: { backgroundColor: '#1a1a0a', borderRadius: 8, padding: 10, borderWidth: 1, borderColor: '#ffea00', marginBottom: 16 },
  noMissionText: { color: '#ffea00', fontSize: 12, textAlign: 'center' },
  fieldGroup: { marginBottom: 14 },
  fieldLabel: { color: '#90caf9', fontSize: 12, fontWeight: '600', marginBottom: 6 },
  input: { backgroundColor: '#0d0d2b', borderWidth: 1, borderColor: '#1a1a4e', borderRadius: 8, padding: 12, color: '#fff', fontSize: 14 },
  inputMulti: { height: 80 },
  inputError: { borderColor: '#ff1744' },
  errorText: { color: '#ff6b6b', fontSize: 11, marginTop: 4 },
  saveBtn: { backgroundColor: '#1565c0', borderRadius: 10, padding: 15, alignItems: 'center', marginBottom: 10, marginTop: 6 },
  saveBtnText: { color: '#fff', fontSize: 15, fontWeight: 'bold' },
  clearBtn: { backgroundColor: '#1a0a0a', borderWidth: 1, borderColor: '#ff1744', borderRadius: 10, padding: 12, alignItems: 'center', marginBottom: 16 },
  clearBtnText: { color: '#ff6b6b', fontSize: 13 },
  note: { color: '#2a2a5a', fontSize: 10, textAlign: 'center' },
});
