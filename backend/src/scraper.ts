import axios from "axios";
import * as cheerio from "cheerio";

interface ScrapedData {
  title: string;
  image: string;
  price: string;
  description: string;
}

export async function scrapeUrl(url: string): Promise<ScrapedData> {
  const { data: html } = await axios.get(url, {
    headers: {
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    },
    timeout: 10000,
  });

  const $ = cheerio.load(html);

  const title =
    getMeta($, "og:title") ||
    getMeta($, "twitter:title") ||
    $("title").first().text().trim() ||
    "";

  const image =
    getMeta($, "og:image") ||
    getMeta($, "twitter:image") ||
    "";

  const description =
    getMeta($, "og:description") ||
    getMeta($, "description") ||
    getMeta($, "twitter:description") ||
    "";

  const price = extractPrice($);

  return { title, image, price, description };
}

function getMeta($: cheerio.CheerioAPI, name: string): string {
  return (
    $(`meta[property="${name}"]`).attr("content") ||
    $(`meta[name="${name}"]`).attr("content") ||
    ""
  );
}

function extractPrice($: cheerio.CheerioAPI): string {
  // Try meta tags with "price" in property/name
  const priceMeta =
    getMeta($, "product:price:amount") ||
    getMeta($, "og:price:amount") ||
    $('meta[property*="price"]').first().attr("content") ||
    $('meta[name*="price"]').first().attr("content") ||
    "";

  if (priceMeta) {
    const currency =
      getMeta($, "product:price:currency") ||
      getMeta($, "og:price:currency") ||
      "";
    return currency ? `${currency} ${priceMeta}` : priceMeta;
  }

  // Try common price selectors
  const priceSelectors = [
    '[data-price]',
    '.price',
    '.product-price',
    '#price',
    '[class*="price"]',
  ];

  for (const selector of priceSelectors) {
    const el = $(selector).first();
    const text = el.attr("data-price") || el.text().trim();
    const match = text.match(/[\$\£\€\¥][\d,.]+|[\d,.]+\s*(?:USD|EUR|GBP)/);
    if (match) return match[0];
  }

  return "";
}

export function extractDomain(url: string): string {
  try {
    const { hostname } = new URL(url);
    return hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}
