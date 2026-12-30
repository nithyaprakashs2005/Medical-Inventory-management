import React from "react";

export default function Pages({ page, setPage, total }) {
  const pages = Math.max(1, Math.ceil(total / 10));
  return (
    <div className="between pagination">
      <span>
        {total} {total === 1 ? "record" : "records"}
      </span>
      <div className="row">
        <button disabled={page === 1} onClick={() => setPage(page - 1)}>
          Previous
        </button>
        {page} / {pages}
        <button disabled={page >= pages} onClick={() => setPage(page + 1)}>
          Next
        </button>
      </div>
    </div>
  );
}
