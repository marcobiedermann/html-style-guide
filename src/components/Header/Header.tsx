import type { HTMLAttributes, JSX, ReactNode } from 'react';
import styles from './header.module.css';

interface HeaderProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

function Header(props: HeaderProps): JSX.Element {
  return <header className={styles.header} {...props} />;
}

export type { HeaderProps };
export default Header;
