import { useState } from "react";
import { MAX_PROFILES, type Profile } from "../api";
import { defaultAvatar } from "../avatar";
import { NO_LESSONS } from "../features";
import { t } from "../i18n";
import { CURRICULUM_GROUPS, LESSONS, getGroupTitle, getLessonTitle } from "../lessons";
import type { Lang } from "../progress";
import { BackButton } from "./BackButton";
import { ConfirmDialog } from "./ConfirmDialog";
import { KitIcon } from "./KitIcon";
import { LangSwitch } from "./LangSwitch";
import { ProfileForm } from "./ProfileForm";
import { Portrait } from "./ProfileTile";

interface Props {
  lang: Lang;
  profiles: Profile[];
  /** The kid whose trail opened this screen. The screen starts on this kid's detail. */
  activeId?: string | null;
  /** Ask the maths question first. False right after login with no profile yet. */
  gated: boolean;
  /** Paused lessons (see `features.ts`): left out of the lesson list. Default: none. */
  paused?: ReadonlySet<string>;
  onLang: (l: Lang) => void;
  /** Resolves to false when the profile was not saved. */
  onAdd: (nickname: string, avatar: string) => Promise<boolean>;
  onChange: (id: string, changes: { nickname?: string; avatar?: string }) => void;
  onDelete: (id: string) => void;
  onToggleLesson: (id: string, lessonId: string, enabled: boolean) => void;
  onFacts: () => void;
  onLogout: () => void;
  onClose: () => void;
  /** Opened from the picker's "Add a kid" tile: the add form starts open and focused. */
  addKid?: boolean;
  /** Called after a profile was saved from the "Add a kid" path. */
  onAdded?: () => void;
}

function makeGate() {
  return { a: 6 + Math.floor(Math.random() * 5), b: 6 + Math.floor(Math.random() * 5) };
}

interface LessonListProps {
  lang: Lang;
  profile: Profile;
  paused: ReadonlySet<string>;
  onToggleLesson: (id: string, lessonId: string, enabled: boolean) => void;
}

/** One kid's lessons: a group accordion per curriculum group, a switch per lesson. */
function LessonList({ lang, profile, paused, onToggleLesson }: LessonListProps) {
  return (
    <div className="curriculum-groups">
      {CURRICULUM_GROUPS.map((group) => {
        const groupLessons = LESSONS.filter(
          (l) => group.lessonIds.includes(l.id) && !paused.has(l.id),
        );
        if (groupLessons.length === 0) return null;
        const disabledCount = groupLessons.filter((l) =>
          profile.disabledLessons.includes(l.id),
        ).length;
        return (
          <details key={group.id} className="lesson-group-accordion">
            <summary className="lesson-group-summary">
              <span className="lesson-group-title">{getGroupTitle(group, lang)}</span>
              <span className="lesson-group-count">
                {groupLessons.length - disabledCount} / {groupLessons.length}
              </span>
            </summary>
            <div className="lesson-toggle-list">
              {groupLessons.map((l) => {
                const isOff = profile.disabledLessons.includes(l.id);
                const title = getLessonTitle(l, lang);
                return (
                  <label
                    key={l.id}
                    className={`lesson-toggle-row ${isOff ? "lesson-toggle-row-off" : ""}`}
                  >
                    <span className="lesson-toggle-info">
                      <span className="lesson-toggle-title">{title}</span>
                      <span className="lesson-toggle-status">
                        {t(lang, isOff ? "lessonDisabled" : "lessonEnabled")}
                      </span>
                    </span>
                    <span className="toggle-switch">
                      <input
                        type="checkbox"
                        className="toggle-input"
                        checked={!isOff}
                        onChange={(e) => onToggleLesson(profile.id, l.id, e.target.checked)}
                        aria-label={`${title}: ${t(lang, isOff ? "lessonDisabled" : "lessonEnabled")}`}
                      />
                      <span className="toggle-slider" aria-hidden="true" />
                    </span>
                  </label>
                );
              })}
            </div>
          </details>
        );
      })}
    </div>
  );
}

/** Parent area: kid list, one detail per kid, fact cards, account. Behind a maths gate. */
export function FamilySettings({
  lang,
  profiles,
  activeId = null,
  gated,
  paused = NO_LESSONS,
  onLang,
  onAdd,
  onChange,
  onDelete,
  onToggleLesson,
  onFacts,
  onLogout,
  onClose,
  addKid = false,
  onAdded,
}: Props) {
  const [gate] = useState(makeGate);
  const [open, setOpen] = useState(!gated);
  const [answer, setAnswer] = useState("");
  const [gateWrong, setGateWrong] = useState(false);
  // "add", the id of the kid whose detail is open, or null for the kid list.
  // With no profile yet, or from the picker's Add a kid tile, the add form starts open.
  // From a trail it starts on that kid.
  const [view, setView] = useState<string | null>(() =>
    profiles.length === 0 || addKid
      ? "add"
      : profiles.some((p) => p.id === activeId)
        ? activeId
        : null,
  );
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [addFailed, setAddFailed] = useState(false);

  // Both the gate and the settings leave to the trail with a kid active, else the picker.
  const backButton = (
    <BackButton label={t(lang, activeId ? "allLessons" : "pickerTitle")} onClick={onClose} />
  );

  if (!open) {
    return (
      <main className="screen center">
        <form
          className="panel"
          onSubmit={(e) => {
            e.preventDefault();
            if (Number(answer) === gate.a * gate.b) setOpen(true);
            else setGateWrong(true);
          }}
        >
          {backButton}
          <div className="panel-head">
            <h2>{t(lang, "parents")}</h2>
            <LangSwitch lang={lang} onLang={onLang} />
          </div>
          <p>{t(lang, "gateQuestion", gate)}</p>
          <input
            className="text-input"
            inputMode="numeric"
            autoFocus
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            aria-label={t(lang, "gateQuestion", gate)}
          />
          {gateWrong && <p role="alert">{t(lang, "gateWrong")}</p>}
          <div className="row">
            <button className="btn" type="submit">
              {t(lang, "gateGo")}
            </button>
          </div>
        </form>
      </main>
    );
  }

  const kid = profiles.find((p) => p.id === view);

  /** Round arrow on a phone, arrow and the name of the destination from tablet width up. */
  const header = (back: { label: string; onClick: () => void }, title: string, kicker: string) => (
    <header className="settings-head">
      <button
        type="button"
        className="settings-back"
        aria-label={back.label}
        onClick={back.onClick}
      >
        <KitIcon name="arrow-left" size={22} />
        <span className="settings-back-label" aria-hidden="true">
          {back.label}
        </span>
      </button>
      <div className="settings-title">
        <span className="settings-kicker">{kicker}</span>
        <h1>{title}</h1>
      </div>
      <LangSwitch lang={lang} onLang={onLang} ticked />
    </header>
  );

  if (kid) {
    return (
      <main className="settings-page">
        {header(
          { label: t(lang, "backToKids"), onClick: () => setView(null) },
          t(lang, "editProfile", { name: kid.nickname }),
          t(lang, "familyTitle"),
        )}
        <div className="settings-detail">
          <ProfileForm
            key={kid.id}
            lang={lang}
            variant="parent"
            name={t(lang, "editProfile", { name: kid.nickname })}
            initial={kid}
            submitLabel={t(lang, "save")}
            onSubmit={(nickname, avatar) => {
              onChange(kid.id, { nickname, avatar });
              setView(null);
            }}
          />
          <button className="delete-link" type="button" onClick={() => setConfirmDelete(true)}>
            {t(lang, "deleteProfile", { name: kid.nickname })}
          </button>

          <section className="settings-section">
            <h2>{t(lang, "lessonsOf", { name: kid.nickname })}</h2>
            <p>{t(lang, "lessonSelectionHelp")}</p>
            <LessonList lang={lang} profile={kid} paused={paused} onToggleLesson={onToggleLesson} />
          </section>
        </div>
        {confirmDelete && (
          <ConfirmDialog
            title={t(lang, "deleteTitle", { name: kid.nickname })}
            message={t(lang, "deleteSure", { name: kid.nickname })}
            confirmLabel={t(lang, "delete")}
            cancelLabel={t(lang, "cancel")}
            onCancel={() => setConfirmDelete(false)}
            onConfirm={() => {
              setConfirmDelete(false);
              setView(null);
              onDelete(kid.id);
            }}
          />
        )}
      </main>
    );
  }

  const adding = profiles.length < MAX_PROFILES && view === "add";
  const list = (
    <section className="settings-kids" aria-labelledby="kid-profiles-title">
      <h2 id="kid-profiles-title">
        <span>{t(lang, "profilesTitle")}</span>
        <span className="settings-kid-count">
          {t(lang, "kidCount", { n: profiles.length, max: MAX_PROFILES })}
        </span>
      </h2>
      <ul className="profile-list">
        {profiles.map((p) => (
          <li key={p.id}>
            <button
              className="profile-row"
              type="button"
              aria-label={t(lang, "editProfile", { name: p.nickname })}
              onClick={() => setView(p.id)}
            >
              <span className="profile-row-face">
                <Portrait avatar={p.avatar} />
              </span>
              <span className="profile-row-name">{p.nickname}</span>
              <span className="profile-row-edit" aria-hidden="true">
                {t(lang, "edit")}
              </span>
              <span className="profile-row-chevron" aria-hidden="true">
                <KitIcon name="chevron-right" size={24} />
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
  const addArea =
    profiles.length >= MAX_PROFILES ? (
      <p role="status">{t(lang, "profileLimit", { n: MAX_PROFILES })}</p>
    ) : adding ? (
      <ProfileForm
        lang={lang}
        variant="parent"
        name={t(lang, "addKid")}
        showHeading
        initial={{ nickname: "", avatar: defaultAvatar(profiles) }}
        submitLabel={t(lang, "addKidSubmit")}
        autoFocus={addKid}
        failed={addFailed}
        onSubmit={(nickname, avatar) => {
          setAddFailed(false);
          void onAdd(nickname, avatar).then((saved) => {
            if (!saved) {
              setAddFailed(true);
              return;
            }
            setView(null);
            if (addKid) onAdded?.();
          });
        }}
        onCancel={profiles.length > 0 ? () => setView(null) : undefined}
      />
    ) : (
      <button className="settings-add" type="button" onClick={() => setView("add")}>
        {t(lang, "addProfile")}
      </button>
    );

  return (
    <main className="settings-page">
      {header(
        { label: t(lang, activeId ? "allLessons" : "pickerTitle"), onClick: onClose },
        t(lang, "familyTitle"),
        t(lang, "forGrownUps"),
      )}
      <div className={adding ? "settings-body settings-body-wide" : "settings-body"}>
        <div className={adding ? "settings-cols" : "settings-stack"}>
          {list}
          <div className="settings-add-area">{addArea}</div>
        </div>

        <div className="settings-stack">
          <section className="settings-section">
            <h2>{t(lang, "factCards")}</h2>
            <p>{t(lang, "factCardsHelp")}</p>
            <button className="settings-add" type="button" onClick={onFacts}>
              {t(lang, "factCards")}
            </button>
          </section>

          <section className="settings-section account-section" aria-labelledby="account-title">
            <h2 id="account-title">{t(lang, "accountTitle")}</h2>
            <button className="btn-text" type="button" onClick={onLogout}>
              {t(lang, "logout")}
            </button>
          </section>
        </div>
      </div>
    </main>
  );
}
