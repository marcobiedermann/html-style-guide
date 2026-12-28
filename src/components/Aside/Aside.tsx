import type { HTMLAttributes, JSX, ReactNode } from 'react';
import styles from './aside.module.css';

interface AsideProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

function Aside(props: AsideProps): JSX.Element {
  return <aside className={styles.aside} {...props} />;
}

export type { AsideProps };
export default Aside;
