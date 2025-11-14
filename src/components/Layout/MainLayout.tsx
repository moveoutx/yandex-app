import React from 'react';

interface MainLayoutProps {
    mainContent: React.ReactNode;
    sidebarContent: React.ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({ mainContent, sidebarContent }) => {
    return (
        <div className="main-layout">
            <div className="main-content">
                {mainContent}
            </div>
            <div className="sidebar">
                {sidebarContent}
            </div>
        </div>
    );
};

export default MainLayout;
