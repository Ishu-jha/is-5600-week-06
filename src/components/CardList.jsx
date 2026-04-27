import React, { useState } from 'react';
import Card from './Card';
import Button from './Button';
import Search from './Search';

const CardList = ({ data }) => {
  const limit = 10;

  const [offset, setOffset] = useState(0);
  const [products, setProducts] = useState(data.slice(0, limit));
  const [filteredProducts, setFilteredProducts] = useState(data);

  const updateProducts = (newOffset, productList = filteredProducts) => {
    setOffset(newOffset);
    setProducts(productList.slice(newOffset, newOffset + limit));
  };

  const handlePage = (direction) => {
    let newOffset = offset;

    if (direction === 'next') {
      newOffset = offset + limit;
    }

    if (direction === 'previous') {
      newOffset = offset - limit;
    }

    updateProducts(newOffset);
  };

  const filterTags = (searchTerm) => {
    if (!searchTerm) {
      setFilteredProducts(data);
      updateProducts(0, data);
      return;
    }

    const filtered = data.filter((product) => {
      return product.tags.some((tag) =>
        tag.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    });

    setFilteredProducts(filtered);
    updateProducts(0, filtered);
  };

  const showPrevious = offset > 0;
  const showNext = offset + limit < filteredProducts.length;

  return (
    <div>
      <Search handleSearch={filterTags} />

      <div className="cf pa2">
        {products.map((product) => (
          <Card key={product.id} {...product} />
        ))}
      </div>

      <div className="tc pa3">
        {showPrevious && (
          <Button text="Previous" handleClick={() => handlePage('previous')} />
        )}

        {showNext && (
          <Button text="Next" handleClick={() => handlePage('next')} />
        )}
      </div>
    </div>
  );
};

export default CardList;