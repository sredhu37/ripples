import { describe, expect, it } from "vitest";
import {
  t,
  tPlural,
  UI_KEYS,
  formatDate,
  formatNumber,
  SPEECH_LANG,
  CURRENCY_SYMBOL,
  type Lang,
} from "./i18n";

describe("i18n core", () => {
  const languages: Lang[] = ["en", "de", "pl"];

  it("has speech codes defined for all three languages", () => {
    expect(SPEECH_LANG.en).toBe("en-US");
    expect(SPEECH_LANG.de).toBe("de-DE");
    expect(SPEECH_LANG.pl).toBe("pl-PL");
  });

  it("has cultural currency symbols for all three languages", () => {
    expect(CURRENCY_SYMBOL.en).toBe("₹");
    expect(CURRENCY_SYMBOL.de).toBe("€");
    expect(CURRENCY_SYMBOL.pl).toBe("zł");
  });

  it("translates every single UI key in English, German, and Polish with non-empty values", () => {
    const keys = [
      "appName",
      "tagline",
      "askName",
      "namePlaceholder",
      "nameGo",
      "welcome",
      "welcomeBack",
      "continue",
      "nextUp",
      "comingSoon",
      "lessonDone",
      "locked",
      "badges",
      "back",
      "readAloud",
      "mute",
      "unmute",
      "language",
      "parents",
      "lessonBuilding",
      "allDone",
      "gateQuestion",
      "gateWrong",
      "gateGo",
      "next",
      "prev",
      "ready",
      "readyHint",
      "check",
      "tryAgain",
      "rightLine",
      "getBadge",
      "badgeEarned",
      "badgeAgain",
      "askDad",
      "toTrail",
      "allLessons",
      "restartLesson",
      "factCards",
      "factCardsHelp",
      "factSource",
      "claims",
      "simplified",
      "noLessons",
      "lessonSelectionTitle",
      "lessonSelectionHelp",
      "lessonEnabled",
      "lessonDisabled",
      "pickerTitle",
      "pickerNone",
      "addKid",
      "switchProfile",
      "stonesOf",
      "stoneWord_other",
      "stonesLabel",
      "shellWord_other",
      "settings",
      "medals",
      "sheetClose",
      "firstKidTitle",
      "firstKidIntro",
      "firstKidAdd",
      "notSaved",
      "familyTitle",
      "profilesTitle",
      "nicknameLabel",
      "nicknameHint",
      "pickAvatar",
      "addProfile",
      "editProfile",
      "deleteProfile",
      "deleteSure",
      "profileLimit",
      "lessonsOf",
      "backToKids",
      "deleteTitle",
      "accountTitle",
      "save",
      "cancel",
      "edit",
      "delete",
      "loginTitle",
      "loginEmail",
      "loginSend",
      "loginSent",
      "loginSpam",
      "loginCode",
      "loginGo",
      "loginResend",
      "loginResendIn",
      "loginOtherEmail",
      "loginWrong",
      "loginTooMany",
      "loginFailed",
      "logout",
      "legalImpressum",
      "legalPrivacy",
      "legalTerms",
    ] as const;

    for (const key of keys) {
      for (const lang of languages) {
        const val = t(lang, key);
        expect(val.trim(), `key ${key} in ${lang}`).not.toBe("");
      }
      if (key !== "appName") {
        expect(t("de", key), `key ${key} de differs`).not.toBe(t("en", key));
        expect(t("pl", key), `key ${key} pl differs`).not.toBe(t("en", key));
      }
    }
  });

  it("spells German UI text with real umlauts and ß, not transliterations", () => {
    const transliterations = [
      "fuer",
      "zurueck",
      "ueber",
      "koenn",
      "moecht",
      "waehl",
      "naechst",
      "loesch",
      "pruef",
      "hinzufueg",
      "noetig",
      "jaehrig",
      "schliess",
      "oeffn",
      "waehrend",
      "heisst",
    ];
    for (const key of UI_KEYS) {
      const val = t("de", key).toLowerCase();
      for (const bad of transliterations) {
        expect(val, `key ${key} contains "${bad}"`).not.toContain(bad);
      }
    }
  });

  it("picks plural forms with the language's own rules", () => {
    expect([0, 1, 2].map((n) => tPlural("en", "shellWord", n))).toEqual([
      "shells",
      "shell",
      "shells",
    ]);
    expect([0, 1, 2].map((n) => tPlural("de", "shellWord", n))).toEqual([
      "Muscheln",
      "Muschel",
      "Muscheln",
    ]);
    // Polish: 1 muszla, 2 to 4 muszle, 5 and more (and 0) muszli.
    expect([0, 1, 2, 4, 5, 12, 22].map((n) => tPlural("pl", "shellWord", n))).toEqual([
      "muszli",
      "muszla",
      "muszle",
      "muszle",
      "muszli",
      "muszli",
      "muszle",
    ]);
    // After "z 12" Polish wants the genitive plural; only "z 1" differs.
    expect([1, 3, 12].map((n) => tPlural("pl", "stoneWord", n))).toEqual([
      "kamienia",
      "kamieni",
      "kamieni",
    ]);
  });

  it("interpolates parameters in Polish strings", () => {
    const welcome = t("pl", "welcome", { name: "Ania" });
    expect(welcome).toContain("Ania");

    const gate = t("pl", "gateQuestion", { a: 7, b: 8 });
    expect(gate).toBe("Ile to jest 7 × 8?");
  });

  it("formats numbers properly for Polish locale", () => {
    const formattedPl = formatNumber(10000, "pl");
    // Polish standard grouping uses space/non-breaking space
    expect(formattedPl.replace(/\s/g, " ")).toBe("10 000");

    const formattedDe = formatNumber(10000, "de");
    expect(formattedDe).toBe("10.000");

    const formattedEn = formatNumber(10000, "en");
    expect(formattedEn).toBe("10,000");
  });

  it("formats dates properly for Polish locale", () => {
    const date = new Date(2026, 10, 5); // Nov 5, 2026
    const formattedPl = formatDate(date, "pl");
    expect(formattedPl).toContain("2026");
  });
});
