import { sumBy, sortKeysByValue, getBestKey } from "../utils.js";
import {
  COLOR_NORMAL,
  COLOR_HIGHLIGHT,
  PLOT_TEMPLATE,
  PLOT_CONFIG,
} from "../config/config.js";

export function drawSalesByGenre(games) {
  const salesByGenre = sumBy(games, "Genre", "Global_Sales");
  const genres = sortKeysByValue(salesByGenre);
  const bestGenre = getBestKey(salesByGenre);

  const trace = {
    type: "bar",
    orientation: "h",
    x: genres.map((genre) => salesByGenre[genre]),
    y: genres,
    marker: {
      color: genres.map((genre) =>
        genre === bestGenre ? COLOR_HIGHLIGHT : COLOR_NORMAL
      ),
    },
    hovertemplate: "%{y} : %{x:.0f} M<extra></extra>",
  };

  const layout = {
    template: PLOT_TEMPLATE,
    title: { text: "Ventes mondiales totales par genre" },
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

  Plotly.react("chart-sales-by-genre", [trace], layout, PLOT_CONFIG);
}