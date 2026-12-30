import React from "react";
import { categories } from "../data.js";
import Icon from "../ui/Icon.jsx";

export default function CategorySelect({ category, setCategory }) {
  return (
    <label>
      Category
      <span className="select">
        <select required name="category" value={category} onChange={e => setCategory(e.target.value)}>
          <option value="">Choose category</option>
          {categories.map(c => <option key={c}>{c}</option>)}
        </select>
        <Icon name="down" size={15} />
      </span>
    </label>
  );
}
