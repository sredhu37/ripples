import { useRef, useState } from "react";
import { villagerOf } from "../avatar";
import { getLessonTitle, type LessonMeta } from "../lessons";
import { t, tPlural } from "../i18n";
import type { Lang } from "../progress";
import { LessonIcon, UiIcon, type UiIconName } from "./appIcons";
import { CAST } from "./cast";
import { Person } from "./icons";
import { KitIcon } from "./KitIcon";
import { LangSwitch } from "./LangSwitch";
import { Sheet } from "./Sheet";

interface Props {
  lang: Lang;
  name: string;
  avatar: string;
  muted: boolean;
  /** Stones finished on the map on screen, and all its stones. */
  done: number;
  total: number;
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
}

type Open = "settings" | "medals" | null;

/**
 * The header of the map screen (issue #435, ADR 0019): what a kid needs often stays in view
 * (profile, progress, shells, Timeline, Medals); what is rare or set once sits behind the gear.
 */
export function MapHeader(props: Props) {
  const { lang, name, avatar, muted, done, total, shells, earned, badgeTotal } = props;
  const who = villagerOf(avatar);
  const [open, setOpen] = useState<Open>(null);
  const medalButton = useRef<HTMLButtonElement>(null);
  const gearButton = useRef<HTMLButtonElement>(null);
  const shellText = `${shells} ${tPlural(lang, "shellWord", shells)}`;

  return (
    <header className="map-header">
      <button
        type="button"
        className="profile-btn"
        aria-label={`${t(lang, "switchProfile")}: ${name}`}
        title={t(lang, "switchProfile")}
        onClick={props.onSwitchProfile}
      >
        <svg className="profile-face" data-avatar={who} viewBox="0 0 100 100" aria-hidden="true">
          <Person {...CAST[who]} />
        </svg>
        <span className="profile-name">{name}</span>
      </button>

      <h1 className="map-logo">
        <KitIcon name="ripples-logo" size={36} />
        <span className="map-logo-text">{t(lang, "appName")}</span>
      </h1>

      <div
        className="map-pill map-progress"
        role="img"
        aria-label={t(lang, "stonesLabel", { done, total })}
      >
        <span className="map-pill-text">
          {t(lang, "stonesOf", { done, total })}
          <span className="map-more"> {tPlural(lang, "stoneWord", total)}</span>
        </span>
        <span className="map-bar" aria-hidden="true">
          <span style={{ width: `${total === 0 ? 0 : Math.round((done / total) * 100)}%` }} />
        </span>
      </div>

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
