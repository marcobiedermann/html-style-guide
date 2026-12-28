import { Categories, Section } from '../src/components';
import resources from '../src/constants/resources';
import { site } from '../src/constants/site';
import tools from '../src/constants/tools';
import { getCategories } from '../src/lib/content';

export default async function Page() {
  const categories = await getCategories();

  return (
    <>
      <Section>
        <h2>{site.title}</h2>
        <p>{site.description}</p>
      </Section>

      <Categories categories={categories} />

      <Section id="tools">
        <h2>Tools</h2>

        <ul>
          {tools.map((tool) => {
            const { name, url } = tool;

            return (
              <li key={url}>
                <a href={url} target="_blank" rel="noopener noreferrer">
                  {name}
                </a>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section id="resources">
        <h2>Resources</h2>

        <ul>
          {resources.map((resource) => {
            const { name, url } = resource;

            return (
              <li key={url}>
                <a href={url} target="_blank" rel="noopener noreferrer">
                  {name}
                </a>
              </li>
            );
          })}
        </ul>
      </Section>
    </>
  );
}
