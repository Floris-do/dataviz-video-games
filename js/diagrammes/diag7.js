import { sumColumn } from "../utils.js";
import {
  REGIONS,
  COLORS_SERIES,
  PLOT_TEMPLATE,
  PLOT_CONFIG,
} from "../config/config.js";

export function drawSalesByRegion(games) {
  const columns = Object.keys(REGIONS);

  const trace = {
    type: "pie",
    hole: 0.45,
    sort: false,
    labels: columns.map((column) => REGIONS[column]),
    values: columns.map((column) => sumColumn(games, column)),
    marker: { colors: COLORS_SERIES.slice(0, columns.length) },
    texttemplate: "%{label}<br>%{percent:.1%}",
    hovertemplate: "%{label} : %{value:.0f} M<extra></extra>",
  };

  const layout = {
    template: PLOT_TEMPLATE,
    title: { text: "Part des ventes par région" },
    showlegend: false,
  };

  Plotly.react("chart-sales-by-region", [trace], layout, PLOT_CONFIG);
}