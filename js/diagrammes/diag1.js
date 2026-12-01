import { sumBy, getBestKey } from "../utils.js";
import {
  COLOR_LINE,
  COLOR_HIGHLIGHT,
  COLOR_INCOMPLETE,
  INCOMPLETE_YEAR,
  PLOT_TEMPLATE,
  PLOT_CONFIG,
} from "../config/config.js";

function getPointColor(year, bestYear) {
  if (year === bestYear) return COLOR_HIGHLIGHT;
  if (year === INCOMPLETE_YEAR) return COLOR_INCOMPLETE;
  return COLOR_LINE;
}

export function drawSalesByYear(games) {
  const salesByYear = sumBy(games, "Year", "Global_Sales");
  const years = Object.keys(salesByYear).sort();
  const bestYear = getBestKey(salesByYear);

  const trace = {
    type: "scatter",
    mode: "lines+markers",
    x: years,
    y: years.map((year) => salesByYear[year]),
    line: { color: COLOR_LINE, width: 2 },
    marker: {
      size: 6,
      color: years.map((year) => getPointColor(year, bestYear)),
    },
    hovertemplate: "%{x} : %{y:.1f} M<extra></extra>",
  };

  const layout = {
    template: PLOT_TEMPLATE,
    title: { text: "Ventes mondiales de jeux vidéo par année" },
    dragmode: false,
    xaxis: {
      title: { text: "Année" },
      type: "category",
      tickangle: -45,
      fixedrange: true,
    },
    yaxis: {
      title: { text: "Ventes (millions d'exemplaires)" },
      fixedrange: true,
    },
  };

  Plotly.react("chart-sales-by-year", [trace], layout, PLOT_CONFIG);
}