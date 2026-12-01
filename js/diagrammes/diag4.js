import { meanBy, sortKeysByValue, getBestKey } from "../utils.js";
import {
  COLOR_NORMAL,
  COLOR_HIGHLIGHT,
  PLOT_TEMPLATE,
  PLOT_CONFIG,
} from "../config/config.js";

export function drawAverageSalesByGenre(games) {
  const averageByGenre = meanBy(games, "Genre", "Global_Sales");
  const genres = sortKeysByValue(averageByGenre);
  const bestGenre = getBestKey(averageByGenre);

  const trace = {
    type: "bar",
    x: genres,
    y: genres.map((genre) => averageByGenre[genre]),
    marker: {
      color: genres.map((genre) =>
        genre === bestGenre ? COLOR_HIGHLIGHT : COLOR_NORMAL
      ),
    },
    hovertemplate: "%{x} : %{y:.2f} M par jeu<extra></extra>",
  };

  const layout = {
    template: PLOT_TEMPLATE,
    title: { text: "Vente moyenne par jeu et par genre" },
    dragmode: false,
    xaxis: {
      title: { text: "Genre" },
      tickangle: -45,
      fixedrange: true,
    },
    yaxis: {
      title: { text: "Ventes moyennes par jeu (millions d'exemplaires)" },
      fixedrange: true,
    },
  };

  Plotly.react("chart-average-by-genre", [trace], layout, PLOT_CONFIG);
}