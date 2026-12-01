import { sumBy, countBy, meanBy, sortKeysByValue } from "../utils.js";
import {
  COLOR_NORMAL,
  COLOR_HIGHLIGHT,
  TOP_PUBLISHERS,
  MIN_GAMES_PUBLISHER,
  PLOT_TEMPLATE,
  PLOT_CONFIG,
} from "../config/config.js";

const LABEL_POSITIONS = ["top center", "bottom center", "middle right"];

export function drawPublishersScatter(games) {
  const salesByPublisher = sumBy(games, "Publisher", "Global_Sales");
  const gamesByPublisher = countBy(games, "Publisher");
  const averageByPublisher = meanBy(games, "Publisher", "Global_Sales");

  const topPublishers = sortKeysByValue(salesByPublisher).slice(0, TOP_PUBLISHERS);
  const publishers = Object.keys(gamesByPublisher).filter(
    (publisher) => gamesByPublisher[publisher] >= MIN_GAMES_PUBLISHER
  );

  const labelPositions = {};
  [...topPublishers]
    .sort((a, b) => gamesByPublisher[a] - gamesByPublisher[b])
    .forEach((publisher, index) => {
      labelPositions[publisher] = LABEL_POSITIONS[index % LABEL_POSITIONS.length];
    });

  const trace = {
    type: "scatter",
    mode: "markers+text",
    x: publishers.map((publisher) => gamesByPublisher[publisher]),
    y: publishers.map((publisher) => averageByPublisher[publisher]),
    text: publishers.map((publisher) =>
      topPublishers.includes(publisher) ? publisher : ""
    ),
    hovertext: publishers,
    textposition: publishers.map(
      (publisher) => labelPositions[publisher] || "top center"
    ),
    marker: {
      size: 10,
      color: publishers.map((publisher) =>
        topPublishers.includes(publisher) ? COLOR_HIGHLIGHT : COLOR_NORMAL
      ),
    },
    hovertemplate:
      "%{hovertext}<br>%{x} jeux<br>%{y:.2f} M par jeu<extra></extra>",
  };

  const layout = {
    template: PLOT_TEMPLATE,
    title: { text: "Nombre de jeux publiés et vente moyenne par jeu" },
    dragmode: false,
    xaxis: {
      title: { text: "Nombre de jeux publiés" },
      fixedrange: true,
    },
    yaxis: {
      title: { text: "Ventes moyennes par jeu (millions d'exemplaires)" },
      fixedrange: true,
    },
  };

  Plotly.react("chart-publishers-scatter", [trace], layout, PLOT_CONFIG);
}