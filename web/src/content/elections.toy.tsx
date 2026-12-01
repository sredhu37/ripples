import { useState } from "react";
import type { Lang } from "../progress";
import { ActionPrompt, CheckButton } from "../lesson/toolkit";
import { illustrationUrl } from "../components/illustrations";
import type { CastName } from "../components/cast";
import { PavilionArt, PierArt } from "./elections.diagrams";
import "./elections.css";

export type Choice = "pier" | "pavilion";
export type Votes = Record<string, Choice>;

export const VOTERS: CastName[] = ["Finn", "Bea", "Sam", "Luca", "Maya"];

export const START_VOTES: Votes = {
  Finn: "pier",
  Bea: "pavilion",
  Sam: "pavilion",
  Luca: "pier",
  Maya: "pier",
};

export function tally(votes: Votes): Record<Choice, number> {
  const values = Object.values(votes);
  return {
    pier: values.filter((v) => v === "pier").length,
    pavilion: values.filter((v) => v === "pavilion").length,
  };
}

export function winner(votes: Votes): Choice | "tie" {
  const { pier, pavilion } = tally(votes);
  if (pier === pavilion) return "tie";
  return pier > pavilion ? "pier" : "pavilion";
}

export function flipVote(votes: Votes, who: string): Votes {
  return { ...votes, [who]: votes[who] === "pier" ? "pavilion" : "pier" };
}

const words: Record<Lang, Record<string, string>> = {
  en: {
    toyPrompt: "Tap a villager to change their vote. Watch the count.",
    quizPrompt: "Tap villagers to change their votes. Then press Check.",
    pier: "Harbor pier",
    pavilion: "Market pavilion",
    votes: "votes",
    vote: "vote",
    lead: "Most votes",
    pierWins: "The harbor pier has the most votes.",
    pavilionWins: "The market pavilion has the most votes.",
    tie: "Same number of votes. Nobody wins yet.",
    retry: "The pier still has more votes. Change a vote and check again.",
    right: "The pavilion has more votes, so it wins.",
    tapToChange: "Tap to change",
  },
  de: {
    toyPrompt: "Tippe auf eine Person, um ihre Stimme zu ändern. Schau auf die Zahlen.",
    quizPrompt: "Tippe auf Leute, um Stimmen zu ändern. Dann drücke Prüfen.",
    pier: "Hafenanleger",
    pavilion: "Marktpavillon",
    votes: "Stimmen",
    vote: "Stimme",
    lead: "Meiste Stimmen",
    pierWins: "Der Hafenanleger hat die meisten Stimmen.",
    pavilionWins: "Der Marktpavillon hat die meisten Stimmen.",
    tie: "Gleich viele Stimmen. Noch gewinnt niemand.",
    retry: "Der Anleger hat noch mehr Stimmen. Ändere eine Stimme und prüfe noch einmal.",
    right: "Der Pavillon hat mehr Stimmen, also gewinnt er.",
    tapToChange: "Tippen zum Ändern",
  },
  pl: {
    toyPrompt: "Dotknij mieszkańca, żeby zmienić jego głos. Patrz na liczby.",
    quizPrompt: "Dotykaj mieszkańców, by zmieniać głosy. Potem naciśnij Sprawdź.",
    pier: "Pomost rybacki",
    pavilion: "Pawilon targowy",
    votes: "głosów",
    vote: "głos",
    lead: "Najwięcej głosów",
    pierWins: "Pomost rybacki ma najwięcej głosów.",
    pavilionWins: "Pawilon targowy ma najwięcej głosów.",
    tie: "Tyle samo głosów. Nikt jeszcze nie wygrywa.",
    retry: "Pomost nadal ma więcej głosów. Zmień jeden głos i sprawdź jeszcze raz.",
    right: "Pawilon ma więcej głosów, więc wygrywa.",
    tapToChange: "Dotknij, aby zmienić",
  },
};

function Icon({ kind }: { kind: Choice }) {
  return (
    <svg viewBox="-4 0 108 92" className="elections-icon" aria-hidden="true">
      {kind === "pier" ? <PierArt /> : <PavilionArt />}
    </svg>
  );
}

export function ElectionsToy({
  lang,
  mode = "toy",
  onDone,
  onAnswer,
}: {
  lang: Lang;
  mode?: "toy" | "quiz";
  onDone?: () => void;
  onAnswer?: (correct: boolean) => void;
}) {
  const [votes, setVotes] = useState<Votes>(START_VOTES);
  const [taps, setTaps] = useState(0);
  const [solved, setSolved] = useState(false);
  const [triedWrong, setTriedWrong] = useState(false);
  const w = words[lang];
  const counts = tally(votes);
  const leader = winner(votes);

  const change = (who: string) => {
    if (solved) return;
    setVotes((v) => flipVote(v, who));
    setTriedWrong(false);
    const next = taps + 1;
    setTaps(next);
    if (mode === "toy" && next === 2) onDone?.();
  };

  const check = () => {
    if (leader === "pavilion") {
      setSolved(true);
      setTriedWrong(false);
      onAnswer?.(true);
    } else {
      setTriedWrong(true);
      onAnswer?.(false);
    }
  };

  const projects: Choice[] = ["pier", "pavilion"];
  const result = leader === "tie" ? w.tie : leader === "pier" ? w.pierWins : w.pavilionWins;

  return (
    <div className="elections-toy">
      <ActionPrompt lang={lang}>{mode === "quiz" ? w.quizPrompt : w.toyPrompt}</ActionPrompt>
      <div className="elections-projects">
        {projects.map((p) => (
          <section
            key={p}
            className={`elections-project elections-${p}${leader === p ? " is-leading" : ""}`}
          >
            <Icon kind={p} />
            <strong className="elections-project-name">{w[p]}</strong>
            <span className="elections-count" data-testid={`count-${p}`}>
              {counts[p]} {counts[p] === 1 ? w.vote : w.votes}
            </span>
            <span className="elections-blocks" aria-hidden="true">
              {Array.from({ length: counts[p] }, (_, i) => (
                <i key={i} />
              ))}
            </span>
            <span
              className="elections-lead"
              style={{ visibility: leader === p ? "visible" : "hidden" }}
            >
              {w.lead}
            </span>
          </section>
        ))}
      </div>
      <div className="elections-voters" role="group">
        {VOTERS.map((who) => {
          const choice = votes[who];
          return (
            <button
              key={who}
              type="button"
              className={`elections-voter elections-${choice}`}
              disabled={solved}
              onClick={() => change(who)}
              aria-label={`${who}: ${w[choice]}. ${w.tapToChange}`}
            >
              <img src={illustrationUrl(who, "happy")} alt="" />
              <strong>{who}</strong>
              <span className="elections-voter-choice">
                <Icon kind={choice} />
                <span>{w[choice]}</span>
              </span>
            </button>
          );
        })}
      </div>
      <p className="elections-result" role="status">
        {solved ? w.right : result}
      </p>
      {mode === "quiz" && !solved && (
        <div className="row nav">
          <CheckButton lang={lang} onClick={check} />
        </div>
      )}
      {mode === "quiz" && triedWrong && <p className="elections-feedback">{w.retry}</p>}
    </div>
  );
}
