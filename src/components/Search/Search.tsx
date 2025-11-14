import React from 'react';

const Search: React.FC = () => {
    return (
        <div className="search">
            <input type="text" placeholder="Поиск..." />
            <button>Найти</button>
        </div>
    );
};

export default Search;
