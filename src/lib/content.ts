import { readFile, readdir } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';
import matter from 'gray-matter';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import rehypePrism from 'rehype-prism-plus';
import rehypeSlug from 'rehype-slug';
import rehypeStringify from 'rehype-stringify';
import remarkGfm from 'remark-gfm';
import remarkParse from 'remark-parse';
import remarkRehype from 'remark-rehype';
import { unified } from 'unified';
import type { Element, Root } from 'hast';

const DATA_DIR = join(process.cwd(), 'src', 'data');

interface RenderedMarkdown {
  html: string;
}

interface Example {
  id: string;
  childMarkdownRemark: RenderedMarkdown;
}

interface Frontmatter {
  title: string;
  categories: string[];
  bad?: Example;
  good?: Example;
}

interface Item {
  id: string;
  html: string;
  frontmatter: Frontmatter;
}

interface Edge {
  node: Item;
}

interface Category {
  fieldValue: string;
  edges: Edge[];
}

const processor = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkRehype)
  .use(rehypeSlug)
  .use(rehypeAutolinkHeadings, { behavior: 'append' })
  .use(rehypeInlineCodeLanguage)
  .use(rehypePrism)
  .use(rehypeStringify);

async function render(markdown: string): Promise<string> {
  const file = await processor.process(markdown);

  return String(file);
}

function rehypeInlineCodeLanguage() {
  return (tree: Root) => {
    const visit = (node: Root | Element, parent?: Element) => {
      if (node.type === 'element' && node.tagName === 'code' && parent?.tagName !== 'pre') {
        node.properties.className = ['language-text'];
      }

      node.children.forEach((child) => {
        if (child.type === 'element') {
          visit(child, node.type === 'element' ? node : undefined);
        }
      });
    };

    visit(tree);
  };
}

async function findIndexFiles(directory: string): Promise<string[]> {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(
    entries.map((entry) => {
      const path = join(directory, entry.name);

      if (entry.isDirectory()) {
        return findIndexFiles(path);
      }

      return entry.name === 'index.md' ? [path] : [];
    }),
  );

  return nested.flat().sort();
}

async function readExample(itemDirectory: string, file: string | undefined): Promise<Example | undefined> {
  if (!file) {
    return undefined;
  }

  const raw = await readFile(join(itemDirectory, file), 'utf8');
  const { content } = matter(raw);

  return {
    id: relative(DATA_DIR, join(itemDirectory, file)).split(sep).join('/'),
    childMarkdownRemark: { html: await render(content) },
  };
}

async function readItem(indexFile: string): Promise<Item> {
  const itemDirectory = join(indexFile, '..');
  const raw = await readFile(indexFile, 'utf8');
  const { content, data } = matter(raw);
  const frontmatter = data as { title: string; categories: string[]; bad?: string; good?: string };

  const bad = await readExample(itemDirectory, frontmatter.bad);
  const good = await readExample(itemDirectory, frontmatter.good);

  return {
    id: relative(DATA_DIR, indexFile).split(sep).join('/'),
    html: await render(content),
    frontmatter: {
      title: frontmatter.title,
      categories: frontmatter.categories,
      bad,
      good,
    },
  };
}

async function readItems(): Promise<Item[]> {
  const indexFiles = await findIndexFiles(DATA_DIR);

  return Promise.all(indexFiles.map(readItem));
}

export async function getCategories(): Promise<Category[]> {
  const items = await readItems();
  const groups = new Map<string, Edge[]>();

  items.forEach((item) => {
    item.frontmatter.categories.forEach((category) => {
      groups.set(category, [...(groups.get(category) ?? []), { node: item }]);
    });
  });

  return [...groups.keys()].sort().map((fieldValue) => ({
    fieldValue,
    edges: (groups.get(fieldValue) ?? []).sort((a, b) => a.node.id.localeCompare(b.node.id)),
  }));
}

export async function getDistinctCategories(): Promise<string[]> {
  return (await getCategories()).map((category) => category.fieldValue);
}
