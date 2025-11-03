import { use, useState } from 'react';
import Bottle from '../Bottle/Bottle';
import './Bottles.css'

const Bottles = ({bottlePromise}) => {

  const[cart,setCart]=useState([]);
  const bottles= use(bottlePromise)

  const handleAddToCart=(bottle)=>{
    // console.log('bottle will be add to cart',bottle);
    const newCart = [...cart,bottle];
    setCart(newCart);

  }
  return (
    <div >
       <h3>Bottles: {bottles?.length}</h3>
       <p>Added to Cart{cart.length}</p>
      <div className='bottle-container'>
        {bottles?.length && bottles.map(bottle =><Bottle 
        handleAddToCart={handleAddToCart}
        bottle={bottle}></Bottle>)}
      </div>
     
    </div>
  );
};

export default Bottles; 