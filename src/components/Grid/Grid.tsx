import type { HTMLAttributes, JSX, ReactNode } from 'react';
import styles from './grid.module.css';

interface GridProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

function Grid(props: GridProps): JSX.Element {
  return <div className={styles.grid} {...props} />;
}

export type { GridProps };
export default Grid;
