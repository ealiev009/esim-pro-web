export type EsimStatus = "yes" | "regional" | "no";

export type Device = {
  brand: string;
  name: string;
  status: EsimStatus;
  aliases?: string[];
};

const brandAliases: Record<string, string[]> = {
  Apple: ["apple", "iphone", "айфон", "эпл"],
  Samsung: ["samsung", "galaxy", "самсунг", "галакси"],
  Google: ["google", "pixel", "пиксель", "гугл"],
  Xiaomi: ["xiaomi", "сяоми", "ксиоми", "redmi", "редми", "poco", "поко"],
  Sony: ["sony", "xperia", "сони"],
  Motorola: ["motorola", "moto", "моторола"],
  Oppo: ["oppo", "оппо"],
  OnePlus: ["oneplus", "ванплас"],
  Honor: ["honor", "хонор"],
  Huawei: ["huawei", "хуавей"],
  Nothing: ["nothing"],
};

function device(brand: string, name: string, status: EsimStatus, aliases: string[] = []): Device {
  return { brand, name, status, aliases };
}

export const devices: Device[] = [
  device("Apple", "iPhone 17 Pro Max", "yes", ["17 pro max"]),
  device("Apple", "iPhone 17 Pro", "yes", ["17 pro"]),
  device("Apple", "iPhone 17", "yes"),
  device("Apple", "iPhone 16 Pro Max", "yes", ["16 pro max"]),
  device("Apple", "iPhone 16 Pro", "yes", ["16 pro"]),
  device("Apple", "iPhone 16 Plus", "yes", ["16 plus"]),
  device("Apple", "iPhone 16e", "yes", ["16e"]),
  device("Apple", "iPhone 16", "yes"),
  device("Apple", "iPhone 15 Pro Max", "yes", ["15 pro max"]),
  device("Apple", "iPhone 15 Pro", "yes", ["15 pro"]),
  device("Apple", "iPhone 15 Plus", "yes", ["15 plus"]),
  device("Apple", "iPhone 15", "yes"),
  device("Apple", "iPhone 14 Pro Max", "yes"),
  device("Apple", "iPhone 14 Pro", "yes"),
  device("Apple", "iPhone 14 Plus", "yes"),
  device("Apple", "iPhone 14", "yes"),
  device("Apple", "iPhone 13 Pro Max", "yes"),
  device("Apple", "iPhone 13 Pro", "yes"),
  device("Apple", "iPhone 13 mini", "yes"),
  device("Apple", "iPhone 13", "yes"),
  device("Apple", "iPhone 12 Pro Max", "yes"),
  device("Apple", "iPhone 12 Pro", "yes"),
  device("Apple", "iPhone 12 mini", "yes"),
  device("Apple", "iPhone 12", "yes"),
  device("Apple", "iPhone SE (2022)", "yes", ["se 2022", "se 3", "iphone se"]),
  device("Apple", "iPhone SE (2020)", "yes", ["se 2020", "se 2"]),
  device("Apple", "iPhone 11 Pro Max", "yes"),
  device("Apple", "iPhone 11 Pro", "yes"),
  device("Apple", "iPhone 11", "yes"),
  device("Apple", "iPhone XS Max", "yes", ["xs max"]),
  device("Apple", "iPhone XS", "yes"),
  device("Apple", "iPhone XR", "yes"),
  device("Apple", "iPhone X", "no"),
  device("Apple", "iPhone SE (2016)", "no", ["se 2016", "se 1"]),
  device("Apple", "iPhone 8 Plus", "no"),
  device("Apple", "iPhone 8", "no"),
  device("Apple", "iPhone 7 Plus", "no"),
  device("Apple", "iPhone 7", "no"),

  device("Samsung", "Galaxy S26 Ultra", "yes", ["s26 ultra"]),
  device("Samsung", "Galaxy S26+", "yes", ["s26 plus", "s26+"]),
  device("Samsung", "Galaxy S26", "yes", ["s26"]),
  device("Samsung", "Galaxy S25 Ultra", "yes", ["s25 ultra"]),
  device("Samsung", "Galaxy S25+", "yes", ["s25 plus", "s25+"]),
  device("Samsung", "Galaxy S25 FE", "yes", ["s25 fe"]),
  device("Samsung", "Galaxy S25", "yes", ["s25"]),
  device("Samsung", "Galaxy S24 Ultra", "yes", ["s24 ultra"]),
  device("Samsung", "Galaxy S24+", "yes", ["s24 plus", "s24+"]),
  device("Samsung", "Galaxy S24 FE", "yes", ["s24 fe"]),
  device("Samsung", "Galaxy S24", "yes", ["s24"]),
  device("Samsung", "Galaxy S23 Ultra", "yes", ["s23 ultra"]),
  device("Samsung", "Galaxy S23+", "yes", ["s23 plus", "s23+"]),
  device("Samsung", "Galaxy S23 FE", "yes", ["s23 fe"]),
  device("Samsung", "Galaxy S23", "yes", ["s23"]),
  device("Samsung", "Galaxy S22 Ultra", "yes", ["s22 ultra"]),
  device("Samsung", "Galaxy S22+", "yes", ["s22 plus", "s22+"]),
  device("Samsung", "Galaxy S22", "yes", ["s22"]),
  device("Samsung", "Galaxy S21 Ultra", "yes", ["s21 ultra"]),
  device("Samsung", "Galaxy S21+", "yes", ["s21 plus", "s21+"]),
  device("Samsung", "Galaxy S21", "yes", ["s21"]),
  device("Samsung", "Galaxy Z Fold 7", "yes", ["z fold 7", "fold 7"]),
  device("Samsung", "Galaxy Z Fold 6", "yes", ["z fold 6", "fold 6"]),
  device("Samsung", "Galaxy Z Fold 5", "yes", ["z fold 5", "fold 5"]),
  device("Samsung", "Galaxy Z Fold 4", "yes", ["z fold 4", "fold 4"]),
  device("Samsung", "Galaxy Z Fold 3", "yes", ["z fold 3", "fold 3"]),
  device("Samsung", "Galaxy Z Flip 7", "yes", ["z flip 7", "flip 7"]),
  device("Samsung", "Galaxy Z Flip 6", "yes", ["z flip 6", "flip 6"]),
  device("Samsung", "Galaxy Z Flip 5", "yes", ["z flip 5", "flip 5"]),
  device("Samsung", "Galaxy Z Flip 4", "yes", ["z flip 4", "flip 4"]),
  device("Samsung", "Galaxy Z Flip 3", "yes", ["z flip 3", "flip 3"]),
  device("Samsung", "Galaxy Note 20 Ultra", "yes", ["note 20 ultra"]),
  device("Samsung", "Galaxy Note 20", "yes", ["note 20"]),
  device("Samsung", "Galaxy S21 FE", "regional", ["s21 fe"]),
  device("Samsung", "Galaxy S20 Ultra", "regional", ["s20 ultra"]),
  device("Samsung", "Galaxy S20+", "regional", ["s20 plus", "s20+"]),
  device("Samsung", "Galaxy S20 FE", "regional", ["s20 fe"]),
  device("Samsung", "Galaxy S20", "regional", ["s20"]),
  device("Samsung", "Galaxy A55 5G", "regional", ["a55"]),
  device("Samsung", "Galaxy A54 5G", "regional", ["a54"]),
  device("Samsung", "Galaxy S10+", "no", ["s10 plus", "s10+"]),
  device("Samsung", "Galaxy S10e", "no", ["s10e"]),
  device("Samsung", "Galaxy S10", "no", ["s10"]),
  device("Samsung", "Galaxy A53", "no", ["a53"]),
  device("Samsung", "Galaxy A52", "no", ["a52"]),
  device("Samsung", "Galaxy A34", "no", ["a34"]),
  device("Samsung", "Galaxy A32", "no", ["a32"]),
  device("Samsung", "Galaxy A25", "no", ["a25"]),
  device("Samsung", "Galaxy A15", "no", ["a15"]),

  device("Google", "Pixel 11 Pro", "yes", ["pixel 11 pro"]),
  device("Google", "Pixel 11", "yes", ["pixel 11"]),
  device("Google", "Pixel 10 Pro XL", "yes"),
  device("Google", "Pixel 10 Pro", "yes"),
  device("Google", "Pixel 10a", "yes"),
  device("Google", "Pixel 10", "yes"),
  device("Google", "Pixel 9 Pro Fold", "yes"),
  device("Google", "Pixel 9 Pro XL", "yes"),
  device("Google", "Pixel 9 Pro", "yes"),
  device("Google", "Pixel 9a", "yes"),
  device("Google", "Pixel 9", "yes"),
  device("Google", "Pixel 8 Pro", "yes"),
  device("Google", "Pixel 8a", "yes"),
  device("Google", "Pixel 8", "yes"),
  device("Google", "Pixel Fold", "yes"),
  device("Google", "Pixel 7 Pro", "yes"),
  device("Google", "Pixel 7a", "yes"),
  device("Google", "Pixel 7", "yes"),
  device("Google", "Pixel 6 Pro", "yes"),
  device("Google", "Pixel 6a", "yes"),
  device("Google", "Pixel 6", "yes"),
  device("Google", "Pixel 5a", "yes"),
  device("Google", "Pixel 5", "yes"),
  device("Google", "Pixel 4a 5G", "yes"),
  device("Google", "Pixel 4a", "yes"),
  device("Google", "Pixel 4 XL", "yes"),
  device("Google", "Pixel 4", "yes"),
  device("Google", "Pixel 3a XL", "yes"),
  device("Google", "Pixel 3a", "yes"),
  device("Google", "Pixel 3 XL", "yes"),
  device("Google", "Pixel 3", "yes"),
  device("Google", "Pixel 2 XL", "no"),
  device("Google", "Pixel 2", "no"),

  device("Xiaomi", "Xiaomi 15 Ultra", "yes"),
  device("Xiaomi", "Xiaomi 15 Pro", "yes"),
  device("Xiaomi", "Xiaomi 15", "yes"),
  device("Xiaomi", "Xiaomi 14 Ultra", "yes"),
  device("Xiaomi", "Xiaomi 14T Pro", "yes", ["14t pro"]),
  device("Xiaomi", "Xiaomi 14T", "yes"),
  device("Xiaomi", "Xiaomi 14 Pro", "yes"),
  device("Xiaomi", "Xiaomi 14", "yes"),
  device("Xiaomi", "Xiaomi 13T Pro", "yes", ["13t pro"]),
  device("Xiaomi", "Xiaomi 13T", "yes"),
  device("Xiaomi", "Xiaomi 13 Pro", "yes"),
  device("Xiaomi", "Xiaomi 13", "yes"),
  device("Xiaomi", "Xiaomi 12T Pro", "yes", ["12t pro"]),
  device("Xiaomi", "Xiaomi 13 Lite", "regional"),
  device("Xiaomi", "Redmi Note 14 Pro+", "regional", ["note 14 pro plus", "note 14 pro+"]),
  device("Xiaomi", "Redmi Note 13 Pro+", "regional", ["note 13 pro plus", "note 13 pro+"]),
  device("Xiaomi", "Redmi Note 12 Pro", "no"),
  device("Xiaomi", "Redmi Note 12", "no"),
  device("Xiaomi", "Redmi Note 11", "no"),
  device("Xiaomi", "Poco X5", "no"),
  device("Xiaomi", "Poco X3", "no"),
  device("Xiaomi", "Xiaomi 11T", "no"),

  device("Sony", "Xperia 1 VII", "yes"),
  device("Sony", "Xperia 1 VI", "yes"),
  device("Sony", "Xperia 1 V", "yes"),
  device("Sony", "Xperia 1 IV", "yes"),
  device("Sony", "Xperia 5 VI", "yes"),
  device("Sony", "Xperia 5 V", "yes"),
  device("Sony", "Xperia 5 IV", "yes"),
  device("Sony", "Xperia 10 VI", "yes"),
  device("Sony", "Xperia 10 V", "yes"),
  device("Motorola", "Razr 50 Ultra", "yes", ["razr 50"]),
  device("Motorola", "Razr 40 Ultra", "yes", ["razr 40"]),
  device("Motorola", "Edge 50 Ultra", "yes"),
  device("Motorola", "Edge 50 Pro", "yes"),
  device("Motorola", "Edge 40 Pro", "yes"),
  device("Oppo", "Find X8 Pro", "yes"),
  device("Oppo", "Find X8", "yes"),
  device("Oppo", "Find X5 Pro", "yes"),
  device("Oppo", "Find X5", "yes"),
  device("Oppo", "Find X3 Pro", "yes"),
  device("Oppo", "Reno 6 Pro 5G", "regional", ["reno 6 pro"]),
  device("OnePlus", "OnePlus 13", "yes"),
  device("OnePlus", "OnePlus 12", "regional"),
  device("OnePlus", "OnePlus Open", "yes"),
  device("Honor", "Magic 7 Pro", "yes"),
  device("Honor", "Magic 6 Pro", "yes"),
  device("Honor", "Magic 5 Pro", "yes"),
  device("Huawei", "P40 Pro", "regional"),
  device("Huawei", "P40", "regional"),
  device("Huawei", "Mate 40 Pro", "regional"),
  device("Nothing", "Phone (2)", "no", ["nothing phone 2"]),
];

export const popularQueries = ["iPhone 15", "Galaxy S24", "Pixel 8", "Xiaomi 14", "iPhone XR", "Galaxy A54"];

function normalize(value: string) {
  return value
    .toLowerCase()
    .replace(/ё/g, "е")
    .replace(/[^a-z0-9а-я+]+/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function containsPhrase(haystack: string, phrase: string) {
  return ` ${haystack} `.includes(` ${phrase} `);
}

function haystackFor(item: Device) {
  return normalize(
    [item.brand, item.name, ...(item.aliases ?? []), ...(brandAliases[item.brand] ?? [])].join(" "),
  );
}

export function searchDevices(raw: string): Device[] {
  const query = normalize(raw);
  if (query.length < 2) return [];

  const brandEntry = Object.entries(brandAliases).find(([, aliases]) => aliases.includes(query));
  if (brandEntry) {
    return devices.filter((item) => item.brand === brandEntry[0] && item.status === "yes").slice(0, 6);
  }

  return devices
    .map((item) => {
      const haystack = haystackFor(item);
      const name = normalize(item.name);
      const full = normalize(`${item.brand} ${item.name}`);
      let score = 0;
      if (name === query || full === query) score = 100;
      else if (containsPhrase(haystack, query)) score = name.startsWith(query) || full.startsWith(query) ? 90 : 70;
      else {
        const tokens = query.split(" ");
        if (tokens.every((token) => containsPhrase(haystack, token))) score = 60;
      }
      return { item, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score || a.item.name.localeCompare(b.item.name))
    .slice(0, 8)
    .map((entry) => entry.item);
}
