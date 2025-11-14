import React from 'react';

const Weather: React.FC = () => {
    return (
        <div className="weather">
            <h3>Погода</h3>
            <div>+17°</div>
            <div>Утром +17, днем +20</div>
        </div>
    );
};

export default Weather;
