import React from 'react'
import "./ProductCard.css"
const ProductCard = ({ title, desc, id, imgs }) => {
    title = "Tayyaba"

    return (
        <div className='card' >
            <h1>{title}</h1>
            <img src={imgs[0]} alt="" width={300} />
            <p>{desc}</p>
        </div>
    )
}

export default ProductCard
