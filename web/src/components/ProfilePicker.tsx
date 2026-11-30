import { t } from "../i18n";
import { MAX_PROFILES, type Profile } from "../api";
import type { Lang } from "../progress";
import { KitIcon } from "./KitIcon";
import { LangSwitch } from "./LangSwitch";
import { LegalLinks } from "./LegalLinks";
import type { LegalPage } from "../legal/texts";
import { Otto } from "./Otto";
import { ProfileTile } from "./ProfileTile";

interface Props {
  lang: Lang;
  profiles: Profile[];
  onLang: (l: Lang) => void;
  onPick: (id: string) => void;
  onParents: () => void;
  onAddKid: () => void;
  onLegal: (page: LegalPage) => void;
}

/** The start screen of a logged-in device: a kid taps their own picture. No password for kids. */
export function ProfilePicker({
  lang,
  profiles,
  onLang,
  onPick,
  onParents,
  onAddKid,
  onLegal,
}: Props) {
  return (
    <main className="profile-screen picker">
      <div className="profile-lang">
        <LangSwitch lang={lang} onLang={onLang} ticked />
      </div>
      <Otto fluid />
      <h1>{t(lang, "pickerTitle")}</h1>
      {profiles.length === 0 && <p className="picker-none">{t(lang, "pickerNone")}</p>}
      <ul className="picker-grid">
        {profiles.map((p) => (
          <li key={p.id}>
            <ProfileTile nickname={p.nickname} avatar={p.avatar} onClick={() => onPick(p.id)} />
          </li>
        ))}
        {profiles.length < MAX_PROFILES && (
          <li>
            <button
              type="button"
              className="kid-tile kid-tile-add"
              aria-label={t(lang, "addKidAria")}
              onClick={onAddKid}
            >
              <span className="kid-add-face">
                <KitIcon name="plus" size="40%" />
                <span className="kid-add-lock">
                  <KitIcon name="lock" size="55%" />
                </span>
              </span>
              <span className="kid-name">{t(lang, "addKid")}</span>
            </button>
          </li>
        )}
      </ul>
      <button className="picker-grownups" type="button" onClick={onParents}>
        <KitIcon name="lock" size="1.1em" />
        {t(lang, "grownUps")}
      </button>
      <LegalLinks lang={lang} onOpen={onLegal} />
    </main>
  );
}
