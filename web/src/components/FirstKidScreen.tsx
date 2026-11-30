import { useState } from "react";
import { defaultAvatar } from "../avatar";
import { t } from "../i18n";
import type { Lang } from "../progress";
import { LangSwitch } from "./LangSwitch";
import { Otto } from "./Otto";
import { ProfileForm } from "./ProfileForm";

interface Props {
  lang: Lang;
  onLang: (l: Lang) => void;
  /** Resolves to false when the profile was not saved. */
  onAdd: (nickname: string, avatar: string) => Promise<boolean>;
  /** Called after the kid was saved. */
  onAdded: () => void;
}

/**
 * First run: a family with no kid profile adds the first one. No maths gate here.
 * A failed save keeps what the child typed, shows a calm panel and Otto encourages.
 */
export function FirstKidScreen({ lang, onLang, onAdd, onAdded }: Props) {
  const [failed, setFailed] = useState(false);
  return (
    <main className="profile-screen first-kid">
      <div className="profile-lang">
        <LangSwitch lang={lang} onLang={onLang} ticked />
      </div>
      <div className="first-kid-head">
        <Otto fluid pose={failed ? "encourage" : "wave"} />
        <h1>{t(lang, "firstKidTitle")}</h1>
        <p className="first-kid-intro">{t(lang, "firstKidIntro")}</p>
      </div>
      <div className="first-kid-card">
        <ProfileForm
          lang={lang}
          variant="child"
          name={t(lang, "addKid")}
          initial={{ nickname: "", avatar: defaultAvatar([]) }}
          submitLabel={t(lang, "firstKidAdd")}
          failed={failed}
          onSubmit={(nickname, avatar) => {
            setFailed(false);
            void onAdd(nickname, avatar).then((saved) => {
              if (saved) onAdded();
              else setFailed(true);
            });
          }}
        />
        <p className="first-kid-later">{t(lang, "firstKidLater")}</p>
      </div>
    </main>
  );
}
