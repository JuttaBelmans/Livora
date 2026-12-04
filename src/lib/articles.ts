import { createReader } from '@keystatic/core/reader';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import config from '../../keystatic.config';

export const reader = createReader(process.cwd(), config);

export async function getArticles() {
  const articles = await reader.collections.artikelen.all();

  const articlesWithCategory = await Promise.all(
    articles.map(async (article) => {
      try {
        const filePath = path.join(
          process.cwd(),
          'src',
          'content',
          'artikelen',
          `${article.slug}.mdoc`,
        );

        const content = await readFile(filePath, 'utf8');

        // Lees de gegevens bovenaan, ook als het bestand
        // begint met een lege regel.
        const frontmatter = content.match(
          /^\s*---\s*\r?\n([\s\S]*?)\r?\n---/,
        )?.[1];

        const categoryMatch = frontmatter?.match(
          /^category:\s*["']?(Lifestyle|Mode|Beauty)["']?\s*$/im,
        );

        const categoryName = categoryMatch?.[1]?.toLowerCase();

        const category =
          categoryName === 'lifestyle'
            ? 'Lifestyle'
            : categoryName === 'mode'
              ? 'Mode'
              : categoryName === 'beauty'
                ? 'Beauty'
                : article.entry.category;

        return {
          ...article,
          entry: {
            ...article.entry,
            category,
          },
        };
      } catch {
        // Als het bestand niet kan worden gelezen,
        // gebruik dan de gegevens van Keystatic.
        return article;
      }
    }),
  );

  return articlesWithCategory.sort((a, b) =>
    (b.entry.publishedAt ?? '').localeCompare(
      a.entry.publishedAt ?? '',
    ),
  );
}

export async function getArticle(slug: string) {
  return reader.collections.artikelen.read(slug);
}

export function formatDate(date: string) {
  return new Intl.DateTimeFormat('nl-BE', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(`${date}T12:00:00`));
}
