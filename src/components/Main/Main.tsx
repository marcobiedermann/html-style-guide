import type { HTMLAttributes, JSX, ReactNode } from 'react';
import styles from './main.module.css';

interface MainProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

function Main(props: MainProps): JSX.Element {
  return <main className={styles.main} {...props} />;
}

export type { MainProps };
export default Main;
