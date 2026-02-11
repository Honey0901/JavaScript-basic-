import {cart} from '../../data/cart.js';
import {getproduct} from '../../data/products.js';
export function renderpaymentSummary(){
    let ProductPriceCents=0
 
    cart.forEach((cartitem) => {
        const product=getproduct(cartitem.productId);     
        ProductPriceCents+=product.priceCents * cartitem.quantity;

        
});
    console.log(ProductPriceCents);
}