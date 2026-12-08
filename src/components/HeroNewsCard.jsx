import { NEWS_ITEMS } from '../data/news';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function formatToday() {
  const now = new Date();
  return `${WEEKDAYS[now.getDay()]}, ${now.getDate()} ${MONTHS[now.getMonth()]} ${now.getFullYear()}`;
}

export default function HeroNewsCard() {
  const todayLabel = formatToday();

  return (
    <section className="hero-news-card glossy-card" aria-label="Today's top news">
      <header className="hero-news__header">
        <h2 className="hero-news__title">Today&apos;s Top News</h2>
        <p className="hero-news__date">{todayLabel}</p>
      </header>

      <ul className="hero-news__list">
        {NEWS_ITEMS.map((item) => (
          <li key={item.id} className="hero-news__item">
            <h3 className="hero-news__headline">
              {item.url ? (
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-news__link"
                >
                  {item.title}
                </a>
              ) : (
                <span className="hero-news__plain">{item.title}</span>
              )}
            </h3>
            <p className="hero-news__meta">
              {item.source}, {item.publishedAt}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
