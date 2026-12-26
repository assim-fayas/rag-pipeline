import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import *  as cheerio from "cheerio";

type QuoteEntry = [quote: string, author: string];

const BASE_URL = "https://www.goodreads.com/quotes?page=";
const TARGET_COUNT = 1000;
const DELAY_MS = 1500;

const HEADERS = {
  "User-Agent":
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) " +
    "AppleWebKit/537.36 (KHTML, like Gecko) " +
    "Chrome/120.0.0.0 Safari/537.36",
};

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const JSON_OUTPUT_PATH = path.join(
  scriptDir,
  "/scrapdata/goodreads_quotes.json",
);

const sleep = (ms: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms));

function cleanText(value: string): string {
  return value.replace(/\s+/g, " ").trim();
}

function cleanQuote(value: string): string {
  let quote = cleanText(value);

  // Remove Goodreads attribution dashes left behind after author extraction.
  quote = quote
    .replace(/\s*[—―-]\s*$/, "")
    .replace(/^[“"'“]+/, "")
    .replace(/[”"'”]+$/, "")
    .trim();

  return quote;
}

function cleanAuthor(value: string): string {
  return cleanText(value)
    .replace(/^[-—―]\s*/, "")
    .replace(/,\s*$/, "")
    .trim();
}

async function scrapeQuotes(): Promise<void> {
  const quotes: QuoteEntry[] = [];
  const seen = new Set<string>();
  let page = 1;

  while (quotes.length < TARGET_COUNT) {
    console.log(`Fetching page ${page}...`);

    const response = await fetch(`${BASE_URL}${page}`, {
      headers: HEADERS,
    });

    if (!response.ok) {
      console.error(`Stopped at page ${page}: HTTP ${response.status}`);
      break;
    }

    const html = await response.text();
    const $ = cheerio.load(html);
    const quoteCards = $("div.quoteDetails");

    if (quoteCards.length === 0) {
      console.error(
        "No quote cards found. Goodreads may have blocked the request or changed its HTML.",
      );
      break;
    }

    quoteCards.each((_, card) => {
      if (quotes.length >= TARGET_COUNT) return false;

      const textBlock = $(card).find("div.quoteText").first();
      if (!textBlock.length) return;

      let author = cleanAuthor(
        textBlock.find("span.authorOrTitle").first().text(),
      );

      // Fallback to the card if the span is elsewhere.
      if (!author) {
        author = cleanAuthor(
          $(card).find("span.authorOrTitle").first().text(),
        );
      }

      // Remove all non-quote content before extracting quote text.
      const quoteBlock = textBlock.clone();
      quoteBlock
        .find("script, style, noscript, span.authorOrTitle")
        .remove();

      let quote = cleanQuote(quoteBlock.text());

      // Fallback for markup that only provides “quote — author” as text.
      if (!author) {
        const dashIndex = quote.lastIndexOf("―");
        const enDashIndex = quote.lastIndexOf("—");

        const index =
          dashIndex > enDashIndex ? dashIndex : enDashIndex;

        if (index !== -1) {
          const possibleAuthor = cleanAuthor(quote.slice(index + 1));
          const possibleQuote = cleanQuote(quote.slice(0, index));

          if (possibleAuthor) {
            quote = possibleQuote;
            author = possibleAuthor;
          }
        }
      }

      if (!author) author = "Unknown";
      if (!quote) return;

      const key = `${quote}\u0000${author}`;
      if (seen.has(key)) return;

      seen.add(key);
      quotes.push([quote, author]);
    });

    page++;

    if (quotes.length < TARGET_COUNT) {
      await sleep(DELAY_MS);
    }
  }

  mkdirSync(path.dirname(JSON_OUTPUT_PATH), { recursive: true });
  writeFileSync(
    JSON_OUTPUT_PATH,
    JSON.stringify(quotes, null, 2),
    "utf-8",
  );

  console.log(
    `Saved ${quotes.length} quote entries to ${JSON_OUTPUT_PATH}`,
  );
  console.log(JSON.stringify(quotes.slice(0, 5), null, 2));
}

scrapeQuotes().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});