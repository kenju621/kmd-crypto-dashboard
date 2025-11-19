import React from "react";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({ value, onChange }) => {
  return (
    <input
      className="search-input"
      placeholder="Search by name or symbol…"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
};
