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
  '&forecast_days=7&timezone=Europe%2FBrussels';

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

function formatForecastDate(date: string) {
  const [year, month, day] = date.split('-').map(Number);

  return new Intl.DateTimeFormat('nl-BE', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(year, month - 1, day, 12)));
}

function getSkincare(temperature: number, uv: number, rain: number) {
  const tips = [
    'Begin met een zachte reiniger en een hydraterende dagcrème.',
  ];

  if (uv >= 3) {
    tips.push(
      'Gebruik SPF 30 of hoger als laatste stap van je ochtendroutine.'
    );
  } else {
    tips.push(
      'Ook op bewolkte dagen blijft zonbescherming een goede gewoonte.'
    );
  }

  if (temperature < 10) {
    tips.push(
      'Bij koude lucht is een rijkere crème fijn om je huid comfortabel te houden.'
    );
  } else if (temperature > 24) {
    tips.push('Kies voor lichte, niet te zware texturen.');
  }

  if (rain >= 50) {
    tips.push(
      'Regen verandert niets aan je SPF-routine: blijf je huid beschermen.'
    );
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
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedHour, setSelectedHour] = useState<number | null>(null);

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
          setError(
            'De weersvoorspelling is momenteel niet beschikbaar. Probeer later opnieuw.'
          );
          setLoading(false);
        }
      }
    }

    loadWeather();

    const interval = window.setInterval(
      loadWeather,
      30 * 60 * 1000
    );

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

  const allHours: Hour[] = data.hourly.time.map((time, index) => ({
    time,
    temperature: data.hourly.temperature_2m[index],
    rain: data.hourly.precipitation_probability[index],
    code: data.hourly.weather_code[index],
  }));

  const availableDates = Array.from(
    new Set(
      allHours
        .map((hour) => hour.time.slice(0, 10))
        .filter((date) => date >= today)
    )
  );

  const activeDate = availableDates.includes(selectedDate)
    ? selectedDate
    : availableDates[0];

  const dateIndex = availableDates.indexOf(activeDate);

  const hourly = allHours.filter((hour) =>
    hour.time.startsWith(activeDate ?? '')
  );

  const todayHourly = allHours.filter((hour) =>
    hour.time.startsWith(today)
  );

  const current = data.current;
  const currentWeather = weatherDescription(current.weather_code);

  const maxUv = Math.max(
    ...data.hourly.uv_index.filter((_, index) =>
      data.hourly.time[index]?.startsWith(today)
    ),
    0
  );

  const maxRain = Math.max(
    ...todayHourly.map((hour) => hour.rain),
    0
  );

  const dateLabel = new Intl.DateTimeFormat('nl-BE', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    timeZone: 'Europe/Brussels',
  }).format(new Date());

  const temperatures = hourly.map((hour) => hour.temperature);

  const minTemp = temperatures.length
    ? Math.min(...temperatures)
    : 0;

  const maxTemp = temperatures.length
    ? Math.max(...temperatures)
    : 0;

  const range = Math.max(maxTemp - minTemp, 1);

  const getX = (index: number) =>
    hourly.length > 1
      ? 20 + (index / (hourly.length - 1)) * 960
      : 500;

  const getY = (temperature: number) =>
    175 - ((temperature - minTemp) / range) * 125;

  const chartPoints = hourly
    .map(
      (hour, index) =>
        `${getX(index)},${getY(hour.temperature)}`
    )
    .join(' ');

  const activeHour =
    selectedHour !== null ? hourly[selectedHour] : undefined;

  const skincare = getSkincare(
    current.temperature_2m,
    maxUv,
    maxRain
  );

  const outfit = getOutfit(
    current.temperature_2m,
    maxRain,
    current.wind_speed_10m
  );

  const summary =
    `${currentWeather.text}. Het is momenteel ${Math.round(
      current.temperature_2m
    )} graden` +
    ` en het voelt aan als ${Math.round(
      current.apparent_temperature
    )} graden. ` +
    (maxRain >= 50
      ? 'Er is kans op regen, dus neem best een paraplu mee.'
      : 'Er wordt weinig kans op regen verwacht.');

  function changeDay(direction: number) {
    const nextIndex = dateIndex + direction;

    if (nextIndex >= 0 && nextIndex < availableDates.length) {
      setSelectedDate(availableDates[nextIndex]);
      setSelectedHour(null);
    }
  }

  function selectHourFromPointer(
    event: React.PointerEvent<HTMLDivElement>
  ) {
    if (!hourly.length) return;

    const rect = event.currentTarget.getBoundingClientRect();

    if (!rect.width) return;

    const svgX = ((event.clientX - rect.left) / rect.width) * 1000;

    const fraction = Math.max(
      0,
      Math.min(1, (svgX - 20) / 960)
    );

    setSelectedHour(
      Math.round(fraction * (hourly.length - 1))
    );
  }

  return (
    <main className={styles.container}>
      <header className={styles.header}>
        <p className={styles.eyebrow}>
          LIVORA · YOUR DAILY WEATHER EDIT
        </p>

        <h1 className={styles.title}>
          Het weer van <em>vandaag.</em>
        </h1>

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

          <span
            className={styles.weatherIcon}
            aria-label={currentWeather.text}
          >
            {currentWeather.icon}
          </span>
        </div>

        <div className={styles.temperature}>
          {Math.round(current.temperature_2m)}°
        </div>

        <h2 className={styles.weatherName}>
          {currentWeather.text}
        </h2>

        <p className={styles.summary}>{summary}</p>

        <div className={styles.stats}>
          <div>
            <span>💧</span>
            <strong>
              {Math.round(current.relative_humidity_2m)}%
            </strong>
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

          <h2>
            De temperatuur{' '}
            <em>{activeDate === today ? 'vandaag' : 'per uur'}</em>
          </h2>

          <p>Zo verandert de temperatuur doorheen de dag.</p>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '18px',
            margin: '28px 0 12px',
          }}
        >
          <button
            type="button"
            onClick={() => changeDay(-1)}
            disabled={dateIndex <= 0}
            aria-label="Vorige dag"
            style={{
              width: '40px',
              height: '40px',
              border: '1px solid #dedbd2',
              borderRadius: '50%',
              background: 'transparent',
              color: '#075b46',
              fontSize: '20px',
              cursor: dateIndex <= 0 ? 'default' : 'pointer',
              opacity: dateIndex <= 0 ? 0.3 : 1,
            }}
          >
            ←
          </button>

          <span
            aria-live="polite"
            style={{
              minWidth: '180px',
              textAlign: 'center',
              color: '#075b46',
              fontWeight: 700,
              fontSize: '14px',
            }}
          >
            {activeDate === today ? 'Vandaag · ' : ''}
            {activeDate ? formatForecastDate(activeDate) : ''}
          </span>

          <button
            type="button"
            onClick={() => changeDay(1)}
            disabled={
              dateIndex < 0 ||
              dateIndex >= availableDates.length - 1
            }
            aria-label="Volgende dag"
            style={{
              width: '40px',
              height: '40px',
              border: '1px solid #dedbd2',
              borderRadius: '50%',
              background: 'transparent',
              color: '#075b46',
              fontSize: '20px',
              cursor:
                dateIndex < 0 ||
                dateIndex >= availableDates.length - 1
                  ? 'default'
                  : 'pointer',
              opacity:
                dateIndex < 0 ||
                dateIndex >= availableDates.length - 1
                  ? 0.3
                  : 1,
            }}
          >
            →
          </button>
        </div>

        <p
          style={{
            textAlign: 'center',
            color: '#8c8680',
            fontSize: '12px',
            margin: '0 0 16px',
          }}
        >
          Beweeg over de grafiek om de temperatuur per uur te ontdekken.
        </p>

        {hourly.length > 0 ? (
          <>
            <div
              className={styles.chart}
              tabIndex={0}
              role="slider"
              aria-label="Temperatuur per uur"
              aria-valuemin={0}
              aria-valuemax={hourly.length - 1}
              aria-valuenow={selectedHour ?? 0}
              aria-valuetext={
                activeHour
                  ? `${activeHour.time.slice(11, 16)}, ${Math.round(
                      activeHour.temperature
                    )} graden`
                  : `${hourly[0].time.slice(11, 16)}, ${Math.round(
                      hourly[0].temperature
                    )} graden`
              }
              onPointerMove={selectHourFromPointer}
              onPointerDown={selectHourFromPointer}
              onPointerLeave={() => setSelectedHour(null)}
              onFocus={() =>
                setSelectedHour((hour) => hour ?? 0)
              }
              onBlur={() => setSelectedHour(null)}
              onKeyDown={(event) => {
                if (event.key === 'ArrowRight') {
                  event.preventDefault();
                  setSelectedHour((hour) =>
                    Math.min((hour ?? 0) + 1, hourly.length - 1)
                  );
                }

                if (event.key === 'ArrowLeft') {
                  event.preventDefault();
                  setSelectedHour((hour) =>
                    Math.max((hour ?? 0) - 1, 0)
                  );
                }
              }}
              style={{
                position: 'relative',
                touchAction: 'pan-y',
                cursor: 'crosshair',
              }}
            >
              <svg
                viewBox="0 0 1000 220"
                aria-hidden="true"
                preserveAspectRatio="none"
              >
                <line
                  x1="20"
                  y1="190"
                  x2="980"
                  y2="190"
                  className={styles.axis}
                />

                <polyline
                  points={chartPoints}
                  className={styles.temperatureLine}
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {activeHour && selectedHour !== null && (
                  <>
                    <line
                      x1={getX(selectedHour)}
                      x2={getX(selectedHour)}
                      y1="20"
                      y2="190"
                      stroke="#d7d2ca"
                      strokeWidth="2"
                      strokeDasharray="5 6"
                    />

                    <circle
                      cx={getX(selectedHour)}
                      cy={getY(activeHour.temperature)}
                      r="7"
                      className={styles.chartDot}
                    />
                  </>
                )}
              </svg>

              {activeHour && selectedHour !== null && (
                <div
                  style={{
                    position: 'absolute',
                    left: `${Math.max(
                      8,
                      Math.min(92, getX(selectedHour) / 10)
                    )}%`,
                    top: `${(getY(activeHour.temperature) / 220) * 100}%`,
                    transform: 'translate(-50%, -145%)',
                    backgroundColor: '#075b46',
                    color: '#ffffff',
                    padding: '9px 12px',
                    borderRadius: '7px',
                    fontSize: '13px',
                    fontWeight: 700,
                    whiteSpace: 'nowrap',
                    pointerEvents: 'none',
                    zIndex: 2,
                  }}
                >
                  {activeHour.time.slice(11, 16)} ·{' '}
                  {Math.round(activeHour.temperature)}°C
                </div>
              )}
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                color: '#8c8680',
                fontSize: '12px',
                margin: '8px 0 20px',
              }}
            >
              <span>{hourly[0].time.slice(11, 16)}</span>
              <span>
                {hourly[Math.floor((hourly.length - 1) / 2)].time.slice(
                  11,
                  16
                )}
              </span>
              <span>
                {hourly[hourly.length - 1].time.slice(11, 16)}
              </span>
            </div>

            <div className={styles.hourGrid}>
              {hourly
                .filter((hour) => {
                  const hourNumber = Number(hour.time.slice(11, 13));
                  return hourNumber % 3 === 0;
                })
                .map((hour) => (
                  <div className={styles.hour} key={hour.time}>
                    <span>{weatherDescription(hour.code).icon}</span>
                    <strong>
                      {Math.round(hour.temperature)}°
                    </strong>
                    <small>{hour.time.slice(11, 16)}</small>
                    <small>💧 {hour.rain}%</small>
                  </div>
                ))}
            </div>
          </>
        ) : (
          <p style={{ textAlign: 'center' }}>
            Er zijn voor deze dag geen uurgegevens beschikbaar.
          </p>
        )}
      </section>

      <section className={styles.tipsHeading}>
        <p className={styles.eyebrow}>
          A LITTLE DAILY INSPIRATION
        </p>

        <h2>
          Vandaag zorgen we <em>voor jou.</em>
        </h2>
      </section>

      <section className={styles.tipsGrid}>
        <article className={styles.tipCard}>
          <span className={styles.tipIcon}>🧴</span>

          <p className={styles.eyebrow}>
            BEAUTY · SKINCARE
          </p>

          <h3>Skincare van vandaag</h3>

          <ul>
            {skincare.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </article>

        <article className={styles.outfitCard}>
          <span className={styles.tipIcon}>👗</span>

          <p className={styles.eyebrow}>
            STYLE · OUTFIT
          </p>

          <h3>Wat trek je aan?</h3>

          <p>{outfit}</p>

          <p className={styles.outfitNote}>
            Comfortabel, stijlvol en afgestemd op het weer.
          </p>
        </article>
      </section>

      <p className={styles.credit}>
        Weergegevens:{' '}
        <a
          href="https://open-meteo.com/"
          target="_blank"
          rel="noreferrer"
        >
          Open-Meteo
        </a>
        . Voorspellingen kunnen veranderen.
      </p>
    </main>
  );
}
