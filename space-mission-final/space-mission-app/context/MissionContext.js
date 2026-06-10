import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const MissionContext = createContext();

const INITIAL_MISSION = {
  name: '',
  commander: '',
  destination: '',
  duration: '',
  crew: '',
  objective: '',
};

const generateSensorData = () => ({
  temperature: parseFloat((Math.random() * 40 - 10).toFixed(1)),
  pressure: parseFloat((Math.random() * 50 + 980).toFixed(1)),
  radiation: parseFloat((Math.random() * 5).toFixed(2)),
  oxygen: parseFloat((Math.random() * 10 + 90).toFixed(1)),
  energy: parseFloat((Math.random() * 30 + 60).toFixed(1)),
  communication: parseFloat((Math.random() * 20 + 75).toFixed(1)),
  orbital: parseFloat((Math.random() * 15 + 80).toFixed(1)),
  fuel: parseFloat((Math.random() * 20 + 55).toFixed(1)),
});

export function MissionProvider({ children }) {
  const [mission, setMission] = useState(INITIAL_MISSION);
  const [sensors, setSensors] = useState(generateSensorData());
  const [alerts, setAlerts] = useState([]);
  const [missionLoaded, setMissionLoaded] = useState(false);
  const intervalRef = useRef(null);

  // Carrega missão salva do AsyncStorage ao iniciar
  useEffect(() => {
    const loadData = async () => {
      try {
        const savedMission = await AsyncStorage.getItem('@mission_data');
        const savedAlerts = await AsyncStorage.getItem('@alerts_data');
        if (savedMission) setMission(JSON.parse(savedMission));
        if (savedAlerts) setAlerts(JSON.parse(savedAlerts));
      } catch (e) {
        console.log('Erro ao carregar dados:', e);
      } finally {
        setMissionLoaded(true);
      }
    };
    loadData();
  }, []);

  // Salva missão no AsyncStorage sempre que mudar
  useEffect(() => {
    if (!missionLoaded) return;
    const save = async () => {
      try {
        await AsyncStorage.setItem('@mission_data', JSON.stringify(mission));
      } catch (e) {
        console.log('Erro ao salvar missão:', e);
      }
    };
    save();
  }, [mission, missionLoaded]);

  // Salva alertas no AsyncStorage
  useEffect(() => {
    if (!missionLoaded) return;
    const save = async () => {
      try {
        await AsyncStorage.setItem('@alerts_data', JSON.stringify(alerts));
      } catch (e) {
        console.log('Erro ao salvar alertas:', e);
      }
    };
    save();
  }, [alerts, missionLoaded]);

  // Atualiza sensores a cada 5 segundos e gera alertas automáticos
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      const newData = generateSensorData();
      setSensors(newData);

      const newAlerts = [];
      const now = new Date().toLocaleTimeString('pt-BR');

      if (newData.temperature > 35)
        newAlerts.push({ id: Date.now() + 1, type: 'CRÍTICO', message: `Temperatura elevada: ${newData.temperature}°C`, time: now });
      if (newData.radiation > 4)
        newAlerts.push({ id: Date.now() + 2, type: 'CRÍTICO', message: `Radiação perigosa: ${newData.radiation} Sv`, time: now });
      if (newData.oxygen < 92)
        newAlerts.push({ id: Date.now() + 3, type: 'CRÍTICO', message: `Nível de oxigênio baixo: ${newData.oxygen}%`, time: now });
      if (newData.energy < 65)
        newAlerts.push({ id: Date.now() + 4, type: 'AVISO', message: `Energia baixa: ${newData.energy}%`, time: now });
      if (newData.communication < 80)
        newAlerts.push({ id: Date.now() + 5, type: 'AVISO', message: `Sinal de comunicação fraco: ${newData.communication}%`, time: now });
      if (newData.fuel < 60)
        newAlerts.push({ id: Date.now() + 6, type: 'AVISO', message: `Combustível baixo: ${newData.fuel}%`, time: now });

      if (newAlerts.length > 0) {
        setAlerts(prev => [...newAlerts, ...prev].slice(0, 30));
      }
    }, 5000);

    return () => clearInterval(intervalRef.current);
  }, []);

  const updateMission = (data) => setMission(data);

  const dismissAlert = (id) => {
    setAlerts(prev => prev.filter(a => a.id !== id));
  };

  const clearAllAlerts = () => setAlerts([]);

  const criticalCount = alerts.filter(a => a.type === 'CRÍTICO').length;

  return (
    <MissionContext.Provider value={{
      mission,
      sensors,
      alerts,
      criticalCount,
      updateMission,
      dismissAlert,
      clearAllAlerts,
    }}>
      {children}
    </MissionContext.Provider>
  );
}

export function useMission() {
  return useContext(MissionContext);
}
