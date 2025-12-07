import React from 'react';
import ProductCard from '../ProductCard/ProductCard';

function CategoryProducts({ product, catId }) {
    if (!product?.products || product.products.length === 0) {
        return null;
    }
        const capitalizeCategory = (str) => {
        return str
            .split(' ')
            .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
            .join(' ');
    };
    
    return (
        <section 
            id={`${product?.category.toLowerCase().replace(/\s+/g, '-')}`} 
            className='py-10'
        >
         <h2 className='text-3xl text-center font-bold pb-5 bg-gradient-to-r from-pink-400 via-pink-500 to-pink-400 bg-clip-text text-transparent'>
                {capitalizeCategory(product?.category)}
            </h2>
            <div className="flex flex-wrap justify-center gap-y-10 px-5">
                {product?.products?.map((item, index) => (
                    <ProductCard
                        key={item?._id || `${catId}-${index}`} 
                        product={item} 
                    />
                ))}
            </div>
        </section>
    );
}

export default CategoryProducts;