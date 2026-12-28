'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

type Ingredient = {
  amount: number;
  name: string;
};

type Recipe = {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  photoUrl: string;
  photoCredit: string;
  ingredients: Ingredient[];
  extra: string;
  steps: string[];
  tip: string;
};

const recipes: Recipe[] = [
  {
    id: 'champignons',
    title: 'Gevulde champignons',
    subtitle: 'met roomkaas en kruiden.',
    image: '/images/nieuwjaar-champignons.jpg',
    imageAlt: 'Gevulde champignons met kaas en kruiden',
    photoUrl:
      'https://www.pexels.com/photo/cooked-mushrooms-on-white-surface-5950435/',
    photoCredit: 'alleksana via Pexels',
    ingredients: [
      { amount: 3, name: 'champignons' },
      { amount: 25, name: 'g kruidenroomkaas' },
      { amount: 0.25, name: 'teentje knoflook' },
      { amount: 0.5, name: 'eetlepel geraspte kaas' },
      { amount: 0.25, name: 'eetlepel fijngehakte peterselie' },
    ],
    extra: 'Olijfolie, peper en eventueel zout naar smaak.',
    steps: [
      'Verwarm de oven voor op 200 °C. Maak de champignons schoon en haal de steeltjes eruit.',
      'Snijd de steeltjes en knoflook fijn. Bak ze in wat olijfolie en laat kort afkoelen.',
      'Meng met de roomkaas en de helft van de peterselie. Breng op smaak met peper en eventueel wat zout.',
      'Vul de champignons met het mengsel en strooi de geraspte kaas erover.',
      'Bak 15 à 20 minuten, tot de champignons gaar zijn en de kaas goudbruin is. Werk af met de rest van de peterselie.',
    ],
    tip: 'Serveer de champignons warm op een mooie schaal.',
  },
  {
    id: 'zalm',
    title: 'Feestelijke toastjes',
    subtitle: 'met gerookte zalm.',
    image: '/images/nieuwjaar-zalm.jpg',
    imageAlt: 'Feestelijke hapjes met gerookte zalm',
    photoUrl:
      'https://www.pexels.com/photo/tasty-carrot-appetizers-on-wooden-board-4959894/',
    photoCredit: 'Pexels',
    ingredients: [
      { amount: 3, name: 'toastjes' },
      { amount: 30, name: 'g gerookte zalm' },
      { amount: 25, name: 'g roomkaas' },
      { amount: 0.125, name: 'komkommer' },
      { amount: 0.25, name: 'theelepel citroensap' },
      { amount: 0.25, name: 'eetlepel fijngehakte dille' },
    ],
    extra: 'Peper naar smaak.',
    steps: [
      'Snijd de komkommer in dunne plakjes en de gerookte zalm in kleine stukjes.',
      'Meng de roomkaas met het citroensap en de fijngehakte dille. Voeg peper naar smaak toe.',
      'Bestrijk de toastjes met de roomkaas en leg er een plakje komkommer op.',
      'Verdeel de zalm over de toastjes en werk eventueel af met wat extra dille. Serveer meteen.',
    ],
    tip: 'Maak de toastjes vlak voor het serveren, dan blijven ze lekker krokant.',
  },
  {
    id: 'bladerdeeg',
    title: 'Krokante bladerdeeghapjes',
    subtitle: 'met kaas en spek.',
    image: '/images/nieuwjaar-bladerdeeg.jpg',
    imageAlt: 'Goudbruine bladerdeeghapjes met kaas en spek',
    photoUrl:
      'https://www.pexels.com/photo/baked-breads-263070/',
    photoCredit: 'Pexels',
    ingredients: [
      { amount: 67.5, name: 'g bladerdeeg' },
      { amount: 15, name: 'g roomkaas' },
      { amount: 20, name: 'g geraspte kaas' },
      { amount: 20, name: 'g gebakken spekblokjes' },
      { amount: 0.25, name: 'losgeklopt ei om te bestrijken' },
    ],
    extra: 'Peper naar smaak.',
    steps: [
      'Verwarm de oven voor op 200 °C en bekleed een bakplaat met bakpapier.',
      'Rol het bladerdeeg uit en verdeel de roomkaas er dun over. Strooi de geraspte kaas en gebakken spekblokjes erover.',
      'Rol het deeg vanaf de lange zijde op. Snijd de rol met een scherp mes in plakjes.',
      'Leg de plakjes met wat ruimte ertussen op de bakplaat en bestrijk ze met losgeklopt ei.',
      'Bak 18 à 25 minuten, tot het bladerdeeg gaar en goudbruin is. Laat even afkoelen voor je serveert.',
    ],
    tip: 'Serveer de bladerdeeghapjes lauwwarm op een mooie plank.',
  },
];

function formatAmount(amount: number) {
  return new Intl.NumberFormat('nl-BE', {
    maximumFractionDigits: 2,
  }).format(amount);
}

export default function NieuwjaarshapjesPage() {
  const [selectedId, setSelectedId] = useState('');
  const [persons, setPersons] = useState(4);

  useEffect(() => {
    function updateRecipe() {
      const id = window.location.hash.slice(1);
      setSelectedId(id);
      setPersons(4);
    }

    updateRecipe();

    window.addEventListener('hashchange', updateRecipe);

    return () => {
      window.removeEventListener('hashchange', updateRecipe);
    };
  }, []);

  const recipe = recipes.find((item) => item.id === selectedId);

  return (
    <main className="recipes-page">
      <div className="recipes-inner">
        <Link
          className="recipes-back"
          href="/artikelen/nieuwjaarshapjes"
        >
          ← Terug naar het artikel
        </Link>

        {recipe ? (
          <article className="recipe-card">
            <p className="recipe-eyebrow">
              LIVORA · FEESTELIJKE RECEPTEN
            </p>

            <h1 className="recipe-title">
              {recipe.title}
              <br />
              <em>{recipe.subtitle}</em>
            </h1>

            <img
              src={recipe.image}
              alt={recipe.imageAlt}
              className="recipe-image"
            />

            <p className="recipe-photo-credit">
              Foto:{' '}
              <a
                href={recipe.photoUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {recipe.photoCredit}
              </a>
              {' '}· Sfeerbeeld
            </p>

            <div className="recipe-columns">
              <section className="recipe-ingredients">
                <p className="recipe-eyebrow">
                  DIT HEB JE NODIG
                </p>

                <div className="recipe-person-row">
                  <span>Aantal personen</span>

                  <div className="recipe-person-controls">
                    <button
                      type="button"
                      onClick={() =>
                        setPersons((value) =>
                          Math.max(1, value - 1)
                        )
                      }
                      disabled={persons === 1}
                      aria-label="Een persoon minder"
                    >
                      −
                    </button>

                    <strong aria-live="polite">
                      {persons}
                    </strong>

                    <button
                      type="button"
                      onClick={() =>
                        setPersons((value) =>
                          Math.min(12, value + 1)
                        )
                      }
                      disabled={persons === 12}
                      aria-label="Een persoon meer"
                    >
                      +
                    </button>
                  </div>
                </div>

                <p className="recipe-small">
                  Ongeveer {persons * 3} hapjes
                </p>

                <ul
                  className="recipe-ingredient-list"
                  aria-live="polite"
                >
                  {recipe.ingredients.map((ingredient) => (
                    <li key={ingredient.name}>
                      {formatAmount(ingredient.amount * persons)}{' '}
                      {ingredient.name}
                    </li>
                  ))}
                </ul>

                <p className="recipe-small">
                  {recipe.extra}
                </p>
              </section>

              <section className="recipe-method">
                <p className="recipe-eyebrow">
                  ZO MAAK JE ZE
                </p>

                <h2>
                  Aan de <em>slag.</em>
                </h2>

                <ol className="recipe-steps">
                  {recipe.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>

                <p className="recipe-tip">
                  ✳ <strong>LIVORA-TIP</strong>
                  <br />
                  {recipe.tip}
                </p>
              </section>
            </div>

            <div className="recipes-bottom">
              <Link href="/artikelen/nieuwjaarshapjes">
                ← Terug naar het artikel
              </Link>
            </div>
          </article>
        ) : (
          <section className="recipe-selection">
            <p className="recipe-eyebrow">
              LIVORA · AAN TAFEL
            </p>

            <h1 className="recipe-title">
              Feestelijke <em>hapjes.</em>
            </h1>

            <p>Kies welk recept je wilt bekijken:</p>

            <div className="recipe-choice-links">
              <a href="#champignons">
                Gevulde champignons ↗
              </a>

              <a href="#zalm">
                Toastjes met gerookte zalm ↗
              </a>

              <a href="#bladerdeeg">
                Bladerdeeghapjes met kaas en spek ↗
              </a>
            </div>
          </section>
        )}
      </div>

      <style jsx>{`
        .recipes-page {
          background: #faf7f0;
          color: #171a16;
          padding: 45px 24px 80px;
        }

        .recipes-inner {
          width: 100%;
          max-width: 1050px;
          margin: 0 auto;
        }

        .recipes-back,
        .recipes-bottom a {
          color: #00503b;
          font-size: 13px;
          font-weight: 700;
          text-decoration: none;
        }

        .recipe-card,
        .recipe-selection {
          padding-top: 55px;
        }

        .recipe-eyebrow {
          color: #00503b;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.14em;
          line-height: 1.5;
          text-transform: uppercase;
        }

        .recipe-title {
          margin: 14px 0 25px;
          font-size: clamp(36px, 6vw, 65px);
          line-height: 1.05;
          letter-spacing: -0.04em;
        }

        .recipe-title em,
        .recipe-method h2 em {
          color: #e8563d;
          font-family: Georgia, serif;
          font-weight: 400;
        }

        .recipe-image {
          display: block;
          width: 100%;
          max-height: 440px;
          object-fit: cover;
        }

        .recipe-photo-credit {
          margin: 8px 0 25px;
          color: #6a716b;
          font-size: 12px;
        }

        .recipe-photo-credit a {
          color: #00503b;
        }

        .recipe-columns {
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          gap: 24px;
        }

        .recipe-ingredients {
          padding: 28px;
          background: #edccd7;
        }

        .recipe-method {
          padding: 28px;
          background: #f3ecdf;
        }

        .recipe-person-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 14px;
          margin-top: 22px;
          font-size: 14px;
          font-weight: 700;
        }

        .recipe-person-controls {
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .recipe-person-controls button {
          width: 38px;
          height: 38px;
          border: 0;
          border-radius: 50%;
          background: #00503b;
          color: white;
          font-size: 22px;
          line-height: 1;
          cursor: pointer;
        }

        .recipe-person-controls button:disabled {
          opacity: 0.4;
          cursor: default;
        }

        .recipe-small {
          color: #40584c;
          font-size: 12px;
          line-height: 1.6;
        }

        .recipe-ingredient-list {
          margin: 20px 0;
          padding: 0;
          list-style: none;
        }

        .recipe-ingredient-list li {
          padding: 10px 0;
          border-bottom: 1px solid #d2b1bd;
          font-size: 14px;
          line-height: 1.5;
        }

        .recipe-method h2 {
          margin: 14px 0 20px;
          font-size: 30px;
          letter-spacing: -0.03em;
        }

        .recipe-steps {
          margin: 0;
          padding-left: 24px;
          list-style: decimal outside;
        }

        .recipe-steps li {
          display: list-item;
          margin-bottom: 14px;
          padding-left: 5px;
          font-size: 14px;
          line-height: 1.7;
        }

        .recipe-tip {
          margin: 25px 0 0;
          color: #00503b;
          font-size: 13px;
          line-height: 1.7;
        }

        .recipes-bottom {
          padding: 35px 0 10px;
        }

        .recipe-choice-links {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 12px;
          margin-top: 25px;
        }

        .recipe-choice-links a {
          display: inline-block;
          padding: 14px 20px;
          background: #00503b;
          color: white;
          font-size: 12px;
          font-weight: 700;
          text-decoration: none;
          text-transform: uppercase;
        }

        @media (max-width: 700px) {
          .recipes-page {
            padding: 30px 18px 60px;
          }

          .recipe-card,
          .recipe-selection {
            padding-top: 40px;
          }

          .recipe-columns {
            grid-template-columns: 1fr;
          }

          .recipe-ingredients,
          .recipe-method {
            padding: 22px;
          }
        }
      `}</style>
    </main>
  );
}
