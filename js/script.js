import { loadData } from "./data/loadData.js";
import { hasYearInPeriod, hasKnownPublisher } from "./utils.js";
import { drawSalesByYear } from "./diagrammes/diag1.js";
import { drawGamesByYear } from "./diagrammes/diag2.js";
import { drawSalesByGenre } from "./diagrammes/diag3.js";
import { drawAverageSalesByGenre } from "./diagrammes/diag4.js";
import { drawSalesByPlatform } from "./diagrammes/diag5.js";
import { drawPlatformLifeCycles } from "./diagrammes/diag6.js";
import { drawSalesByRegion } from "./diagrammes/diag7.js";
import { drawGenreByRegion } from "./diagrammes/diag8.js";
import { drawSalesByPublisher } from "./diagrammes/diag9.js";
import { drawPublishersScatter } from "./diagrammes/diag10.js";
import { drawSalesDistribution } from "./diagrammes/diag11.js";
import { drawTopGames } from "./diagrammes/diag12.js";
import { drawSalesBoxplot } from "./diagrammes/diag13.js";

async function main() {
  const allGames = await loadData();
  const gamesWithYear = allGames.filter(hasYearInPeriod);
  const gamesWithPublisher = allGames.filter(hasKnownPublisher);

  await document.fonts.ready;

  drawSalesByYear(gamesWithYear);
  drawGamesByYear(gamesWithYear);

  drawSalesByGenre(allGames);
  drawAverageSalesByGenre(allGames);

  drawSalesByPlatform(allGames);
  drawPlatformLifeCycles(gamesWithYear);

  drawSalesByRegion(allGames);
  drawGenreByRegion(allGames);

  drawSalesByPublisher(gamesWithPublisher);
  drawPublishersScatter(gamesWithPublisher);

  drawSalesDistribution(allGames);
  drawTopGames(allGames);
  drawSalesBoxplot(allGames);
}

main();