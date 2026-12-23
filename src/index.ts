// Hooks
export { useChartEvents, useChartActionHightlight  } from "./utils/usecharthightlight";
export {  useSearchParamsState } from "./utils/useSearchParamsState";
export { useChartExport  } from "./utils/usechartexports";
export { useApi } from "./utils/useApi";
export { useChartData, useDashboardElement, useNoData } from "./components/DashboardElement/hooks";
export { useMapControl } from "./utils/useMapControl";
export { useHighlight, useSetHighlight, useApplyEchartsHighlight} from "./utils/useHighlight"

// Helpers
export { BaseRecordToGeojsonPoint } from "./utils/baserecordtogeojsonpoint"
export {useCardStyles} from "./utils/cardStyles"
export { merge_others } from "./utils/merge_others"
export { aggregator } from "./utils/aggregator"

// Components
import KeyFigure from "./components/KeyFigure/KeyFigure"
import LoadingContainer  from "./components/LoadingContainer/LoadingContainer"
import FlipCard from "./components/FlipCard/FlipCard"
import Attribution from "./components/Attributions/Attributions"
import NextPrevSelect from "./components/NextPrevSelect/NextPrevSelect"
import Control from "./components/Control/Control";
import DashboardChart from "./components/DashboardChart/DashboardChart";
import MapLegend from "./components/MapLegend/MapLegend";

// Layout
import DashboardApp, { PagesGroup, ExternalLink } from "./components/Layout/DashboardApp";
import DashboardSider from "./components/Layout/Sider";
import DashboardPage from "./components/DashboardPage/Page";
import DashboardElement from "./components/DashboardElement/DashboardElement"

export { 
    KeyFigure, 
    DashboardElement, 
    LoadingContainer, 
    FlipCard, 
    Attribution, 
    NextPrevSelect, 
    Control, 
    DashboardChart, 
    DashboardPage,
    MapLegend,
    DashboardSider,
    DashboardApp,
    PagesGroup,
    ExternalLink,
 } 


// DataProviders
import { dataProvider as WfsProvider } from "./data_providers/wfs";
import { dataProvider as DatafairProvider } from "./data_providers/datafair";
import {dataProvider as FileProvider } from "./data_providers/file"

export {WfsProvider, DatafairProvider, FileProvider}


// Theme system
export {
  ThemeProvider,
  ThemeToggle,
  ThemeContext,
  useThemeContext,
  usePreferredColorScheme,
  useThemeMode,
  geo2franceLightTheme,
  geo2franceDarkTheme,
  neutralLightTheme,
  neutralDarkTheme,
  baseTokens,
  geo2francePalette,
  neutralPalette,
  createVisualIdentity,
  useVisualIdentityLogo,
} from './theme';
export type {
  ThemeName,
  ThemeMode,
  ThemeContextValue,
  ThemeProviderProps,
  VisualIdentityColors,
  VisualIdentityTypography,
  VisualIdentityLogo,
  VisualIdentityTokens,
  VisualIdentityShorthand,
  VisualIdentityThemeBundle,
} from './theme';

// Types
export type { SimpleRecord, Partner, RouteConfig } from "./types"
export type { LegendItem } from "./components/MapLegend/MapLegend" 
export type { DashboardConfig } from "./components/Layout/DashboardApp"
export type  { datasetInput } from "./components/Dataset/hooks";
export type { PageProps } from "./components/Layout/DashboardApp";
export type { BaseChartProps } from "./components/DashboardPage/Block";


// DSL
import * as DSL from './dsl';
export { DSL }