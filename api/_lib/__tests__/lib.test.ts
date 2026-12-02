import { describe, expect, it, vi } from "vitest";
import { mapSerpApiResults, searchProducts } from "../productSearch.js";
import { parseOpenGraph } from "../linkPreview.js";
import { parseWishInput } from "../validate.js";
import { isAdminEmail } from "../auth.js";

describe("mapSerpApiResults", () => {
  it("mapper og filtrerer Google Shopping-resultater", () => {
    const json = {
      shopping_results: [
        { title: "Kindle", link: "https://elkjop.no/kindle", thumbnail: "https://img/1.jpg", price: "1 799 kr", source: "Elkjøp" },
        { title: "Uten lenke" },
        { title: "Produktlenke", product_link: "https://google.com/p/1" },
      ],
    };
    expect(mapSerpApiResults(json)).toEqual([
      { title: "Kindle", url: "https://elkjop.no/kindle", image_url: "https://img/1.jpg", price: "1 799 kr", store: "Elkjøp" },
      { title: "Produktlenke", url: "https://google.com/p/1", image_url: null, price: null, store: null },
    ]);
  });

  it("tåler tomt svar", () => {
    expect(mapSerpApiResults({})).toEqual([]);
  });
});

describe("searchProducts", () => {
  it("kaller SerpAPI med norske innstillinger", async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify({ shopping_results: [] })));
    await searchProducts("lego", "key", fetchMock);
    const url = new URL(fetchMock.mock.calls[0][0]);
    expect(url.searchParams.get("q")).toBe("lego");
    expect(url.searchParams.get("gl")).toBe("no");
  });
});

describe("parseOpenGraph", () => {
  it("leser tittel, bilde og pris", () => {
    const html = `<html><head>
      <meta property="og:title" content="Ullgenser &amp; lue">
      <meta content="/img/genser.jpg" property="og:image">
      <meta property="product:price:amount" content="899">
      <meta property="product:price:currency" content="NOK">
      <meta property="og:site_name" content="Butikken">
    </head></html>`;
    expect(parseOpenGraph(html, "https://butikk.no/p/1")).toEqual({
      title: "Ullgenser & lue",
      url: "https://butikk.no/p/1",
      image_url: "https://butikk.no/img/genser.jpg",
      price: "899 NOK",
      store: "Butikken",
    });
  });

  it("faller tilbake til <title> og vertsnavn", () => {
    const r = parseOpenGraph("<title>Bok</title>", "https://www.ark.no/bok");
    expect(r.title).toBe("Bok");
    expect(r.store).toBe("ark.no");
    expect(r.image_url).toBeNull();
  });
});

describe("parseWishInput", () => {
  it("godtar gyldig input", () => {
    expect(parseWishInput({ title: " Kindle ", url: "https://x.no" })).toMatchObject({ title: "Kindle", url: "https://x.no", image_url: null });
  });
  it("avviser ugyldig lenke", () => {
    expect(() => parseWishInput({ title: "x", url: "javascript:alert(1)" })).toThrow();
  });
  it("krever tittel", () => {
    expect(() => parseWishInput({ url: "https://x.no" })).toThrow("Tittel");
  });
});

describe("isAdminEmail", () => {
  it("sammenligner uten store/små bokstaver", () => {
    expect(isAdminEmail("Julie@Eksempel.no", "julie@eksempel.no")).toBe(true);
    expect(isAdminEmail("annen@eksempel.no", "julie@eksempel.no")).toBe(false);
    expect(isAdminEmail("julie@eksempel.no", undefined)).toBe(false);
  });
});
