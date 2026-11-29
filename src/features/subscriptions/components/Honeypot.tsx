/*
 * Invisible field bots fill in and people never see.
 * Clipped in place (no large negative offset: in an RTL page that would widen the scrollable area).
 */
export function Honeypot() {
  return (
    <div
      aria-hidden
      style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap", opacity: 0 }}
    >
      <label>
        Website
        <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
    </div>
  );
}
