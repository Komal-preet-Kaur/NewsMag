import NewsItem from "./NewsItem";
import { useState, useEffect } from "react";

const NewsBoard = ({ category }) => {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    let url = `https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=${import.meta.env.VITE_API_KEY}`;

    fetch(url)
      .then((response) => response.json())
      .then((data) => {
        setArticles(data.articles || []);
      })
      .catch((error) => console.log("Error fetching news:", error));
      
  }, [category]);

  return (
    <div className="container py-4">
      
      <h2 className="text-center mb-4">
        Latest <span className="badge bg-danger">{category}</span> News
      </h2>

      <div className="container">
  {articles.length > 0 ? (
    <div className="row justify-content-center">
      {articles.map((news, index) => (
        <div className="col-md-4 mb-3" key={index}>
          <NewsItem
            title={news.title}
            description={news.description}
            src={news.urlToImage}
            url={news.url}
          />
        </div>
      ))}
    </div>
  ) : (
    <p className="text-center text-light">Loading news...</p>
  )}
</div>

    </div>
  );
};

export default NewsBoard;