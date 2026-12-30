export default function handlePickerKey(e, picker, batches) {
  const { expanded, setExpanded, active, setActive, matches, choose } = picker;
  if (e.key === "Escape" && expanded) {
    e.preventDefault();
    setExpanded(false);
  } else if (["ArrowDown", "ArrowUp"].includes(e.key)) {
    e.preventDefault();
    setExpanded(true);
    const next = Math.min(matches.length - 1, Math.max(0, active + (e.key === "ArrowDown" ? 1 : -1)));
    setActive(next);
    document.getElementById("choice-" + next)?.scrollIntoView({ block: "nearest" });
  } else if (expanded && e.key === "Enter") {
    e.preventDefault();
    const match = matches[active] ?? (matches.length === 1 ? matches[0] : null);
    if (match) choose(match);
    else if (!batches) setExpanded(false);
  }
}
