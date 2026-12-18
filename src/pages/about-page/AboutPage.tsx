import styles from './AboutPage.module.css';
import { PageHeader } from '../../components/page-header/PageHeader';
import type { LinkCardProps } from '../../components/link-card/link-card-props';
import { LinkCard } from '../../components/link-card/LinkCard';

const AUTHOR = {
  name: 'Alena',
  role: 'Student · RS School React course, 2026 Q4',
  github: 'AlenaVP',
};

const LINKS: LinkCardProps[] = [
  { label: 'Course', title: 'RS School React course', href: 'https://rs.school/courses/reactjs' },
  { label: 'Data', title: 'The Rick and Morty API', href: 'https://rickandmortyapi.com/' },
];

const TECHNOLOGIES = [
  'React 19',
  'React Router',
  'TypeScript',
  'Vite',
  'Vitest + RTL',
  'Playwright',
];

export function AboutPage() {
  return (
    <article className={styles.page}>
      <PageHeader eyebrow="About" title="Character catalog">
        <p className={styles.lead}>
          A single-page app with client-side routing: a paginated character list, details next to
          the list, search and pagination kept in the URL. Built for Task 2 of the RS School React
          course.
        </p>
      </PageHeader>

      <section className={styles.author}>
        <span className={styles.avatar} aria-hidden="true">
          {AUTHOR.name.charAt(0)}
        </span>
        <div className={styles.authorText}>
          <p className={styles.label}>Author</p>
          <h2 className={styles.name}>{AUTHOR.name}</h2>
          <p className={styles.role}>
            {AUTHOR.role} ·{' '}
            <a href={`https://github.com/${AUTHOR.github}`}>github.com/{AUTHOR.github}</a>
          </p>
        </div>
      </section>

      <div className={styles.links}>
        {LINKS.map((link) => (
          <LinkCard key={link.href} {...link} />
        ))}
      </div>

      <section className={styles.stack}>
        <h2 className={styles.label}>Built with</h2>
        <ul className={styles.chips}>
          {TECHNOLOGIES.map((t) => (
            <li key={t} className={styles.chip}>
              {t}
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
