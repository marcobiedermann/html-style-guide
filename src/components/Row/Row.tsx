import type { HTMLAttributes, JSX, ReactNode } from 'react';
import styles from './row.module.css';

interface RowProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

function Row(props: RowProps): JSX.Element {
  return <div className={styles.row} {...props} />;
}

export type { RowProps };
export default Row;
