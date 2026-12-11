'use client';

import { useState } from 'react';

type BookKey =
  | 'thriller'
  | 'summer'
  | 'twosides'
  | 'humor'
  | 'fantasy'
  | 'emotional'
  | 'sports';

type Answer = {
  text: string;
  categories: BookKey[];
};

type Question = {
  question: string;
  answers: Answer[];
};

type Book = {
  title: string;
  author: string;
  genre: string;
  text: string;
};

const questions: Question[] = [
  {
    question: 'Je opent een boek. Waar hoop je in terecht te komen?',
    answers: [
      {
        text: 'Een plek vol magie en gevaar',
        categories: ['fantasy'],
      },
      {
        text: 'Een huis waar iets niet pluis is',
        categories: ['thriller', 'twosides'],
      },
      {
        text: 'Een leven vol gevoelens en romantiek',
        categories: ['summer', 'emotional', 'sports'],
      },
      {
        text: 'Een verhaal met een heerlijk scherpe stem',
        categories: ['humor'],
      },
    ],
  },
  {
    question: 'Welk personage wil jij volgen?',
    answers: [
      {
        text: 'Iemand die sterker blijkt dan ze dacht',
        categories: ['fantasy', 'emotional'],
      },
      {
        text: 'Iemand die een geheim probeert te ontrafelen',
        categories: ['thriller', 'twosides'],
      },
      {
        text: 'Iemand die een tweede kans krijgt in de liefde',
        categories: ['summer', 'sports'],
      },
      {
        text: 'Iemand met een nogal bijzonder wraakplan',
        categories: ['humor'],
      },
    ],
  },
  {
    question: 'Hoe ziet jouw ideale leesmoment eruit?',
    answers: [
      {
        text: 'Onder een dekentje, helemaal op mijn hoede',
        categories: ['thriller', 'twosides'],
      },
      {
        text: 'Met zon op mijn gezicht en een ijskoffie erbij',
        categories: ['summer'],
      },
      {
        text: 'Op de zetel, klaar om helemaal mee te leven',
        categories: ['emotional', 'sports'],
      },
      {
        text: 'Even helemaal ontsnappen aan de echte wereld',
        categories: ['fantasy', 'humor'],
      },
    ],
  },
  {
    question: 'Welke sfeer trekt je het meest aan?',
    answers: [
      {
        text: 'Draken, uitdagingen en romantiek',
        categories: ['fantasy'],
      },
      {
        text: 'Een oud landhuis vol geheimen',
        categories: ['thriller'],
      },
      {
        text: 'Zomerdagen en een liefde uit het verleden',
        categories: ['summer'],
      },
      {
        text: 'Een sportwereld met romantische spanning',
        categories: ['sports'],
      },
    ],
  },
  {
    question: 'Wat moet een boek met jou doen?',
    answers: [
      {
        text: 'Me op het puntje van mijn stoel houden',
        categories: ['thriller', 'twosides'],
      },
      {
        text: 'Me laten lachen om iets lekker gemeens',
        categories: ['humor'],
      },
      {
        text: 'Me laten meeleven en misschien laten huilen',
        categories: ['emotional'],
      },
      {
        text: 'Me vlinders geven',
        categories: ['summer', 'sports', 'fantasy'],
      },
    ],
  },
  {
    question: 'Welke beschrijving maakt jou het nieuwsgierigst?',
    answers: [
      {
        text: 'Eén verhaal, twee kanten: wie geloof jij?',
        categories: ['twosides'],
      },
      {
        text: 'Een intens liefdesverhaal dat je hart raakt',
        categories: ['emotional'],
      },
      {
        text: 'Een romance met een sportieve twist',
        categories: ['sports'],
      },
      {
        text: 'Een duister verhaal vol sarcasme',
        categories: ['humor'],
      },
      {
        text: 'Een gevaarlijke wereld vol magie',
        categories: ['fantasy'],
      },
      {
        text: 'Een mysterie dat me laat twijfelen aan alles',
        categories: ['thriller'],
      },
      {
        text: 'Een zomerse liefde die nooit verdween',
        categories: ['summer'],
      },
    ],
  },
];

const books: Record<BookKey, Book> = {
  thriller: {
    title: 'The Only One Left',
    author: 'Riley Sager',
    genre: 'Thriller · Geheimen',
    text:
      'Jij houdt van een mysterie dat je op het verkeerde been zet. Een afgelegen huis en oude geheimen: dit is er eentje om in te verdwijnen.',
  },
  summer: {
    title: 'Every Summer After',
    author: 'Carley Fortune',
    genre: 'Romance · Tweede kansen',
    text:
      'Zomerdagen, jeugdliefde en gevoelens die nooit helemaal verdwenen zijn: een warm en weemoedig liefdesverhaal voor jou.',
  },
  twosides: {
    title: 'Dead Girls Don’t Talk',
    author: 'Sandra J. Paul',
    genre: 'Mysterie · Twee perspectieven',
    text:
      'Jij probeert graag iets nieuws. Ontdek twee kanten van hetzelfde mysterie en kies zelf welk perspectief je eerst leest.',
  },
  humor: {
    title: 'How to Kill Your Family',
    author: 'Bella Mackie',
    genre: 'Zwarte humor · Misdaad',
    text:
      'Jij houdt van een scherpe verteller en een verhaal dat duister én grappig is. Maak kennis met Grace en haar bijzondere wraakplannen.',
  },
  fantasy: {
    title: 'Fourth Wing',
    author: 'Rebecca Yarros',
    genre: 'Fantasy · Romantiek',
    text:
      'Jij wil verdwijnen in een andere wereld. Draken, gevaar en romantische spanning maken dit een avontuur voor jou.',
  },
  emotional: {
    title: 'Binding 13',
    author: 'Chloe Walsh',
    genre: 'Romance · Emotioneel',
    text:
      'Jij leeft graag helemaal mee met personages. Dit is een intens liefdesverhaal over kwetsbaarheid en vertrouwen.',
  },
  sports: {
    title: 'The Mistake',
    author: 'Elle Kennedy',
    genre: 'Sportromance · Hockey',
    text:
      'Jij houdt van romantische spanning met een sportieve twist. Logan probeert een tweede kans te krijgen nadat hij een fout heeft gemaakt.',
  },
};

export default function BookQuiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);

  const isFinished = step >= questions.length;

  function chooseAnswer(answer: Answer) {
    setAnswers((previous) => [...previous, answer]);
    setStep((previous) => previous + 1);
  }

  function restartQuiz() {
    setAnswers([]);
    setStep(0);
  }

  function getResult(): Book {
    const scores: Record<BookKey, number> = {
      thriller: 0,
      summer: 0,
      twosides: 0,
      humor: 0,
      fantasy: 0,
      emotional: 0,
      sports: 0,
    };

    const firstChoice: Partial<Record<BookKey, number>> = {};

    answers.forEach((answer, answerIndex) => {
      answer.categories.forEach((category) => {
        scores[category] += 1;

        if (firstChoice[category] === undefined) {
          firstChoice[category] = answerIndex;
        }
      });
    });

    const ranked = (Object.keys(books) as BookKey[]).sort(
      (first, second) => {
        const difference = scores[second] - scores[first];

        if (difference !== 0) {
          return difference;
        }

        return (
          (firstChoice[first] ?? Infinity) -
          (firstChoice[second] ?? Infinity)
        );
      }
    );

    return books[ranked[0]];
  }

  const result = isFinished ? getResult() : null;

  return (
    <aside
      aria-label="De Livora boekenquiz"
      style={{
        width: '100%',
        marginTop: '20px',
        padding: '25px',
        backgroundColor: '#075b46',
        color: '#fffaf3',
        boxSizing: 'border-box',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '10px',
        }}
      >
        <span
          style={{
            fontSize: '10px',
            fontWeight: 800,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
          }}
        >
          De Livora BookTok-quiz
        </span>

        <span
          aria-hidden="true"
          style={{
            color: '#f0cbd5',
            fontSize: '25px',
            lineHeight: 1,
          }}
        >
          ✳
        </span>
      </div>

      <h2
        style={{
          margin: '18px 0 10px',
          fontSize: '28px',
          lineHeight: 1.08,
          letterSpacing: '-0.04em',
          color: '#fffaf3',
        }}
      >
        Welk boek past{' '}
        <em
          style={{
            color: '#f0cbd5',
            fontFamily: 'Georgia, serif',
            fontWeight: 400,
          }}
        >
          bij jou?
        </em>
      </h2>

      <p
        style={{
          fontSize: '13px',
          lineHeight: 1.5,
          margin: 0,
        }}
      >
        Op zoek naar je volgende boek? Ontdek jouw match in zes korte
        vragen.
      </p>

      <div aria-live="polite">
        {!isFinished ? (
          <>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                margin: '22px 0 9px',
                fontSize: '10px',
                fontWeight: 800,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
              }}
            >
              <span>
                Vraag {step + 1} van {questions.length}
              </span>
              <span aria-hidden="true">📖</span>
            </div>

            <div
              aria-hidden="true"
              style={{
                height: '3px',
                backgroundColor: 'rgba(255,255,255,0.25)',
                marginBottom: '18px',
              }}
            >
              <div
                style={{
                  height: '100%',
                  width: `${((step + 1) / questions.length) * 100}%`,
                  backgroundColor: '#f0cbd5',
                }}
              />
            </div>

            <p
              style={{
                fontSize: '15px',
                fontWeight: 700,
                lineHeight: 1.35,
                margin: '0 0 10px',
              }}
            >
              {questions[step].question}
            </p>

            {questions[step].answers.map((answer) => (
              <button
                type="button"
                key={answer.text}
                onClick={() => chooseAnswer(answer)}
                style={{
                  display: 'block',
                  width: '100%',
                  textAlign: 'left',
                  background: 'transparent',
                  border: 0,
                  borderTop: '1px solid rgba(255,255,255,0.25)',
                  color: '#fffaf3',
                  padding: '11px 0',
                  fontFamily: 'inherit',
                  fontSize: '13px',
                  lineHeight: 1.4,
                  cursor: 'pointer',
                }}
              >
                {answer.text} <span aria-hidden="true">↗</span>
              </button>
            ))}
          </>
        ) : (
          result && (
            <>
              <div
                style={{
                  backgroundColor: 'rgba(255,255,255,0.1)',
                  padding: '16px',
                  margin: '20px 0 10px',
                }}
              >
                <span
                  style={{
                    color: '#f0cbd5',
                    fontSize: '10px',
                    fontWeight: 800,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                  }}
                >
                  Jouw boekentip · {result.genre}
                </span>

                <h3
                  style={{
                    fontFamily: 'Georgia, serif',
                    fontSize: '23px',
                    fontWeight: 400,
                    color: '#fffaf3',
                    lineHeight: 1.1,
                    margin: '10px 0 4px',
                  }}
                >
                  {result.title}
                </h3>

                <span style={{ fontSize: '12px', fontWeight: 700 }}>
                  {result.author}
                </span>

                <p
                  style={{
                    fontSize: '13px',
                    lineHeight: 1.55,
                    marginBottom: 0,
                  }}
                >
                  {result.text}
                </p>
              </div>

              <button
                type="button"
                onClick={restartQuiz}
                style={{
                  width: '100%',
                  border: 0,
                  backgroundColor: '#f0cbd5',
                  color: '#153c2c',
                  padding: '14px',
                  marginTop: '10px',
                  fontFamily: 'inherit',
                  fontSize: '11px',
                  fontWeight: 700,
                  letterSpacing: '0.07em',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                }}
              >
                Doe de quiz opnieuw ↗
              </button>
            </>
          )
        )}
      </div>
    </aside>
  );
}
