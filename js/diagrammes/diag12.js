import { getTopGames } from "../utils.js";
import {
  COLOR_NORMAL,
  COLOR_HIGHLIGHT,
  TOP_GAMES,
  PLOT_TEMPLATE,
  PLOT_CONFIG,
} from "../config/config.js";

export function drawTopGames(games) {
  const topGames = getTopGames(games, TOP_GAMES);

  const trace = {
    type: "bar",
    orientation: "h",
    x: topGames.map((game) => Number(game.Global_Sales)),
    y: topGames.map((game) => `${game.Name} (${game.Platform})`),
    marker: {
      color: topGames.map((game, index) =>
        index === 0 ? COLOR_HIGHLIGHT : COLOR_NORMAL
      ),
    },
    hovertemplate: "%{y} : %{x:.1f} M<extra></extra>",
  };

  const layout = {
    template: PLOT_TEMPLATE,
    title: { text: "Les 10 jeux les plus vendus" },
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

  Plotly.react("chart-top-games", [trace], layout, PLOT_CONFIG);
}