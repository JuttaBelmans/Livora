import Image from 'next/image';
import Link from 'next/link';
import ArticleCard from '@/components/ArticleCard';
import LivoraPoll from '@/components/LivoraPoll';
import BookQuiz from '@/components/BookQuiz';
import { getArticles } from '@/lib/articles';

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

async function getWeather(): Promise<Weather | null> {
  try {
    const response = await fetch(
      'https://api.open-meteo.com/v1/forecast?latitude=51.2194&longitude=4.4025&current=temperature_2m,weather_code&timezone=Europe%2FBrussels',
      {
        cache: 'no-store',
        signal: AbortSignal.timeout(5000),
      },
    );

    if (!response.ok) {
      return null;
    }

    const data = await response.json();

    if (
      typeof data.current?.temperature_2m !== 'number' ||
      typeof data.current?.weather_code !== 'number'
    ) {
      return null;
    }

    return {
      temperature: data.current.temperature_2m,
      code: data.current.weather_code,
    };
  } catch {
    return null;
  }
}

export default async function HomePage() {
  const [articles, weather] = await Promise.all([
    getArticles(),
    getWeather(),
  ]);

  const weatherDetails = weather
    ? getWeatherDescription(weather.code)
    : null;

  const featured =
    articles.find((article) => article.slug === 'digitale-rust') ??
    articles.find((article) => article.entry.featured) ??
    articles[0];

  const others = articles
    .filter((article) => article.slug !== featured?.slug)
    .slice(0, 6);

  const categories = [
    {
      name: 'Lifestyle',
      number: '01',
      description: 'Ideeën voor een leven dat bij jou past.',
      color: 'category-pink',
      symbol: '✳',
    },
    {
      name: 'Mode',
      number: '02',
      description: 'Stijl, trends en jouw eigen verhaal.',
      color: 'category-blue',
      symbol: '✺',
    },
    {
      name: 'Beauty',
      number: '03',
      description: 'Een beetje extra aandacht voor jezelf.',
      color: 'category-green',
      symbol: '✿',
    },
  ];

  return (
    <main className="home-page">
      <section className="hero-wrap">
        <div className="hero-topline">
          <span>Een magazine voor jouw moment</span>
          <span>Est. 2026 · België</span>
        </div>

        {featured ? (
          <Link className="hero" href={'/artikelen/' + featured.slug}>
            {featured.entry.imageUrl && (
              <Image
                src={featured.entry.imageUrl}
                alt={featured.entry.imageAlt}
                fill
                priority
                sizes="100vw"
              />
            )}

            <div className="hero-shade" />

            <div className="hero-content">
              <span className="hero-label">
                <span className="hero-label-dot" />
                Uitgelicht · {featured.entry.category}
              </span>

              <p className="hero-pretitle">
                Ontdek de wereld van Livora
              </p>

              <h1>
                Inspiratie
                <br />
                voor jouw
                <br />
                <em>eigen leven.</em>
              </h1>

              <p className="hero-description">
                {featured.entry.excerpt}
              </p>

              <span className="hero-button">
                Lees het verhaal <span aria-hidden="true">↗</span>
              </span>
            </div>

            <span className="hero-side-note">
              LIVE · LOVE · LIVORA
            </span>
          </Link>
        ) : (
          <div className="hero-empty">
            <div className="hero-empty-decoration">✳</div>

            <p className="eyebrow">Welkom bij Livora</p>

            <h1>
              Een wereld
              <br />
              vol <em>inspiratie.</em>
            </h1>

            <p>
              Ontdek verhalen die jouw dagelijkse leven mooier maken.
            </p>

            <Link className="hero-button" href="/artikelen">
              Ontdek Livora <span aria-hidden="true">↗</span>
            </Link>
          </div>
        )}
      </section>

      <section className="intro-strip">
        <span className="intro-star">✳</span>
        <p>Jouw leven. Jouw stijl. Jouw verhaal.</p>
        <span className="intro-caption">Welkom bij Livora</span>
        <span className="intro-star">✳</span>
      </section>

      <section className="welcome-section content-width">
        <div className="welcome-copy">
          <p className="eyebrow">Een beetje meer Livora</p>

          <h2>
            Het leven is
            <br />
            mooier met
            <br />
            <em>inspiratie.</em>
          </h2>

          <p className="welcome-description">
            Van kleine geluksmomenten tot nieuwe ontdekkingen.
            Livora verzamelt inspiratie over lifestyle, mode en beauty.
            Voor vrouwen die graag ontdekken, dromen en hun eigen weg volgen.
          </p>

          <Link className="dark-link" href="/artikelen">
            Ontdek onze verhalen <span aria-hidden="true">↗</span>
          </Link>
        </div>

        <div className="welcome-art">
          <div className="welcome-color-shape shape-one" />
          <div className="welcome-color-shape shape-two" />

          <div className="welcome-sticker">
            <span>YOUR</span>
            <strong>daily</strong>
            <span>INSPIRATION</span>
          </div>

          <span className="welcome-art-caption">
            MADE FOR YOU · LIVORA
          </span>
        </div>
      </section>

      <section className="category-band">
        <div className="content-width">
          <div className="category-heading">
            <div>
              <p className="eyebrow">Ontdek jouw wereld</p>

              <h2>
                Waar word
                <br />
                jij <em>blij van?</em>
              </h2>
            </div>

            <span className="category-heading-mark">✳</span>
          </div>

          <div className="category-links">
            {categories.map((category) => (
              <Link
                key={category.name}
                className={`category-card ${category.color}`}
                href={`/artikelen?rubriek=${category.name}`}
              >
                <div className="category-card-top">
                  <span>{category.number} / 03</span>

                  <span className="category-symbol">
                    {category.symbol}
                  </span>
                </div>

                <div className="category-card-bottom">
                  <h3>{category.name}</h3>
                  <p>{category.description}</p>

                  <span
                    className="category-arrow"
                    aria-hidden="true"
                  >
                    ↗
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section
        style={{
          backgroundColor: '#f1c7d5',
          padding: '70px 24px',
        }}
      >
        <div
          style={{
            maxWidth: '1200px',
            margin: '0 auto',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '30px',
          }}
        >
          <div style={{ maxWidth: '650px' }}>
            <p
              style={{
                color: '#004632',
                fontSize: '12px',
                fontWeight: 'bold',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
              }}
            >
              ✳ Een beetje magie voor jou
            </p>

            <h2
              style={{
                color: '#153c2c',
                fontSize: 'clamp(38px, 6vw, 68px)',
                lineHeight: '1',
                letterSpacing: '-0.04em',
                margin: '18px 0',
              }}
            >
              Ontdek jouw <em>maandhoroscoop.</em>
            </h2>

            <p
              style={{
                color: '#153c2c',
                fontSize: '16px',
                lineHeight: '1.7',
              }}
            >
              Wat staat er voor jou geschreven in de sterren?
              Kies je verjaardag en ontdek wat deze maand voor
              jouw sterrenbeeld in petto heeft.
            </p>
          </div>

          <a
            href="/horoscoop-livora.html"
            style={{
              display: 'inline-block',
              backgroundColor: '#ef5638',
              color: '#ffffff',
              padding: '18px 28px',
              borderRadius: '40px',
              fontSize: '12px',
              fontWeight: 'bold',
              letterSpacing: '0.08em',
              textDecoration: 'none',
              textTransform: 'uppercase',
            }}
          >
            Bekijk jouw horoscoop ↗
          </a>
        </div>
      </section>

      <section className="section-block content-width">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Met liefde geselecteerd</p>

            <h2>
              Verhalen om
              <br />
              <em>van te genieten.</em>
            </h2>
          </div>

          <Link className="text-link" href="/artikelen">
            Alle artikelen <span aria-hidden="true">↗</span>
          </Link>
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-start',
            gap: '32px',
          }}
        >
          <div style={{ flex: '1 1 600px', minWidth: 0 }}>
            {others.length > 0 ? (
              <div className="article-grid">
                {others.map(({ slug, entry }) => (
                  <ArticleCard key={slug} slug={slug} {...entry} />
                ))}
              </div>
            ) : (
              <div className="empty-note">
                <span>✳</span>

                <p>
                  Binnenkort vind je hier nieuwe verhalen van Livora.
                </p>

                <Link href="/artikelen">
                  Ontdek onze artikelen ↗
                </Link>
              </div>
            )}
          </div>

          <div
            style={{
              flex: '1 1 270px',
              maxWidth: '310px',
            }}
          >
            <LivoraPoll />

            <aside
              aria-label="Het weer in Antwerpen"
              style={{
                width: '100%',
                marginTop: '20px',
                padding: '25px',
                backgroundColor: '#f7f2e9',
                border: '1px solid #e8dfd3',
                color: '#171715',
                boxSizing: 'border-box',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  gap: '12px',
                }}
              >
                <div>
                  <p
                    style={{
                      margin: 0,
                      color: '#00503b',
                      fontSize: '10px',
                      fontWeight: 'bold',
                      letterSpacing: '0.13em',
                      textTransform: 'uppercase',
                    }}
                  >
                    Antwerpen · België
                  </p>

                  <p
                    style={{
                      margin: '9px 0 0',
                      color: '#77736c',
                      fontSize: '12px',
                    }}
                  >
                    Het weer van vandaag
                  </p>
                </div>

                {weatherDetails && (
                  <span
                    role="img"
                    aria-label={weatherDetails.description}
                    style={{
                      fontSize: '38px',
                      lineHeight: 1,
                    }}
                  >
                    {weatherDetails.icon}
                  </span>
                )}
              </div>

              {weather && weatherDetails ? (
                <>
                  <p
                    style={{
                      margin: '24px 0 3px',
                      fontSize: '58px',
                      fontWeight: 800,
                      letterSpacing: '-0.06em',
                      lineHeight: 1,
                    }}
                  >
                    {Math.round(weather.temperature)}°
                  </p>

                  <p
                    style={{
                      margin: '8px 0',
                      fontFamily: 'Georgia, serif',
                      fontSize: '21px',
                    }}
                  >
                    {weatherDetails.description}
                  </p>
                </>
              ) : (
                <p
                  style={{
                    margin: '24px 0 10px',
                    color: '#77736c',
                    fontSize: '13px',
                  }}
                >
                  Het weer is even niet beschikbaar.
                </p>
              )}

              <p
                style={{
                  color: '#77736c',
                  fontSize: '12px',
                  lineHeight: 1.6,
                }}
              >
                Ontdek welk outfit- en skincareadvies past bij het weer.
              </p>

              <Link
                href="/weer"
                style={{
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
                }}
              >
                Ontdek meer ↗
              </Link>
            </aside>

            <BookQuiz />
          </div>
        </div>
      </section>

      <section className="quote-band">
        <span className="quote-decoration">“</span>

        <p>Maak ruimte voor de dingen die jou laten stralen.</p>

        <span className="quote-caption">
          A LITTLE REMINDER FROM LIVORA
        </span>

        <span className="quote-flower">✿</span>
      </section>

      <section className="newsletter-teaser content-width">
        <div>
          <p className="eyebrow">Blijf geïnspireerd</p>

          <h2>
            Elke dag een
            <br />
            beetje <em>mooier.</em>
          </h2>

          <p>
            Laat je verrassen door nieuwe verhalen, frisse ideeën
            en inspiratie uit de wereld van Livora.
          </p>
        </div>

        <Link className="newsletter-button" href="/artikelen">
          Ontdek Livora <span aria-hidden="true">↗</span>
        </Link>

        <span className="newsletter-decoration">L</span>
      </section>
    </main>
  );
}
