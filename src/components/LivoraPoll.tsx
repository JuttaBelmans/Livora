'use client';

import { useEffect, useState } from 'react';

const questions = [
  {
    question: 'Kies jij je outfit de avond voordien?',
    options: [
      'Ja, dat geeft me rust',
      'Soms, als ik tijd heb',
      'Nee, ik kies ’s morgens',
    ],
  },
  {
    question: 'Wat is jouw favoriete moment voor jezelf?',
    options: [
      'Een rustige ochtend',
      'Een wandeling tussendoor',
      'Een gezellige avond thuis',
    ],
  },
  {
    question: 'Hoe kies jij meestal je outfit?',
    options: [
      'Op basis van het weer',
      'Volgens mijn stemming',
      'Ik neem wat bovenaan ligt',
    ],
  },
  {
    question: 'Hoeveel verzorgingsproducten gebruik jij dagelijks?',
    options: [
      'Een paar vaste favorieten',
      'Ik heb een uitgebreide routine',
      'Dat verschilt elke dag',
    ],
  },
  {
    question: 'Wat doe jij het liefst op een vrije dag?',
    options: [
      'Thuis tot rust komen',
      'Iets leuks doen met vrienden',
      'Een nieuwe plek ontdekken',
    ],
  },
  {
    question: 'Welke kleur draag jij het liefst?',
    options: [
      'Neutrale tinten',
      'Zachte kleuren',
      'Hoe opvallender, hoe beter',
    ],
  },
  {
    question: 'Hoe begin jij het liefst aan je ochtend?',
    options: [
      'Rustig met koffie of thee',
      'Met muziek en wat beweging',
      'Zo lang mogelijk in bed',
    ],
  },
];

function getTodayInBelgium() {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Brussels',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date());

  const year = parts.find((part) => part.type === 'year')?.value;
  const month = parts.find((part) => part.type === 'month')?.value;
  const day = parts.find((part) => part.type === 'day')?.value;

  return `${year}-${month}-${day}`;
}

function getQuestionIndex(date: string) {
  const [year, month, day] = date.split('-').map(Number);

  const dayNumber = Math.floor(
    Date.UTC(year, month - 1, day) / 86400000,
  );

  return ((dayNumber % questions.length) + questions.length)
    % questions.length;
}

export default function LivoraPoll() {
  const [today, setToday] = useState('');
  const [answer, setAnswer] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    function refreshDate() {
      const currentDate = getTodayInBelgium();

      setToday((previousDate) => {
        if (previousDate !== currentDate) {
          setAnswer('');
          setSubmitted(false);
          setMessage('');
        }

        return currentDate;
      });
    }

    refreshDate();

    // Controleer regelmatig of er een nieuwe dag is begonnen.
    const interval = window.setInterval(refreshDate, 60000);

    return () => window.clearInterval(interval);
  }, []);

  if (!today) {
    return (
      <aside style={styles.poll}>
        <p style={styles.label}>✳ De vraag van Livora</p>
        <p>Even laden...</p>
      </aside>
    );
  }

  const question = questions[getQuestionIndex(today)];

  function submitAnswer() {
    if (!answer) {
      setMessage('Kies eerst een antwoord.');
      return;
    }

    setMessage('');
    setSubmitted(true);
  }

  return (
    <aside style={styles.poll} aria-label="De vraag van Livora">
      <div style={styles.top}>
        <span style={styles.label}>De vraag van Livora</span>
        <span style={styles.star} aria-hidden="true">✳</span>
      </div>

      {!submitted ? (
        <>
          <h2 style={styles.heading}>{question.question}</h2>

          <p style={styles.intro}>
            Wij zijn benieuwd! Wat kies jij?
          </p>

          <div>
            {question.options.map((option) => (
              <label key={option} style={styles.option}>
                <input
                  type="radio"
                  name="livora-poll"
                  value={option}
                  checked={answer === option}
                  onChange={() => {
                    setAnswer(option);
                    setMessage('');
                  }}
                  style={styles.radio}
                />
                <span>{option}</span>
              </label>
            ))}
          </div>

          {message && (
            <p style={styles.message} role="alert">
              {message}
            </p>
          )}

          <button
            type="button"
            onClick={submitAnswer}
            style={styles.button}
          >
            Verstuur je antwoord ↗
          </button>
        </>
      ) : (
        <div aria-live="polite">
          <h2 style={styles.heading}>
            Bedankt voor <em>je antwoord!</em>
          </h2>

          <p style={styles.intro}>
            Jij koos: <strong>{answer}</strong>
          </p>

          <p style={styles.intro}>
            Morgen staat er een nieuwe vraag voor je klaar. ✨
          </p>
        </div>
      )}
    </aside>
  );
}

const styles: Record<string, React.CSSProperties> = {
  poll: {
    width: '100%',
    maxWidth: '310px',
    padding: '24px',
    backgroundColor: '#efc7d4',
    color: '#173c2c',
    fontFamily: 'Arial, sans-serif',
    boxSizing: 'border-box',
  },
  top: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  label: {
    fontSize: '10px',
    fontWeight: 'bold',
    letterSpacing: '0.13em',
    textTransform: 'uppercase',
  },
  star: {
    color: '#ef5638',
    fontSize: '26px',
  },
  heading: {
    margin: '17px 0 8px',
    fontSize: '27px',
    lineHeight: 1.05,
    letterSpacing: '-0.04em',
  },
  intro: {
    margin: '0 0 14px',
    fontSize: '12px',
    lineHeight: 1.5,
  },
  option: {
    display: 'flex',
    alignItems: 'center',
    gap: '9px',
    padding: '10px 0',
    borderTop: '1px solid rgba(23, 60, 44, 0.2)',
    fontSize: '12px',
    cursor: 'pointer',
  },
  radio: {
    width: '16px',
    height: '16px',
    margin: 0,
    accentColor: '#00503b',
  },
  message: {
    margin: '8px 0 0',
    color: '#8d291f',
    fontSize: '12px',
  },
  button: {
    width: '100%',
    marginTop: '15px',
    padding: '13px',
    border: 0,
    backgroundColor: '#00503b',
    color: '#ffffff',
    fontSize: '10px',
    fontWeight: 'bold',
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    cursor: 'pointer',
  },
};
