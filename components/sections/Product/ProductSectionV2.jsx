import React from 'react';
import { getProducts } from '@/utils/api';
import ProductCard from '@/components/Cards/ProductCard';

const ProductSectionV2 = ({data}) => {
    const products = data?.products?.data;

    return (
        <div className='w-full block lg:flex pt-8 px-4 space-x-8 space-y-6 rounded-b-2xl'>
            {products.map((product, index) => {
                return(
                    <ProductCard key={product.id || index} data={product}/>
                )
            })}
        </div>
    );
}

export default ProductSectionV2;
