"use client"; // Needed because this is a client component

import { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");

  const handleChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    onSearch(value); // Pass input to parent
  };

  return (
    <input
      type="text"
      value={query}
      onChange={handleChange}
      placeholder="Search recipes..."
      className="w-full p-2 border rounded"
    />
  );
}
