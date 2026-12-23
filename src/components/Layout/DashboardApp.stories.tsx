import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { DashboardApp, PageProps, PagesGroup, ExternalLink } from '../..';
import { DSL_DashboardPage as DashboardPage} from '../DashboardPage/Page';
import type { ThemeName } from '../../theme';

const meta = {
  title: 'Layout/DashboardApp',
  component: DashboardApp,
} satisfies Meta<typeof DashboardApp>;

export default meta;

type Story = StoryObj<typeof meta>;

const DemoPage:React.FC<PageProps> = ({})=> (
   <DashboardPage />
)

export const Default: Story = {
  decorators: [
    (Story, context) => (
      <Story
        args={{
          ...context.args,
          theme: (context.globals.themeName as ThemeName) ?? 'geo2france',
        }}
      />
    ),
  ],
  args:{
        title:"Mon tableau de bord",
        logo:"https://www.geo2france.fr/public/logo-g2f.png",
        subtitle:"Sous-titre",
        children:[<PagesGroup title='Groupe de dashboards' icon="clarity:blocks-group-line">
                    <DemoPage title="Dashboard 1" icon="icon-park-solid:web-page" />
                    <DemoPage title="Dashboard 2" icon="icon-park-solid:web-page" path='autre-path/demo' />
                 </PagesGroup>,
                <DemoPage title="Dashboard 3" icon="icon-park-solid:web-page" />
        ],
        brands:[{name:"Acme", logo:"https://static.wikia.nocookie.net/fictionalcompanies/images/c/c2/ACME_Corporation.png/revision/latest?cb=20230628025220", height: 56},
            {name:"WB", url:"https://www.warnerbros.com/", logo:"https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Warner_Bros._logo_2023.svg/langfr-960px-Warner_Bros._logo_2023.svg.png", height: 40}
        ],
        footerSlider: false,
        disablePoweredBy: false
    },
  argTypes: {
    children: {
        control: { disabled: true },
        table: { readonly: true }
    },
    theme: {
        table: { disable: true },
        control: { disabled: true },
    },
    routes: { // Deprecated
        table: { disable: true },
        control: { disabled: true },
    }
  }

}

/** Navigation interne et liens externes */
export const ExternalLinks: Story = {
  ...Default,
  args: {
    ...Default.args,
    children: [
      <DemoPage title="Accueil" icon="akar-icons:home-alt1" />,

      <DemoPage
        title="Page dans un nouvel onglet"
        target="_blank"
      />,

      <ExternalLink
        title="Lien externe"
        href="https://www.geo2france.fr/"
      />,

      <ExternalLink
        title="Lien externe dans un nouvel onglet"
        href="https://www.geo2france.fr/"
        target="_blank"
        icon="ri:external-link-line"
      />,

      <PagesGroup title="Groupe de pages">
        <DemoPage title="Page interne" />
        <ExternalLink
          title="Lien externe"
          href="https://www.geo2france.fr/"
          target="_blank"
        />
      </PagesGroup>
    ]
  }
}