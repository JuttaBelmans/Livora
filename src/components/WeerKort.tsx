'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import type { CSSProperties } from 'react';

type Weather = {
  temperature: number;
  code: number;
};

function getWeatherDescription(code: number) {
  if (code === 0) {
    return { icon: '☀️', description: 'Helder' };
  }

  if (code === 1 || code === 2) {
    return { icon: '🌤️', description: 'Gedeeltelijk bewolkt' };
  }

  if (code === 3) {
    return { icon: '☁️', description: 'Bewolkt' };
  }

  if (code === 45 || code === 48) {
    return { icon: '🌫️', description: 'Mist' };
  }

  if ([51, 53, 55, 56, 57].includes(code)) {
    return { icon: '🌦️', description: 'Motregen' };
  }

  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) {
    return { icon: '🌧️', description: 'Regen' };
  }

  if ([71, 73, 75, 77, 85, 86].includes(code)) {
    return { icon: '🌨️', description: 'Sneeuw' };
  }

  if ([95, 96, 99].includes(code)) {
    return { icon: '⛈️', description: 'Onweer' };
  }

  return { icon: '🌤️', description: 'Bekijk het weer' };
}

export default function WeerKort() {
  const [weather, setWeather] = useState<Weather | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function loadWeather() {
      try {
        const response = await fetch(
          'https://api.open-meteo.com/v1/forecast?latitude=51.2194&longitude=4.4025&current=temperature_2m,weather_code&timezone=Europe%2FBrussels',
          { signal: controller.signal },
        );

        if (!response.ok) {
          throw new Error('Het weer kon niet worden opgehaald.');
        }

        const data = await response.json();

        if (
          typeof data.current?.temperature_2m !== 'number' ||
          typeof data.current?.weather_code !== 'number'
        ) {
          throw new Error('De weergegevens zijn niet volledig.');
        }

        setWeather({
          temperature: data.current.temperature_2m,
          code: data.current.weather_code,
        });
      } catch {
        if (!controller.signal.aborted) {
          setFailed(true);
        }
      }
    }

    loadWeather();

    return () => controller.abort();
  }, []);

  const details = weather
    ? getWeatherDescription(weather.code)
    : null;

  return (
    <aside style={styles.card} aria-label="Het weer in Antwerpen">
      <div style={styles.top}>
        <div>
          <p style={styles.label}>Antwerpen · België</p>
          <p style={styles.subheading}>Het weer van vandaag</p>
        </div>

        {details && (
          <span
            style={styles.icon}
            role="img"
            aria-label={details.description}
          >
            {details.icon}
          </span>
        )}
      </div>

      {weather && details ? (
        <>
          <p style={styles.temperature}>
            {Math.round(weather.temperature)}°
          </p>
          <p style={styles.condition}>{details.description}</p>
        </>
      ) : (
        <p style={styles.loading}>
          {failed
            ? 'Het weer is even niet beschikbaar.'
            : 'Het weer wordt geladen...'}
        </p>
      )}

      <p style={styles.description}>
        Ontdek welk outfit- en skincareadvies past bij het weer.
      </p>

      <Link href="/weer" style={styles.button}>
        Ontdek meer ↗
      </Link>
    </aside>
  );
}

const styles: Record<string, CSSProperties> = {
  card: {
    width: '100%',
    padding: '25px',
    backgroundColor: '#f7f2e9',
    border: '1px solid #e8dfd3',
    color: '#171715',
    boxSizing: 'border-box',
  },
  top: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: '12px',
  },
  label: {
    margin: 0,
    color: '#00503b',
    fontSize: '10px',
    fontWeight: 'bold',
    letterSpacing: '0.13em',
    textTransform: 'uppercase',
  },
  subheading: {
    margin: '9px 0 0',
    color: '#77736c',
    fontSize: '12px',
  },
  icon: {
    fontSize: '38px',
    lineHeight: 1,
  },
  temperature: {
    margin: '24px 0 3px',
    fontSize: '58px',
    fontWeight: 800,
    letterSpacing: '-0.06em',
    lineHeight: 1,
  },
  condition: {
    margin: '8px 0',
    fontFamily: 'Georgia, serif',
    fontSize: '21px',
  },
  loading: {
    margin: '24px 0 10px',
    color: '#77736c',
    fontSize: '13px',
  },
  description: {
    color: '#77736c',
    fontSize: '12px',
    lineHeight: 1.6,
  },
  button: {
    display: 'inline-block',
    marginTop: '12px',
    padding: '12px 18px',
    borderRadius: '30px',
    backgroundColor: '#ef5638',
    color: '#ffffff',
    textDecoration: 'none',
    fontSize: '10px',
    fontWeight: 'bold',
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
  },
};
