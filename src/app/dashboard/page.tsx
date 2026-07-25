'use client';

import { useState, useEffect } from 'react';
import styles from '@/components/dashboardComponents.module.css';
import FeaturedCard from '@/components/FeaturedCard';
import SensorCard from '@/components/SensorCard';

// data fetching from firebase
import { db } from '@/components/lib/firebase';
import { ref, onValue } from 'firebase/database';


export default function Home() {

  // State to hold sensor data
  const [data, setData] = useState({
    ph: 0,
    tds: 0,
    do: 0,
    turbidity: 0,
    temperature: 0
  });

  // Fetch data from Firebase Realtime Database
  useEffect(() => {
    const dataRef = ref(db, 'sensors');
    const unsubscribe = onValue(dataRef, (snapshot) => {
      const newData = snapshot.val();
      console.log('Data fetched from Firebase:', newData);
      if (newData) {
        setData(newData);
      }
    });

    return () => unsubscribe();
  }, []);

  // Calculate Water Quality Index (WQI)
  const calculateWQI = (currentData: typeof data) => {
    const phScore = Math.max(0, 100 - (Math.abs(currentData.ph - 7) / 1.5 * 50));
    const tdsScore = Math.max(0, 100 - (currentData.tds / 300 * 30));
    const doScore = Math.min(100, Math.max(0, (currentData.do / 8) * 100));
    const turbScore = Math.max(0, 100 - (currentData.turbidity / 5 * 30));
    const tempScore = Math.max(0, 100 - (Math.abs(currentData.temperature - 25) / 5 * 30));

    const totalScore = (phScore + tdsScore + doScore + turbScore + tempScore) / 5;
    return Math.round(totalScore * 10) / 10;
  };

  const currentWqi = calculateWQI(data);



  // Determine status logic
  const getPhStatus = (ph: number) => ph >= 6.5 && ph <= 8.5 ? 'Normal' : 'Bahaya';
  const getTdsStatus = (tds: number) => tds < 300 ? 'Normal' : tds < 500 ? 'Waspada' : 'Bahaya';
  const getDoStatus = (doVal: number) => doVal > 6 ? 'Normal' : doVal > 4 ? 'Waspada' : 'Bahaya';
  const getTurbidityStatus = (turb: number) => turb < 5 ? 'Normal' : turb < 10 ? 'Waspada' : 'Bahaya';
  const getTempStatus = (temp: number) => temp >= 20 && temp <= 30 ? 'Normal' : 'Bahaya';

  return (
    <>
      <header className={styles.header}>
        <div>
          <h2 className={styles.headerTitle}>Live Monitor</h2>
          <p className={styles.headerSubtitle}>Data real-time dari sensor kualitas air Aquaviska</p>
        </div>
      </header>

      <FeaturedCard
        score={currentWqi}
        status={currentWqi > 80 ? 'Normal' : currentWqi > 50 ? 'Waspada' : 'Bahaya'}
      />

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '24px'
      }}>
        <SensorCard
          title="Tingkat Keasaman (pH)"
          value={data.ph.toFixed(2)}
          unit="pH"
          icon="🧪"
          status={getPhStatus(data.ph)}
          description="Sensor pH - Tingkat keasaman air"
        />
        <SensorCard
          title="Total Dissolved Solids"
          value={data.tds.toFixed(0)}
          unit="ppm"
          icon="💧"
          status={getTdsStatus(data.tds)}
          description="TDS Meter - Partikel terlarut"
        />
        <SensorCard
          title="Dissolved Oxygen"
          value={data.do.toFixed(2)}
          unit="mg/L"
          icon="💨"
          status={getDoStatus(data.do)}
          description="DO Sensor - Oksigen terlarut"
        />
        <SensorCard
          title="Kekeruhan Air"
          value={data.turbidity.toFixed(2)}
          unit="NTU"
          icon="🌫️"
          status={getTurbidityStatus(data.turbidity)}
          description="Turbidity Sensor - Kejernihan air"
        />
        <SensorCard
          title="Suhu Air"
          value={data.temperature.toFixed(1)}
          unit="°C"
          icon="🌡️"
          status={getTempStatus(data.temperature)}
          description="DS18B20 - Suhu cairan"
        />
      </div>
    </>
  );
}
