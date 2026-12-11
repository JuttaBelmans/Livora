'use client';

import { useEffect, useState } from 'react';
import styles from './WeatherWidget.module.css';

type WeatherData = {
  current: {
    time: string;
    temperature_2m: number;
    apparent_temperature: number;
    relative_humidity_2m: number;
    precipitation: number;
    weather_code: number;
    wind_speed_10m: number;
  };
  hourly: {
    time: string[];
    temperature_2m: number[];
    precipitation_probability: number[];
    weather_code: number[];
    uv_index: number[];
  };
};

type Hour = {
  time: string;
  temperature: number;
  rain: number;
  code: number;
};

const WEATHER_URL =
  'https://api.open-meteo.com/v1/forecast' +
  '?latitude=51.2194&longitude=4.4025' +
  '&current=temperature_2m,apparent_temperature,relative_humidity_2m,precipitation,weather_code,wind_speed_10m' +
  '&hourly=temperature_2m,precipitation_probability,weather_code,uv_index' +
  '&forecast_days=1&timezone=Europe%2FBrussels';

function weatherDescription(code: number) {
  if (code === 0) return { text: 'Helder en zonnig', icon: '☀️' };
  if (code <= 2) return { text: 'Gedeeltelijk bewolkt', icon: '🌤️' };
  if (code === 3) return { text: 'Bewolkt', icon: '☁️' };
  if (code <= 48) return { text: 'Mistig', icon: '🌫️' };
  if (code <= 57) return { text: 'Lichte motregen', icon: '🌦️' };
  if (code <= 67) return { text: 'Regenachtig', icon: '🌧️' };
  if (code <= 77) return { text: 'Sneeuw', icon: '❄️' };
  if (code <= 82) return { text: 'Regenbuien', icon: '🌦️' };
  if (code <= 86) return { text: 'Sneeuwbuien', icon: '🌨️' };
  if (code >= 95) return { text: 'Onweer', icon: '⛈️' };
  return { text: 'Wisselvallig', icon: '🌥️' };
}

function getLocalDate() {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Brussels',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date());

  const get = (type: string) =>
    parts.find((part) => part.type === type)?.value ?? '';

  return `${get('year')}-${get('month')}-${get('day')}`;
}

function getSkincare(temperature: number, uv: number, rain: number) {
  const tips = [
    'Begin met een zachte reiniger en een hydraterende dagcrème.',
  ];

  if (uv >= 3) {
    tips.push('Gebruik SPF 30 of hoger als laatste stap van je ochtendroutine.');
  } else {
    tips.push('Ook op bewolkte dagen blijft zonbescherming een goede gewoonte.');
  }

  if (temperature < 10) {
    tips.push('Bij koude lucht is een rijkere crème fijn om je huid comfortabel te houden.');
  } else if (temperature > 24) {
    tips.push('Kies voor lichte, niet te zware texturen.');
  }

  if (rain >= 50) {
    tips.push('Regen verandert niets aan je SPF-routine: blijf je huid beschermen.');
  }

  return tips;
}

function getOutfit(temperature: number, rain: number, wind: number) {
  let outfit = '';

  if (temperature < 5) {
    outfit = 'Een warme mantel, dikke trui, sjaal en laarzen.';
  } else if (temperature < 12) {
    outfit = 'Een gebreide trui, jeans en een warme jas.';
  } else if (temperature < 18) {
    outfit = 'Een lange broek, blouse en een fijn jasje.';
  } else if (temperature < 24) {
    outfit = 'Een lichte broek of rok met een luchtige blouse.';
  } else {
    outfit = 'Een luchtige jurk of linnen outfit met comfortabele sandalen.';
  }

  if (rain >= 50) {
    outfit += ' Neem zeker een regenjas en waterbestendige schoenen mee.';
  }

  if (wind >= 30) {
    outfit += ' Een winddicht jasje en opgestoken haar zijn handig.';
  }

  return outfit;
}

export default function WeatherWidget() {
  const [data, setData] = useState<WeatherData | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function loadWeather() {
      try {
        const response = await fetch(WEATHER_URL);

        if (!response.ok) {
          throw new Error('Het weer kon niet worden opgehaald.');
        }

        const result: WeatherData = await response.json();

        if (active) {
          setData(result);
          setError('');
          setLoading(false);
        }
      } catch {
        if (active) {
          setError('De weersvoorspelling is momenteel niet beschikbaar. Probeer later opnieuw.');
          setLoading(false);
        }
      }
    }

    loadWeather();
    const interval = window.setInterval(loadWeather, 30 * 60 * 1000);

    return () => {
      active = false;
      window.clearInterval(interval);
    };
  }, []);

  if (loading) {
    return (
      <section className={styles.container}>
        <p className={styles.eyebrow}>LIVORA WEATHER EDIT</p>
        <h1 className={styles.title}>Even het weer ophalen...</h1>
      </section>
    );
  }

  if (error || !data) {
    return (
      <section className={styles.container}>
        <p className={styles.eyebrow}>LIVORA WEATHER EDIT</p>
        <h1 className={styles.title}>Het weer van vandaag</h1>
        <p>{error || 'Geen weergegevens gevonden.'}</p>
      </section>
    );
  }

  const today = getLocalDate();
  const hourly: Hour[] = data.hourly.time
    .map((time, index) => ({
      time,
      temperature: data.hourly.temperature_2m[index],
      rain: data.hourly.precipitation_probability[index],
      code: data.hourly.weather_code[index],
    }))
    .filter((hour) => hour.time.startsWith(today));

  const current = data.current;
  const currentWeather = weatherDescription(current.weather_code);
  const maxUv = Math.max(
    ...data.hourly.uv_index.filter((_, index) =>
      data.hourly.time[index]?.startsWith(today)
    ),
    0
  );
  const maxRain = Math.max(...hourly.map((hour) => hour.rain), 0);

  const dateLabel = new Intl.DateTimeFormat('nl-BE', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    timeZone: 'Europe/Brussels',
  }).format(new Date());

  const temperatures = hourly.map((hour) => hour.temperature);
  const minTemp = Math.min(...temperatures);
  const maxTemp = Math.max(...temperatures);
  const range = Math.max(maxTemp - minTemp, 1);

  const chartPoints = hourly
    .map((hour, index) => {
      const x = hourly.length > 1
        ? (index / (hourly.length - 1)) * 1000
        : 500;
      const y = 175 - ((hour.temperature - minTemp) / range) * 125;
      return `${x},${y}`;
    })
    .join(' ');

  const skincare = getSkincare(current.temperature_2m, maxUv, maxRain);
  const outfit = getOutfit(
    current.temperature_2m,
    maxRain,
    current.wind_speed_10m
  );

  const summary =
    `${currentWeather.text}. Het is momenteel ${Math.round(current.temperature_2m)} graden` +
    ` en het voelt aan als ${Math.round(current.apparent_temperature)} graden. ` +
    (maxRain >= 50
      ? 'Er is kans op regen, dus neem best een paraplu mee.'
      : 'Er wordt weinig kans op regen verwacht.');

  return (
    <main className={styles.container}>
      <header className={styles.header}>
        <p className={styles.eyebrow}>LIVORA · YOUR DAILY WEATHER EDIT</p>
        <h1 className={styles.title}>Het weer van <em>vandaag.</em></h1>
        <p className={styles.subtitle}>
          Jouw dagelijkse dosis weer-, beauty- en stijlinspiratie.
        </p>
      </header>

      <section className={styles.weatherCard}>
        <div className={styles.weatherTop}>
          <div>
            <p className={styles.location}>ANTWERPEN · BELGIË</p>
            <p className={styles.date}>{dateLabel}</p>
          </div>
          <span className={styles.weatherIcon} aria-label={currentWeather.text}>
            {currentWeather.icon}
          </span>
        </div>

        <div className={styles.temperature}>
          {Math.round(current.temperature_2m)}°
        </div>
        <h2 className={styles.weatherName}>{currentWeather.text}</h2>
        <p className={styles.summary}>{summary}</p>

        <div className={styles.stats}>
          <div>
            <span>💧</span>
            <strong>{Math.round(current.relative_humidity_2m)}%</strong>
            <small>Luchtvochtigheid</small>
          </div>
          <div>
            <span>🌧️</span>
            <strong>{maxRain}%</strong>
            <small>Max. regenkans</small>
          </div>
          <div>
            <span>💨</span>
            <strong>{Math.round(current.wind_speed_10m)}</strong>
            <small>Wind km/u</small>
          </div>
          <div>
            <span>☀️</span>
            <strong>{maxUv.toFixed(1)}</strong>
            <small>Max. UV-index</small>
          </div>
        </div>
      </section>

      <section className={styles.chartCard}>
        <div className={styles.sectionHeading}>
          <p className={styles.eyebrow}>VAN UUR TOT UUR</p>
          <h2>De temperatuur <em>vandaag</em></h2>
          <p>Zo verandert de temperatuur doorheen de dag.</p>
        </div>

        <div className={styles.chart}>
          <svg
            viewBox="0 0 1000 220"
            role="img"
            aria-label="Grafiek van de verwachte temperatuur per uur"
            preserveAspectRatio="none"
          >
            <line x1="0" y1="190" x2="1000" y2="190" className={styles.axis} />
            <polyline
              points={chartPoints}
              className={styles.temperatureLine}
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {hourly.map((hour, index) => {
              const x = hourly.length > 1
                ? (index / (hourly.length - 1)) * 1000
                : 500;
              const y = 175 - ((hour.temperature - minTemp) / range) * 125;
              return (
                <g key={hour.time}>
                  <circle cx={x} cy={y} r="7" className={styles.chartDot} />
                  <text
                    x={x}
                    y={y - 17}
                    textAnchor="middle"
                    className={styles.chartTemperature}
                  >
                    {Math.round(hour.temperature)}°
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className={styles.hourGrid}>
          {hourly.filter((_, index) => index % 3 === 0).map((hour) => (
            <div className={styles.hour} key={hour.time}>
              <span>
                {weatherDescription(hour.code).icon}
              </span>
              <strong>{Math.round(hour.temperature)}°</strong>
              <small>{hour.time.slice(11, 16)}</small>
              <small>💧 {hour.rain}%</small>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.tipsHeading}>
        <p className={styles.eyebrow}>A LITTLE DAILY INSPIRATION</p>
        <h2>Vandaag zorgen we <em>voor jou.</em></h2>
      </section>

      <section className={styles.tipsGrid}>
        <article className={styles.tipCard}>
          <span className={styles.tipIcon}>🧴</span>
          <p className={styles.eyebrow}>BEAUTY · SKINCARE</p>
          <h3>Skincare van vandaag</h3>
          <ul>
            {skincare.map((tip) => <li key={tip}>{tip}</li>)}
          </ul>
        </article>

        <article className={styles.outfitCard}>
          <span className={styles.tipIcon}>👗</span>
          <p className={styles.eyebrow}>STYLE · OUTFIT</p>
          <h3>Wat trek je aan?</h3>
          <p>{outfit}</p>
          <p className={styles.outfitNote}>
            Comfortabel, stijlvol en afgestemd op het weer.
          </p>
        </article>
      </section>

      <p className={styles.credit}>
        Weergegevens: <a href="https://open-meteo.com/" target="_blank" rel="noreferrer">Open-Meteo</a>.
        Voorspellingen kunnen veranderen.
      </p>
    </main>
  );
}
