import React from 'react';
import NewsItem from './NewsItem';

interface NewsItem {
    icon: string;
    text: string;
    href: string;
}

interface NewsListProps {
    title: string;
    news: NewsItem[];
}


const NewsList: React.FC<NewsListProps> = ({ title, news }) => {
    return (
        <div className="news-list">
            <h2>{title}</h2>
            {news.map((item, index) => (
                <NewsItem key={index} {...item} />
            ))}
        </div>
    );
};

export default NewsList;
