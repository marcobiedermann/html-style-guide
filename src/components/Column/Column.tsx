import type { HTMLAttributes, JSX, ReactNode } from 'react';
import styles from './column.module.css';

interface ColumnProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

function Column(props: ColumnProps): JSX.Element {
  return <div className={styles.column} {...props} />;
}

export type { ColumnProps };
export default Column;
