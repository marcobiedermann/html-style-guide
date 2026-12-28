import type { HTMLAttributes, JSX, ReactNode } from 'react';
import styles from './content.module.css';

interface ContentProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

function Content(props: ContentProps): JSX.Element {
  return <div className={styles.content} {...props} />;
}

export type { ContentProps };
export default Content;
