import React from "react";

export const FilterBar = ({ label, options, selected, onSelect }) => (
    <div className="filter-bar" role="group" aria-label={label}>
        {["All", ...options].map((option) => (
            <button key={option} type="button" className="filter-button"
                    aria-pressed={selected === option}
                    onClick={() => onSelect(option)}>
                {option}
            </button>
        ))}
    </div>
);
