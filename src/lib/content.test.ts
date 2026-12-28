import { describe, expect, it } from 'vitest';
import { getCategories, getDistinctCategories } from './content';

describe('getCategories', () => {
  it('groups items by category in alphabetical order', async () => {
    const categories = await getCategories();

    const names = categories.map((category) => category.fieldValue);
    expect(names).toEqual([...names].sort());
    expect(names).toContain('tag');
    expect(names).toContain('anchor');
  });

  it('sorts items within a category by slug', async () => {
    const tags = (await getCategories()).find((category) => category.fieldValue === 'tag');

    const titles = tags?.edges.map((edge) => edge.node.frontmatter.title);
    expect(titles).toEqual(['Closing tags', 'Empty', 'Newline', 'Self-closing', 'Tag Case']);
  });

  it('renders bad and good examples to HTML', async () => {
    const tags = (await getCategories()).find((category) => category.fieldValue === 'tag');
    const empty = tags?.edges.find((edge) => edge.node.frontmatter.title === 'Empty');

    const goodHtml = empty?.node.frontmatter.good?.childMarkdownRemark.html;

    expect(goodHtml).toContain('<pre');
    expect(goodHtml).toContain('language-html');
    expect(empty?.node.html).toContain('Tags must not be empty.');
  });

  it('labels inline code as language-text so the Prism theme styles it', async () => {
    const anchor = (await getCategories()).find((category) => category.fieldValue === 'anchor');
    const external = anchor?.edges.find((edge) => edge.node.frontmatter.title === 'External links');

    expect(external?.node.html).toContain('<code class="language-text">rel="noopener"</code>');
  });
});

describe('getDistinctCategories', () => {
  it('returns every category name once', async () => {
    const distinct = await getDistinctCategories();

    expect(new Set(distinct).size).toBe(distinct.length);
    expect(distinct).toContain('tag');
  });
});
