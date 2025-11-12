import React from "react";
import parse from 'html-react-parser';
import "./style.scss"

const App = ({ data }) => {
  const { title, description, image, cta } = data || {};

  const heroStyle = {
    backgroundImage: `url(${image?.url})`,
  };

  return (
    <div style={heroStyle} className="hero">
        <div className="hero-content">
            <h1 className="hero-title">{title}</h1>
            <p className="hero-description">{parse(description)}</p>
            {cta.length > 0 && (
                <div className="hero-cta-container">
                    {cta.map((item, i) => (
                        <a className="hero-cta" key={i} href={item.url}>{item.title}</a>
                    ))}
                </div>
            )}
        </div>
    </div>
  );
}

export default App;