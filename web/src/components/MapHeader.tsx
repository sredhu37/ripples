import { useRef, useState } from "react";
import { villagerOf } from "../avatar";
import { getLessonTitle, type LessonMeta } from "../lessons";
import { t, tPlural } from "../i18n";
import type { Lang } from "../progress";
import { LessonIcon, UiIcon, type UiIconName } from "./appIcons";
import { KitIcon } from "./KitIcon";
import { LangSwitch } from "./LangSwitch";
import { illustrationUrl } from "./illustrations";
import { Sheet } from "./Sheet";

interface Props {
  lang: Lang;
  name: string;
  avatar: string;
  muted: boolean;
  /** Shells earned. The map passes 0 until shells exist (#433). */
  shells: number;
  /** Badges earned, for the Medal sheet: lessons the kid can see, over all maps. */
  earned: LessonMeta[];
  badgeTotal: number;
  onLang: (l: Lang) => void;
  onToggleMute: () => void;
  onParents: () => void;
  onTimeline: () => void;
  onSwitchProfile: () => void;
  /** The logo: home is the map, so on the map it only brings the page back to the top. */
  onHome: () => void;
}

type Open = "settings" | "medals" | null;

/**
 * The header of the map screen (issue #435, ADR 0019): what a kid needs often stays in view
 * (logo, shells, Timeline, Medals, profile); what is rare or set once sits behind the gear.
 */
export function MapHeader(props: Props) {
  const { lang, name, avatar, muted, shells, earned, badgeTotal } = props;
  const who = villagerOf(avatar);
  const [open, setOpen] = useState<Open>(null);
  const medalButton = useRef<HTMLButtonElement>(null);
  const gearButton = useRef<HTMLButtonElement>(null);
  const shellText = `${shells} ${tPlural(lang, "shellWord", shells)}`;

  return (
    <header className="map-header">
      <h1 className="map-logo">
        <button
          type="button"
          className="map-logo-btn"
          aria-label={t(lang, "logoHome")}
          onClick={props.onHome}
        >
          <KitIcon name="ripples-logo" size={36} />
          <span className="map-logo-text" aria-hidden="true">
            {t(lang, "appName")}
          </span>
        </button>
      </h1>

      <div className="map-pill map-shells" role="img" aria-label={shellText}>
        <KitIcon name="shell" size={28} />
        <span className="map-pill-text">
          {shells}
          <span className="map-more"> {tPlural(lang, "shellWord", shells)}</span>
        </span>
      </div>

      <div className="map-icons">
        <IconButton icon="globe" label={t(lang, "worldTimeline")} onClick={props.onTimeline} />
        <IconButton
          icon="medal"
          label={t(lang, "medals")}
          onClick={() => setOpen("medals")}
          buttonRef={medalButton}
        />
        <IconButton
          icon="gear"
          label={t(lang, "settings")}
          onClick={() => setOpen("settings")}
          buttonRef={gearButton}
        />
      </div>

      <button
        type="button"
        className="profile-btn"
        aria-label={`${t(lang, "switchProfile")}: ${name}`}
        title={t(lang, "switchProfile")}
        onClick={props.onSwitchProfile}
      >
        <svg className="profile-face" data-avatar={who} viewBox="0 0 100 100" aria-hidden="true">
          <image href={illustrationUrl(who, "happy", true)} width="100" height="100" />
        </svg>
        <span className="profile-name">{name}</span>
      </button>

      {open === "settings" && (
        <Sheet
          title={t(lang, "settings")}
          closeLabel={t(lang, "sheetClose")}
          onClose={() => setOpen(null)}
          returnFocusTo={gearButton}
        >
          <div className="sheet-rows">
            <div className="sheet-row">
              <span className="sheet-row-label">{t(lang, "language")}</span>
              <LangSwitch lang={lang} onLang={props.onLang} />
            </div>
            <button
              type="button"
              className="sheet-row sheet-row-btn"
              aria-pressed={muted}
              onClick={props.onToggleMute}
            >
              <UiIcon name={muted ? "speakerOff" : "speakerOn"} />
              {t(lang, muted ? "unmute" : "mute")}
            </button>
            <button type="button" className="sheet-row sheet-row-btn" onClick={props.onParents}>
              <UiIcon name="lock" />
              {t(lang, "parents")}
            </button>
          </div>
        </Sheet>
      )}

      {open === "medals" && (
        <Sheet
          title={t(lang, "badges")}
          closeLabel={t(lang, "sheetClose")}
          onClose={() => setOpen(null)}
          returnFocusTo={medalButton}
        >
          <p className="medal-count">
            {t(lang, "badgeCount", { earned: earned.length, total: badgeTotal })}
          </p>
          {earned.length === 0 ? (
            <p className="medal-empty">{t(lang, "badgesEmpty")}</p>
          ) : (
            <ul className="medal-list">
              {earned.map((l) => {
                const title = getLessonTitle(l, lang);
                return (
                  <li key={l.id} className="medal medal-on" title={title}>
                    <span aria-hidden="true">
                      <LessonIcon id={l.id} size={34} />
                    </span>
                    <span className="sr-only">
                      {title}: {t(lang, "lessonDone")}
                    </span>
                  </li>
                );
              })}
            </ul>
          )}
        </Sheet>
      )}
    </header>
  );
}

function IconButton({
  icon,
  label,
  onClick,
  buttonRef,
}: {
  icon: UiIconName;
  label: string;
  onClick: () => void;
  buttonRef?: React.RefObject<HTMLButtonElement | null>;
}) {
  return (
    <button
      ref={buttonRef}
      type="button"
      className="map-icon-btn"
      aria-label={label}
      onClick={onClick}
    >
      <UiIcon name={icon} size={32} />
    </button>
  );
}
