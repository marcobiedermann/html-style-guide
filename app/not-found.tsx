import Link from 'next/link';
import { Section } from '../src/components';

export default function NotFound() {
  return (
    <Section>
      <h2>Page not found</h2>
      <p>
        <Link href="/">Back to the style guide</Link>
      </p>
    </Section>
  );
}
