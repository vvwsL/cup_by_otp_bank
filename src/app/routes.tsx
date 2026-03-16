import { createHashRouter } from "react-router";
import { Layout } from "./components/Layout";
import { HomeScreen } from "./components/HomeScreen";
import { PaymentsScreen } from "./components/PaymentsScreen";
import { ScenariosScreen } from "./components/ScenariosScreen";
import { ScenarioHomeDetail } from "./components/ScenarioHomeDetail";
import { ScenarioTravelDetail } from "./components/ScenarioTravelDetail";
import { ScenarioEducationDetail } from "./components/ScenarioEducationDetail";
import { AnalyticsScreen } from "./components/AnalyticsScreen";
import { AnalyticsDetailScreen } from "./components/AnalyticsDetailScreen";
import { OperationsScreen } from "./components/OperationsScreen";
import { ProductsScreen } from "./components/ProductsScreen";
import { ProductDetail } from "./components/ProductDetail";
import { CustomizationScreen } from "./components/CustomizationScreen";
import { SupportScreen } from "./components/SupportScreen";
import { CreateScenarioScreen } from "./components/CreateScenarioScreen";

export const router = createHashRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: HomeScreen },
      { path: "payments", Component: PaymentsScreen },
      { path: "scenarios", Component: ScenariosScreen },
      { path: "scenarios/create", Component: CreateScenarioScreen },
      { path: "scenarios/home", Component: ScenarioHomeDetail },
      { path: "scenarios/travel", Component: ScenarioTravelDetail },
      { path: "scenarios/education", Component: ScenarioEducationDetail },
      { path: "scenarios/health", Component: ScenariosScreen },
      { path: "scenarios/entertainment", Component: ScenariosScreen },
      { path: "scenarios/auto", Component: ScenariosScreen },
      { path: "analytics", Component: AnalyticsScreen },
      { path: "analytics/operations", Component: OperationsScreen },
      { path: "analytics/:detailType", Component: AnalyticsDetailScreen },
      { path: "products", Component: ProductsScreen },
      { path: "products/:productId", Component: ProductDetail },
      { path: "customization", Component: CustomizationScreen },
      { path: "support", Component: SupportScreen },
    ],
  },
]);
