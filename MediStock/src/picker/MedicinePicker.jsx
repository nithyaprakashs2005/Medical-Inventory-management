import React from "react";
import Icon from "../ui/Icon.jsx";
import useMedicinePicker from "./useMedicinePicker.js";
import handlePickerKey from "./handlePickerKey.js";
import MedicineOptions from "./MedicineOptions.jsx";

export default function MedicinePicker(props) {
  const { batches = false } = props;
  const label = batches ? "Medicine and batch" : "Medicine name";
  const picker = useMedicinePicker(props);
  const { input, text, expanded, active, setExpanded, showAll, handleChange } = picker;

  return (
    <div className="picker" onBlur={e => {
      if (!e.currentTarget.contains(e.relatedTarget)) setExpanded(false);
    }}>
      <label>
        {label}
        <input ref={input} name={batches ? undefined : "name"} role="combobox" required
          autoComplete="off" aria-autocomplete="list" aria-controls="medicine-options"
          aria-expanded={expanded} maxLength={batches ? 110 : 80}
          aria-activedescendant={expanded && active >= 0 ? "choice-" + active : undefined}
          placeholder={batches ? "Find a medicine or batch" : "Choose a medicine or type a new name"}
          value={text} onFocus={e => { showAll(); e.target.select(); }}
          onClick={() => { if (!expanded) showAll(); }}
          onKeyDown={e => handlePickerKey(e, picker, batches)}
          onChange={handleChange} />
      </label>
      <button className="pick-toggle" type="button" aria-label="Browse medicines"
        onMouseDown={e => e.preventDefault()}
        onClick={() => {
          if (expanded) setExpanded(false);
          else { input.current.focus(); showAll(); }
        }}>
        <Icon name="down" size={16} />
      </button>
      {expanded && <MedicineOptions {...picker} label={label} batches={batches} />}
    </div>
  );
}
