import { sumBy, sortKeysByValue } from "../utils.js";
import {
  COLOR_NORMAL,
  COLOR_HIGHLIGHT,
  TOP_PLATFORMS_BAR,
  PLOT_TEMPLATE,
  PLOT_CONFIG,
} from "../config/config.js";

export function drawSalesByPlatform(games) {
  const salesByPlatform = sumBy(games, "Platform", "Global_Sales");
  const platforms = sortKeysByValue(salesByPlatform).slice(0, TOP_PLATFORMS_BAR);
  const bestPlatform = platforms[0];

  const trace = {
    type: "bar",
    orientation: "h",
    x: platforms.map((platform) => salesByPlatform[platform]),
    y: platforms,
    marker: {
      color: platforms.map((platform) =>
        platform === bestPlatform ? COLOR_HIGHLIGHT : COLOR_NORMAL
      ),
    },
    hovertemplate: "%{y} : %{x:.0f} M<extra></extra>",
  };

  const layout = {
    template: PLOT_TEMPLATE,
    title: { text: "Ventes mondiales totales par plateforme" },
    dragmode: false,
    xaxis: {
      title: { text: "Ventes (millions d'exemplaires)" },
      fixedrange: true,
    },
    yaxis: {
      autorange: "reversed",
      fixedrange: true,
    },
  };

  Plotly.react("chart-sales-by-platform", [trace], layout, PLOT_CONFIG);
}