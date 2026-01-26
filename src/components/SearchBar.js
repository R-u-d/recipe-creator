"use client";

import { useState } from "react";

export default function SearchBar() {
  const [query, setQuery] = useState("");

  return (
    <div className="mt-6">
      <input
        type="text"
        placeholder="Search recipes..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full border rounded-md p-2"
      />
      <p className="mt-2 text-sm text-gray-500">
        Searching for: <strong>{query || "nothing yet"}</strong>
      </p>
    </div>
  );
}
