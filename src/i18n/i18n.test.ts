import {
  LANGUAGE_CODES,
  type LanguageCode,
  getLanguage,
  getLanguageSetting,
  hasTranslation,
  languageFromTag,
  languageLabel,
  monthShortName,
  onLanguageChange,
  resolveLanguage,
  setLanguage,
  t,
  tn,
  translationsOf,
  weekdayName,
  weekdayShortName,
} from "i18n";

const placeholders = (text: string): Array<string> =>
  [...text.matchAll(/\{(\w+)\}/g)].map((match) => match[1]!).sort();

describe("t()", () => {
  afterEach(() => {
    setLanguage("en");
  });

  test("returns the English text itself in English", () => {
    setLanguage("en");

    expect(t("Reminder time")).toBe("Reminder time");
  });

  test("translates into Italian", () => {
    setLanguage("it");

    expect(t("Reminder time")).toBe("Orario del promemoria");
    expect(getLanguage()).toBe("it");
  });

  test("falls back to the English text for a string without a translation", () => {
    setLanguage("it");

    expect(t("Some untranslated string")).toBe("Some untranslated string");
  });

  test("substitutes placeholders after translating", () => {
    setLanguage("it");

    expect(t("Disabled until {time}", { time: "09:00" })).toBe(
      "Disabled until 09:00",
    );
    expect(
      t("Reminder notifications paused until {time}", { time: "09:00" }),
    ).toBe("Notifiche dei promemoria in pausa fino alle 09:00");
  });

  test("leaves a placeholder without a value in place", () => {
    expect(t("Hello {name}")).toBe("Hello {name}");
  });
});

describe("tn()", () => {
  afterEach(() => {
    setLanguage("en");
  });

  test("picks the singular template for one and the plural otherwise", () => {
    setLanguage("en");

    expect(tn(1, "Muted {count} reminder", "Muted {count} reminders")).toBe(
      "Muted 1 reminder",
    );
    expect(tn(2, "Muted {count} reminder", "Muted {count} reminders")).toBe(
      "Muted 2 reminders",
    );
  });

  test("uses singular and plural templates in Italian", () => {
    setLanguage("it");

    expect(tn(1, "Muted {count} reminder", "Muted {count} reminders")).toBe(
      "1 promemoria silenziato",
    );
    expect(tn(3, "Muted {count} reminder", "Muted {count} reminders")).toBe(
      "3 promemoria silenziati",
    );
  });
});

describe("setLanguage()", () => {
  afterEach(() => {
    setLanguage("en");
  });

  test("records the raw setting value, including auto", () => {
    setLanguage("auto");

    expect(getLanguageSetting()).toBe("auto");
  });

  test("notifies listeners once per actual language change", () => {
    setLanguage("en");
    const languages: Array<LanguageCode> = [];
    const unsubscribe = onLanguageChange((language) =>
      languages.push(language),
    );

    setLanguage("it");
    setLanguage("it");
    unsubscribe();
    setLanguage("en");

    expect(languages).toEqual(["it"]);
  });

  test("applies an invalid persisted value as auto", () => {
    setLanguage("klingon" as LanguageCode);

    expect(getLanguageSetting()).toBe("auto");
  });
});

describe("language resolution", () => {
  test("maps Italian language tags to it", () => {
    expect(languageFromTag("it")).toBe("it");
    expect(languageFromTag("it-IT")).toBe("it");
    expect(languageFromTag("it_IT")).toBe("it");
    expect(languageFromTag("it-CH")).toBe("it");
  });

  test("maps every other tag to English", () => {
    expect(languageFromTag("en")).toBe("en");
    expect(languageFromTag("en-GB")).toBe("en");
    expect(languageFromTag("fr")).toBe("en");
    expect(languageFromTag("ja")).toBe("en");
    expect(languageFromTag("zh-CN")).toBe("en");
    expect(languageFromTag("")).toBe("en");
  });

  test("returns the setting itself for an explicit language", () => {
    expect(resolveLanguage("it")).toBe("it");
    expect(resolveLanguage("en")).toBe("en");
  });
});

describe("automatic language detection", () => {
  beforeAll(() => {
    (globalThis as { activeDocument?: Document }).activeDocument = document;
  });
  afterAll(() => {
    delete (globalThis as { activeDocument?: Document }).activeDocument;
  });

  afterEach(() => {
    setLanguage("en");
    window.localStorage.clear();
    document.documentElement.removeAttribute("lang");
  });

  test("follows the language Obsidian itself stored", () => {
    window.localStorage.setItem("language", "it");

    expect(resolveLanguage("auto")).toBe("it");
  });

  test("falls back to the document language, mapping it-IT to it", () => {
    document.documentElement.lang = "it-IT";

    expect(resolveLanguage("auto")).toBe("it");
  });

  test("prefers Obsidian's stored language over the document language", () => {
    window.localStorage.setItem("language", "en");
    document.documentElement.lang = "it";

    expect(resolveLanguage("auto")).toBe("en");
  });

  test("applies the detected language when the setting is auto", () => {
    window.localStorage.setItem("language", "it-IT");

    setLanguage("auto");

    expect(getLanguage()).toBe("it");
    expect(getLanguageSetting()).toBe("auto");
  });
});

describe("languageLabel()", () => {
  afterEach(() => {
    setLanguage("en");
  });

  test("shows each language in its own language, and translates auto", () => {
    expect(languageLabel("en")).toBe("English");
    expect(languageLabel("it")).toBe("Italiano");
    expect(languageLabel("auto")).toBe("Automatic (follow Obsidian)");

    setLanguage("it");

    expect(languageLabel("auto")).toBe("Automatica (segui Obsidian)");
    expect(languageLabel("it")).toBe("Italiano");
  });
});

describe("weekday and month names", () => {
  afterEach(() => {
    setLanguage("en");
  });

  test("are English by default", () => {
    expect(weekdayName(1)).toBe("Monday");
    expect(weekdayShortName(0)).toBe("Sun");
    expect(monthShortName(0)).toBe("Jan");
  });

  test("follow Italian when selected", () => {
    setLanguage("it");

    expect(weekdayName(1)).toBe("Lunedì");
    expect(weekdayShortName(0)).toBe("Dom");
    expect(monthShortName(0)).toBe("Gen");
    expect(monthShortName(11)).toBe("Dic");
  });

  test("wrap around the week and the year", () => {
    expect(weekdayName(7)).toBe("Sunday");
    expect(weekdayShortName(-1)).toBe("Sat");
    expect(monthShortName(12)).toBe("Jan");
  });
});

describe.each(LANGUAGE_CODES.filter((language) => language !== "en"))(
  "%s dictionary",
  (language) => {
    const dictionary = translationsOf(language);

    test("has no empty translations", () => {
      const empty = Object.entries(dictionary)
        .filter(([, value]) => value.trim().length === 0)
        .map(([key]) => key);

      expect(empty).toEqual([]);
    });

    test("keeps every placeholder of the English key", () => {
      const mismatched = Object.entries(dictionary)
        .filter(
          ([key, value]) =>
            placeholders(key).join(",") !== placeholders(value).join(","),
        )
        .map(([key]) => key);

      expect(mismatched).toEqual([]);
    });

    test("is only consulted for non-English languages", () => {
      setLanguage(language);
      expect(hasTranslation("Reminder time")).toBe(true);
      expect(hasTranslation("Show reminder pills in Reading View")).toBe(true);
      expect(hasTranslation("Reminder appearance")).toBe(true);

      setLanguage("en");
      expect(hasTranslation("Reminder time")).toBe(false);
    });
  },
);

describe("Italian translations", () => {
  afterEach(() => {
    setLanguage("en");
  });

  test("translates snooze phrases and Reading View / appearance labels", () => {
    setLanguage("it");

    expect(t("In {count} {unit}", { count: 3, unit: t("hours") })).toBe(
      "Tra 3 ore",
    );
    expect(t("Mark as Done")).toBe("Segna come completato");
    expect(t("Snooze")).toBe("Rimanda");
    expect(t("Overdue")).toBe("Scaduto");
    expect(t("Show reminder pills in Reading View")).toBe(
      "Mostra promemoria in Modalità lettura",
    );
    expect(t("Reminder appearance")).toBe("Aspetto dei promemoria");
  });
});
