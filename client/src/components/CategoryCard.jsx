import React from 'react';

export default function CategoryCard({ icon, title, count, tone }) {
  return <a className={`category-card ${tone}`} href="#featured"><span className="category-icon">{icon}</span><div><h3>{title}</h3><p>{count}</p></div><span className="category-arrow">→</span></a>;
}
