import type { HTMLAttributes, JSX, ReactNode } from 'react';
import styles from './section.module.css';

interface SectionProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

function Section(props: SectionProps): JSX.Element {
  return <section className={styles.section} {...props} />;
}

export type { SectionProps };
export default Section;
