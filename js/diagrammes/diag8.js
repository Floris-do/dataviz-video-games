import { sumBy, sumColumn, sortKeysByValue } from "../utils.js";
import {
  REGIONS,
  COLORSCALE_HEATMAP,
  PLOT_TEMPLATE,
  PLOT_CONFIG,
} from "../config/config.js";

export function drawGenreByRegion(games) {
  const columns = Object.keys(REGIONS);
  const genres = sortKeysByValue(sumBy(games, "Genre", "Global_Sales"));

  const genreSalesByRegion = {};
  columns.forEach((column) => {
    genreSalesByRegion[column] = sumBy(games, "Genre", column);
  });

  const shares = genres.map((genre) =>
    columns.map(
      (column) =>
        (genreSalesByRegion[column][genre] / sumColumn(games, column)) * 100
    )
  );

  const trace = {
    type: "heatmap",
    x: columns.map((column) => REGIONS[column]),
    y: genres,
    z: shares,
    colorscale: COLORSCALE_HEATMAP,
    xgap: 2,
    ygap: 2,
    texttemplate: "%{z:.0f} %",
    showscale: false,
    hovertemplate:
      "%{y} en %{x} : %{z:.1f} % des ventes de la région<extra></extra>",
  };

  const layout = {
    template: PLOT_TEMPLATE,
    title: { text: "Part de chaque genre dans les ventes de chaque région" },
    dragmode: false,
    xaxis: { fixedrange: true },
    yaxis: { autorange: "reversed", fixedrange: true },
  };

  Plotly.react("chart-genre-by-region", [trace], layout, PLOT_CONFIG);
}