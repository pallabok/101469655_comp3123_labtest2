import { useState } from "react";

function SearchBar({ onSearch }) {
    const [input, setInput] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (input.trim() !== "") {
            onSearch(input.trim());
            setInput("");
        }
    };

    return (
        <form className="search" onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Enter a city..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
            />
            <button type="submit">Search</button>
        </form>
    );
}

export default SearchBar;