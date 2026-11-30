import { t } from "../i18n";
import type { Lang } from "../progress";
import { sfx } from "../sound";
import { KitIcon } from "./KitIcon";

const LANG_OPTIONS: { lang: Lang; label: string }[] = [
  { lang: "en", label: "EN" },
  { lang: "de", label: "DE" },
  { lang: "pl", label: "PL" },
];

export function LangSwitch({
  lang,
  onLang,
  detailed = false,
  ticked = false,
}: {
  lang: Lang;
  onLang: (l: Lang) => void;
  detailed?: boolean;
  /** The kit pill: a tick before the chosen language. */
  ticked?: boolean;
}) {
  return (
    <div className={ticked ? "seg seg-kit" : "seg"} role="group" aria-label={t(lang, "language")}>
      {LANG_OPTIONS.map(({ lang: l, label }) => (
        <button
          key={l}
          type="button"
          className={l === lang ? "seg-on" : ""}
          aria-pressed={l === lang}
          aria-label={label}
          onClick={() => {
            sfx.tap();
            onLang(l);
          }}
        >
          {ticked && l === lang && <KitIcon name="check" size={16} />}
          {label}
          {detailed && <small>{{ en: "English", de: "Deutsch", pl: "Polski" }[l]}</small>}
        </button>
      ))}
    </div>
  );
}
