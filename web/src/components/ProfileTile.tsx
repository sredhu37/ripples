import { villagerOf } from "../avatar";
import { illustrationUrl } from "./illustrations";

interface Props {
  nickname: string;
  /** Stored avatar value. One the app cannot draw shows the first villager. */
  avatar: string;
  /** Makes the tile a button. Without it the tile is a plain picture and name. */
  onClick?: () => void;
  selected?: boolean;
  /** Accessible name of the button. Defaults to the nickname. */
  label?: string;
  showName?: boolean;
}

/** A villager picture with the nickname under it. Used by the picker and family settings. */
export function ProfileTile({
  nickname,
  avatar,
  onClick,
  selected = false,
  label,
  showName = true,
}: Props) {
  const who = villagerOf(avatar);
  const inner = (
    <>
      <svg className="tile-face" data-avatar={who} viewBox="0 0 100 100" aria-hidden="true">
        <image href={illustrationUrl(who, "happy", true)} width="100" height="100" />
      </svg>
      {showName && <span className="tile-name">{nickname}</span>}
      {selected && (
        <span className="tile-check" aria-hidden="true">
          ✓
        </span>
      )}
    </>
  );
  if (!onClick) return <div className="tile">{inner}</div>;
  return (
    <button
      type="button"
      className={selected ? "tile tile-btn tile-on" : "tile tile-btn"}
      aria-label={label ?? nickname}
      aria-pressed={selected ? true : undefined}
      onClick={onClick}
    >
      {inner}
    </button>
  );
}
