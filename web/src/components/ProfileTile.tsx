import { villagerOf } from "../avatar";
import { illustrationUrl, type Expression } from "./illustrations";

interface PortraitProps {
  /** Stored avatar value. One the app cannot draw shows the first villager. */
  avatar: string;
  expression?: Expression;
}

/** The round portrait of a villager. Decoration: the name or label sits on the control around it. */
export function Portrait({ avatar, expression = "happy" }: PortraitProps) {
  const who = villagerOf(avatar);
  return (
    <svg className="kid-face" data-avatar={who} viewBox="0 0 100 100" aria-hidden="true">
      <image href={illustrationUrl(who, expression, true)} width="100" height="100" />
    </svg>
  );
}

interface Props {
  nickname: string;
  avatar: string;
  onClick: () => void;
}

/** A kid on the picker: the portrait and the nickname on a kit card. */
export function ProfileTile({ nickname, avatar, onClick }: Props) {
  return (
    <button type="button" className="kid-tile" aria-label={nickname} onClick={onClick}>
      <Portrait avatar={avatar} />
      <span className="kid-name">{nickname}</span>
    </button>
  );
}
