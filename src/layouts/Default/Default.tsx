import { startCase } from 'lodash-es';
import Image from 'next/image';
import type { ReactNode } from 'react';
import { Aside, Content, Footer, GitHub, Grid, Header, Main, Navigation } from '../../components';
import { basePath, site } from '../../constants/site';

interface DefaultProps {
  children: ReactNode;
  distinct: string[];
}

function Default(props: DefaultProps) {
  const { children, distinct } = props;

  return (
    <>
      <Header>
        <GitHub url={site.githubUrl} />
        <h1>{site.title}</h1>
        <Image src={`${basePath}/images/html5.svg`} alt="HTML5 Logo" width={160} height={183} unoptimized />
      </Header>

      <Content>
        <Main>{children}</Main>

        <Aside>
          <Navigation
            routes={[...distinct, 'tools', 'resources'].map((route) => ({
              name: startCase(route),
              path: `#${route}`,
            }))}
          />
        </Aside>
      </Content>

      <Footer>
        <Grid>
          <p>
            <a href={site.githubUrl} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </p>
        </Grid>
      </Footer>
    </>
  );
}

export type { DefaultProps };
export default Default;
