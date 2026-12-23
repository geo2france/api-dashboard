import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { Layout } from "antd";
const { Content } = Layout;
import { HashRouter, Outlet, Route, Routes } from "react-router-dom";
import { Partner, RouteConfig } from "../../types";
import DashboardSider from "./Sider";
import { ErrorComponent } from "./Error";
import { DasbhoardFooter } from "./Footer";
import { Children, createContext, isValidElement, ReactElement, ReactNode } from "react";
import { HelmetProvider } from "react-helmet-async";
import { createDatasetRegistry } from "../Dataset/hooks";
import { DatasetRegistryContext } from "../Dataset/context";
import { ControlContext, CreateControlesRegistry } from "../Control/Control";
import slug from 'slug'
import { generateRoutes, getFirstValidElement } from "../../utils/route_utils";
import renderIcon from "../../utils/icon";
import { ThemeProvider } from "../../theme";
import type { ThemeName, ThemeMode } from "../../theme";
import type { VisualIdentityThemeBundle, VisualIdentityTokens, VisualIdentityShorthand } from "../../theme/visual-identity/types";

const queryClient = new QueryClient()


interface AppContextProps {
    title?: string;
    subtitle?: string;
    logo?: string;
}

export interface PageProps {
  title?: string

  /** Chemin de la page, utilisé dans l'url.
   * Optionnel, si non renseigné, construit à partir du title (slug).*/
  path?: string

  /** URL d'un lien externe. */
  href?: string

  /** Mode d'ouverture du lien. Par défaut, dans l'onglet courant. */
  target?: "_self" | "_blank"

  /** Icône de la page. 
   * Composant ou nom (iconify) de l'icone */
  icon?: ReactElement | string

  hidden?: boolean
  children?: ReactNode
}
  
export const AppContext = createContext<AppContextProps>({});  

export interface DashboardConfig {
  /** Pages de dashboard. La première page sera également l'index (homepage) */
  children?: ReactElement<PageProps> | ReactElement<PageProps>[];


  /**
  * Titre principal du tableau de bord (affiché dans le header ou le titre de page).
  */
  title?: string;

  /**
   * Sous-titre du tableau de bord (optionnel, peut être affiché sous le titre principal).
  */
  subtitle?: string;

  /**
   * Liste des routes de l'application (chaque route correspond à une page du tableau de bord).
   * @deprecated since 1.22. Use DashboardApp childrens.
  */
  routes?: RouteConfig[];

  /**
   * Preset de thème (`'geo2france'` ou `'neutral'`).
   *
   * @default 'geo2france'
  */
  theme?: ThemeName;

  /**
   * Identité visuelle personnalisée. Accepte un `VisualIdentityThemeBundle`, `VisualIdentityTokens` ou `VisualIdentityShorthand`.
   * Priorité sur `theme` si les deux sont fournis.
   */
  visualIdentity?: VisualIdentityThemeBundle | VisualIdentityTokens | VisualIdentityShorthand;

  /**
   * Mode d'affichage : `'auto'` (suit l'OS), `'light'` ou `'dark'`.
   *
   * Forcer `'light'` ou `'dark'` rend ce mode autoritaire et **masque
   * automatiquement** le bouton de changement de mode (l'utilisateur final ne
   * peut plus en changer). `'auto'` (défaut) affiche le bouton.
   *
   * @default 'auto'
   */
  themeMode?: ThemeMode;

  /**
   * URL ou chemin du logo à afficher dans le tableau de bord.
  */
  logo?: string;

  /**
   * Liste optionnelle de partenaires ou marques à afficher dans le footer ou ailleurs.
  */
  brands?: Partner[];

  /**
   * Active ou désactive le mode “slider” dans le pied de page (faire défiler les logos de partenaires).
  */
  footerSlider?: boolean;

  /** 
   * Désactiver la mention à Géo2France 
   */
  disablePoweredBy?: boolean;
}

/** Composant principal de l'application.
 * 
 * Les enfants de l'application sont les différentes pages de tableau de bord.
 * La configuration globale de l'application (nom, style, etc.) se fait via les propriétés.
 */
const DashboardApp: React.FC<DashboardConfig> = ({children, theme, visualIdentity, themeMode, routes: routes_legacy, logo, brands, footerSlider, title, subtitle, disablePoweredBy=false}:DashboardConfig) => {

    const context_values = { title, subtitle, logo };

    const pages = Children.toArray(children)
                          .filter(isValidElement) as ReactElement<PageProps>[];

    const routes:RouteConfig[] = pages.length >= 1 ? pages.map((page, idx) => {
      if (typeof(page.type) != 'string' && page.type.name == PagesGroup.name ){ // Groupe
        return ({
            label: page.props.title ?? String(idx), 
            path: page.props.path ?? slug(page.props.title ?? String(idx)),
            element:undefined, // Pas de route pour les groupes
            hidden:page.props.hidden ?? false,
            icon: renderIcon(page.props.icon),
            children: Children.toArray(page.props.children)?.map( (c:any, idx) => (
              { 
                label: c.props.title, // A factoriser avec les pages hors groupes
                path: c.props.path ?? slug(c.props.title ?? idx),
                element:c,
                hidden:c.props.hidden ?? false,
                icon:renderIcon(c.props.icon),                
                href: c.props.href,
                target: c.props.target,
              }
            )
            )
        })
      }else { //Pages directes (sans groupe)
              return ({ 
                    label: page.props.title ?? String(idx),
                    path: page.props.path ?? slug(page.props.title ?? String(idx)),
                    element:page,
                    hidden:page.props.hidden ?? false,
                    icon:renderIcon(page.props.icon),
                    href: page.props.href,
                    target: page.props.target
                })
      }
    }) : routes_legacy ?? [] ; // Pour rétro-compatibiltié

    const route_tree = generateRoutes(routes)
    
    return (
        <QueryClientProvider client={queryClient}>
          <ThemeProvider theme={theme} visualIdentity={visualIdentity} mode={themeMode}>
          <HelmetProvider>
          <AppContext.Provider value={ context_values }>
            <DatasetRegistryContext.Provider value={ createDatasetRegistry() } >
            <ControlContext.Provider value={CreateControlesRegistry()}>

              <HashRouter>
                  <Routes>
                    <Route
                          element={
                                  <Layout hasSider  style={{ minHeight: '100vh' }}>
                                      <DashboardSider route_config={routes} poweredBy={!disablePoweredBy}/>
                                      <Layout> 
                                      <Content style={{width:"100%"}}>
                                          <Outlet />
                                      </Content>
                                      <DasbhoardFooter brands={brands} slider={footerSlider} />
                                      </Layout> 
                                  </Layout>
                          }
                      >
                      <Route index element={getFirstValidElement(route_tree) } />
                      {route_tree}
                      <Route path="*" element={<ErrorComponent />} />
                    </Route>
                  </Routes>
              </HashRouter>
            </ControlContext.Provider>
            </DatasetRegistryContext.Provider>
          </AppContext.Provider>
          </HelmetProvider>
          </ThemeProvider>
        </QueryClientProvider>
    )
}

export default DashboardApp;

/** Regrouper des pages dans le menu */
export const PagesGroup:React.FC<PageProps> = ({children}:PageProps) => {
  return children
}

interface ExternalLinkProps extends PageProps {
  href: string
}

/** Ajouter un lien externe dans le menu */
export const ExternalLink: React.FC<ExternalLinkProps> = () => {
  return null
}