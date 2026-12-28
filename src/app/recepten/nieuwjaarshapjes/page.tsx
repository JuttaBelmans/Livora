'use client';

import { useState } from 'react';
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
    photoUrl: 'https://www.pexels.com/photo/baked-breads-263070/',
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

function RecipeCard({ recipe }: { recipe: Recipe }) {
  const [persons, setPersons] = useState(4);

  return (
    <article
      id={recipe.id}
      style={{
        padding: '55px 0',
        borderTop: '1px solid #ded9cf',
        scrollMarginTop: '25px',
      }}
    >
      <p className="recipe-eyebrow">
        LIVORA · FEESTELIJKE RECEPTEN
      </p>

      <h2 className="recipe-title">
        {recipe.title}
        <br />
        <em>{recipe.subtitle}</em>
      </h2>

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
                  setPersons((value) => Math.max(1, value - 1))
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
                  setPersons((value) => Math.min(12, value + 1))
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

          <h3>
            Aan de <em>slag.</em>
          </h3>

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
    </article>
  );
}

export default function NieuwjaarshapjesPage() {
  return (
    <main className="recipes-page">
      <div className="recipes-inner">
        <Link
          className="recipes-back"
          href="/artikelen/nieuwjaarshapjes"
        >
          ← Terug naar het artikel
        </Link>

        <header className="recipes-header">
          <p className="recipe-eyebrow">
            LIVORA · AAN TAFEL
          </p>

          <h1>
            Feestelijke <em>hapjes.</em>
          </h1>

          <p>
            Kies je favoriete recept en pas het aantal personen aan.
            De hoeveelheden veranderen automatisch mee.
          </p>
        </header>

        <nav
          className="recipes-nav"
          aria-label="Kies een recept"
        >
          <a href="#champignons">Champignons</a>
          <a href="#zalm">Zalmtoastjes</a>
          <a href="#bladerdeeg">Bladerdeeghapjes</a>
        </nav>

        {recipes.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}

        <div className="recipes-bottom">
          <Link href="/artikelen/nieuwjaarshapjes">
            ← Terug naar het artikel
          </Link>
        </div>
      </div>

      <style jsx global>{`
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

        .recipes-header {
          max-width: 720px;
          padding: 55px 0 30px;
        }

        .recipes-page .recipe-eyebrow {
          color: #00503b;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.14em;
          line-height: 1.5;
          text-transform: uppercase;
        }

        .recipes-header h1 {
          margin: 14px 0;
          font-size: clamp(42px, 7vw, 78px);
          line-height: 1;
          letter-spacing: -0.05em;
        }

        .recipes-header h1 em,
        .recipes-page .recipe-title em,
        .recipes-page .recipe-method h3 em {
          color: #e8563d;
          font-family: Georgia, serif;
          font-weight: 400;
        }

        .recipes-header > p:last-child {
          color: #5d645e;
          font-size: 16px;
          line-height: 1.7;
        }

        .recipes-nav {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          padding-bottom: 20px;
        }

        .recipes-nav a {
          padding: 11px 16px;
          border: 1px solid #00503b;
          border-radius: 30px;
          color: #00503b;
          font-size: 12px;
          font-weight: 700;
          text-decoration: none;
        }

        .recipes-page .recipe-title {
          margin: 12px 0 25px;
          font-size: clamp(32px, 5vw, 55px);
          line-height: 1.05;
          letter-spacing: -0.04em;
        }

        .recipes-page .recipe-image {
          display: block;
          width: 100%;
          max-height: 440px;
          object-fit: cover;
        }

        .recipes-page .recipe-photo-credit {
          margin: 8px 0 25px;
          color: #6a716b;
          font-size: 12px;
        }

        .recipes-page .recipe-photo-credit a {
          color: #00503b;
        }

        .recipes-page .recipe-columns {
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          gap: 24px;
        }

        .recipes-page .recipe-ingredients {
          padding: 28px;
          background: #edccd7;
        }

        .recipes-page .recipe-method {
          padding: 28px;
          background: #f3ecdf;
        }

        .recipes-page .recipe-person-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 14px;
          margin-top: 22px;
          font-size: 14px;
          font-weight: 700;
        }

        .recipes-page .recipe-person-controls {
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .recipes-page .recipe-person-controls button {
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

        .recipes-page .recipe-person-controls button:disabled {
          opacity: 0.4;
          cursor: default;
        }

        .recipes-page .recipe-small {
          color: #40584c;
          font-size: 12px;
          line-height: 1.6;
        }

        .recipes-page .recipe-ingredient-list {
          margin: 20px 0;
          padding: 0;
          list-style: none;
        }

        .recipes-page .recipe-ingredient-list li {
          padding: 10px 0;
          border-bottom: 1px solid #d2b1bd;
          font-size: 14px;
          line-height: 1.5;
        }

        .recipes-page .recipe-method h3 {
          margin: 14px 0 20px;
          font-size: 30px;
          letter-spacing: -0.03em;
        }

        .recipes-page .recipe-steps {
          margin: 0;
          padding-left: 24px;
          list-style: decimal outside;
        }

        .recipes-page .recipe-steps li {
          display: list-item;
          margin-bottom: 14px;
          padding-left: 5px;
          font-size: 14px;
          line-height: 1.7;
        }

        .recipes-page .recipe-tip {
          margin: 25px 0 0;
          color: #00503b;
          font-size: 13px;
          line-height: 1.7;
        }

        .recipes-bottom {
          padding: 20px 0;
        }

        @media (max-width: 700px) {
          .recipes-page {
            padding: 30px 18px 60px;
          }

          .recipes-page .recipe-columns {
            grid-template-columns: 1fr;
          }

          .recipes-page .recipe-ingredients,
          .recipes-page .recipe-method {
            padding: 22px;
          }
        }
      `}</style>
    </main>
  );
}
