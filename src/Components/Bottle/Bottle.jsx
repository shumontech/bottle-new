import React from 'react';
import './Bottle.css'


const Bottle = ({bottle,handleAddToCart}) => {
  

    return (
        <div className='cards '>
            <h1 className='image-card'><img src={bottle.pic_url} alt="" /></h1>
            <h4>{bottle.brand}</h4>
            <h4>{bottle.name}</h4>
            <h4>$ {bottle.price }</h4>
            <h4>Available: {bottle.stock }</h4>

            <button onClick={()=>handleAddToCart(bottle)} className='btn'>Buy Now</button>
        </div>
    );
};

export default Bottle;