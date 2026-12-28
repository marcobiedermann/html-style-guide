import type { HTMLAttributes, JSX, ReactNode } from 'react';
import styles from './footer.module.css';

interface FooterProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

function Footer(props: FooterProps): JSX.Element {
  return <footer className={styles.footer} {...props} />;
}

export type { FooterProps };
export default Footer;
