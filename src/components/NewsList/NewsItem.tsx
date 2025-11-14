import React from 'react';

interface NewsItemProps {
    icon: string;
    text: string;
    href: string;
}


const NewsItem: React.FC<NewsItemProps> = ({ icon, text, href }) => {
    return (
        <div className="news-item">
            <img src={icon} alt="" />
            <a href={href}>{text}</a>
        </div>
    );
};

export default NewsItem;
