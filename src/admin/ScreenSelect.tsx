import { SCREENS } from "./notifyScreens";
import type { ScreenKey } from "./notifyScreens";

const GROUP_ORDER = [...new Set(SCREENS.map((s) => s.group))];

/** Grouped <select> of SCREENS. */
export default function ScreenSelect({ value, onChange, className = "" }: { value: ScreenKey; onChange: (k: ScreenKey) => void; className?: string }) {
  return (
    <select value={value} onChange={(e) => onChange(e.target.value as ScreenKey)} className={className} aria-label="Opens on tap">
      {GROUP_ORDER.map((g) => (
        <optgroup key={g} label={g}>
          {SCREENS.filter((s) => s.group === g).map((s) => (
            <option key={s.key || "default"} value={s.key}>{s.label}</option>
          ))}
        </optgroup>
      ))}
    </select>
  );
}
