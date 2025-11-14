import React from 'react';
import Header from './components/Header';
import Navigation from './components/Navigation';
import Search from './components/Search';
import MainLayout from './components/Layout/MainLayout';
import NewsList from './components/NewsList/NewsList';
import Weather from './components/Weather';
import Map from './components/Map';
import TVProgram from './components/TVProgram';
import Visited from './components/Visited';
import Advertisement from './components/Advertisement';


const App: React.FC = () => {
    const sampleNews = [
        { icon: 'icon1.png', text: 'Новость 1', href: '#' },
        { icon: 'icon2.png', text: 'Новость 2', href: '#' },
    ];

    return (
        <div className="app">
            <Header />
            <Navigation />
            <Search />
            <MainLayout
                mainContent={
                    <>
                        <NewsList title="Главные новости" news={sampleNews} />
                        <NewsList title="Политика" news={sampleNews} />
                    </>
                }
                sidebarContent={
                    <>
                        <Weather />
                        <Map />
                        <TVProgram />
                        <Visited />
                        <Advertisement />
                    </>
                }
            />
        </div>
    );
};

export default App;
