import { useState, useRef } from "react";

export default function useMedicinePicker({ options, batches, initial, onPick, onType }) {
  const format = m => batches ? m.name + " · " + m.batch : m.name;
  const [text, setText] = useState(initial ? format(initial) : "");
  const [expanded, setExpanded] = useState(false);
  const [active, setActive] = useState(-1);
  const [browse, setBrowse] = useState(true);
  const input = useRef(null);
  const normalize = s => s.toLowerCase().replace(/\s/g, "");
  const query = browse ? "" : normalize(text);
  const matches = options.filter(m =>
    normalize([m.name, m.category, batches ? m.batch : ""].join(" ")).includes(query),
  );

  function showAll() {
    setBrowse(true);
    setExpanded(true);
    setActive(-1);
  }
  function choose(m) {
    setText(format(m));
    onPick(m);
    setExpanded(false);
    input.current.blur();
  }

  function handleChange(e) {
    setText(e.target.value);
    setExpanded(true);
    setActive(-1);
    setBrowse(false);
    onType();
  }

  return { text, expanded, setExpanded, active, setActive, input, matches, showAll, choose, handleChange };
}
