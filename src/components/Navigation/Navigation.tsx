import React from 'react';

const Navigation: React.FC = () => {
    return (
        <nav className="navigation">
            <a href="#news">Новости</a>
            <a href="#weather">Погода</a>
            <a href="#maps">Карты</a>
            <a href="#tv">Телепрограмма</a>
            <a href="#visited">Посещаемое</a>
        </nav>
    );
};

export default Navigation;
