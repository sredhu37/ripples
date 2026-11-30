import { useState } from "react";
import { VILLAGERS } from "../avatar";
import { t } from "../i18n";
import { cleanName, type Lang } from "../progress";
import { KitIcon } from "./KitIcon";
import { Portrait } from "./ProfileTile";

/** Nickname length limit, also enforced by the server. */
const NICKNAME_MAX = 20;

interface Props {
  lang: Lang;
  /** child: the first-kid screen, big and warm. parent: inside family settings, calm. */
  variant: "child" | "parent";
  initial: { nickname: string; avatar: string };
  submitLabel: string;
  /** Spoken name of the form. */
  name: string;
  /** Show the name as a heading at the top of the form (the add form in family settings). */
  showHeading?: boolean;
  autoFocus?: boolean;
  /** The last save did not work: show the calm yellow panel. */
  failed?: boolean;
  onSubmit: (nickname: string, avatar: string) => void;
  onCancel?: () => void;
}

/**
 * Nickname field with its hint and counter, a larger copy of the pick, the grid of the 11 people
 * to pick from (named "Picture n of 11" for screen readers, no names as text), and the actions.
 * The button waits for a nickname.
 */
export function ProfileForm({
  lang,
  variant,
  initial,
  submitLabel,
  name,
  showHeading = false,
  autoFocus,
  failed = false,
  onSubmit,
  onCancel,
}: Props) {
  const [nickname, setNickname] = useState(initial.nickname);
  const [avatar, setAvatar] = useState(initial.avatar);
  const clean = cleanName(nickname);
  const child = variant === "child";
  const pickLabel = t(lang, child ? "pickYourPicture" : "pickAvatar");
  return (
    <form
      className={`profile-form profile-form-${variant}`}
      aria-label={name}
      onSubmit={(e) => {
        e.preventDefault();
        if (clean) onSubmit(clean, avatar);
      }}
    >
      {showHeading && <h2 className="profile-form-heading">{name}</h2>}

      <div className="profile-field">
        <label htmlFor="profile-nickname">
          {t(lang, child ? "nicknameLabelChild" : "nicknameLabel")}
        </label>
        <div className="profile-field-row">
          <span className="profile-preview" role="img" aria-label={t(lang, "yourPicture")}>
            <Portrait avatar={avatar} expression="excited" />
          </span>
          <input
            id="profile-nickname"
            className="profile-input"
            value={nickname}
            maxLength={NICKNAME_MAX}
            autoFocus={autoFocus}
            autoComplete="off"
            placeholder={t(lang, child ? "nicknamePlaceholderChild" : "nicknameLabel")}
            aria-describedby="profile-nickname-hint"
            onChange={(e) => setNickname(e.target.value)}
          />
        </div>
        <div id="profile-nickname-hint" className="profile-hint-row">
          <p className="profile-hint">
            <KitIcon name="bulb" size="1.35em" />
            {t(lang, "nicknameHint")}
          </p>
          <span className="profile-count">
            {nickname.length} / {NICKNAME_MAX}
          </span>
        </div>
      </div>

      <div className="profile-pick">
        <p className="profile-pick-label">{pickLabel}</p>
        <div role="group" aria-label={pickLabel} className="picture-grid">
          {VILLAGERS.map((who, i) => (
            <button
              key={who}
              type="button"
              className="picture"
              aria-label={t(lang, "pictureN", { n: i + 1, total: VILLAGERS.length })}
              aria-pressed={avatar === who}
              onClick={() => setAvatar(who)}
            >
              <Portrait avatar={who} />
              {avatar === who && (
                <span className="picture-tick" aria-hidden="true">
                  <KitIcon name="check" size="100%" />
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {failed && (
        <div className="profile-failed" role="alert">
          <KitIcon name="bulb" size="1.5em" />
          <span>{t(lang, "saveFailed")}</span>
        </div>
      )}

      <div className="profile-actions">
        <button className="profile-submit" type="submit" disabled={!clean}>
          {submitLabel}
          {child && <KitIcon name="arrow-right" size="1.1em" />}
        </button>
        {onCancel && (
          <button className="profile-cancel" type="button" onClick={onCancel}>
            {t(lang, "cancel")}
          </button>
        )}
      </div>
    </form>
  );
}
