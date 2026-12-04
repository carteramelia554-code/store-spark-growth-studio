import magnolia from "@/assets/portfolio/magnolia-boutique.webp.asset.json";
import rubberman from "@/assets/portfolio/the-rubberman.webp.asset.json";
import savory from "@/assets/portfolio/the-savory-pantry.webp.asset.json";
import idrink from "@/assets/portfolio/idrink-products.webp.asset.json";
import voda from "@/assets/portfolio/voda-swim.webp.asset.json";
import thrive from "@/assets/portfolio/thrive-hive-store.webp.asset.json";
import kenian from "@/assets/portfolio/kenian.webp.asset.json";
import walltent from "@/assets/portfolio/wall-tent-shop.webp.asset.json";
import cribsi from "@/assets/portfolio/cribsi.webp.asset.json";
import juneadel from "@/assets/portfolio/june-adel.webp.asset.json";
import bowlers from "@/assets/portfolio/bowlers-paradise.webp.asset.json";

export type PortfolioItem = { name: string; url: string; domain: string; category: string; screenshot: string | null };

// Categories reflect what each homepage sells, as seen on the captured screenshot.
export const portfolio: PortfolioItem[] = [
  { name: "Magnolia Boutique", url: "https://magnoliaboutique.com/", domain: "magnoliaboutique.com", category: "Fashion", screenshot: magnolia.url },
  { name: "The Rubberman", url: "https://www.therubberman.com/", domain: "therubberman.com", category: "Specialty Retail", screenshot: rubberman.url },
  { name: "The Savory Pantry", url: "https://www.savorypantry.com/", domain: "savorypantry.com", category: "Food & Gifts", screenshot: savory.url },
  { name: "iDrink Products", url: "https://idrinkproducts.com/", domain: "idrinkproducts.com", category: "Home Products", screenshot: idrink.url },
  { name: "Voda Swim", url: "https://www.vodaswim.com/", domain: "vodaswim.com", category: "Fashion", screenshot: voda.url },
  { name: "Thrive Hive Store", url: "https://thrivehivestore.com/", domain: "thrivehivestore.com", category: "Home Products", screenshot: thrive.url },
  { name: "Kenian", url: "https://www.kenian.com/", domain: "kenian.com", category: "Furniture & Lifestyle", screenshot: kenian.url },
  { name: "Wall Tent Shop", url: "https://www.walltentshop.com/", domain: "walltentshop.com", category: "Outdoor & Specialty", screenshot: walltent.url },
  { name: "Cribsi", url: "https://cribsi.com/", domain: "cribsi.com", category: "Furniture & Lifestyle", screenshot: cribsi.url },
  { name: "June Adel", url: "https://juneadel.com/", domain: "juneadel.com", category: "Fashion", screenshot: juneadel.url },
  { name: "Bowlers Paradise", url: "https://www.bowlersparadise.com/", domain: "bowlersparadise.com", category: "Sports & Specialty", screenshot: bowlers.url },
];
export const portfolioCategories = ["All", ...Array.from(new Set(portfolio.map((p) => p.category)))];
