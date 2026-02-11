import {cart} from '../../data/cart.js';
import {getproduct} from '../../data/products.js';
import {getdeliveryoption} from '../../data/deliveryoptions.js';
import {formatCurrency} from '../utils/money.js';


export function renderpaymentSummary(){
    let ProductPriceCents=0;
    let shippingPriceCents=0;
 
    cart.forEach((cartitem) => {
        const product=getproduct(cartitem.productId);     
        ProductPriceCents+=product.priceCents * cartitem.quantity;

     const deliveryOption= getdeliveryoption(cartitem.deliveryoptionid);
    shippingPriceCents += deliveryOption.priceCents
});
   const totalbeforetax =ProductPriceCents+shippingPriceCents;
   const taxcents=totalbeforetax*0.1;

   const totalCents=totalbeforetax+taxcents;

   const paymentSummaryHTML =`
    <div class="payment-summary-title">
            Order Summary
        </div>

        <div class="payment-summary-row">
            <div>Items (3):</div>
            <div class="payment-summary-money">$${formatCurrency(ProductPriceCents)}</div>
        </div>

        <div class="payment-summary-row">
            <div>Shipping &amp; handling:</div>
            <div class="payment-summary-money">$${formatCurrency(shippingPriceCents)}</div>
        </div>

        <div class="payment-summary-row subtotal-row">
            <div>Total before tax:</div>
            <div class="payment-summary-money">$${formatCurrency(totalbeforetax)}</div>
        </div>

        <div class="payment-summary-row">
            <div>Estimated tax (10%):</div>
            <div class="payment-summary-money">$${formatCurrency(taxcents)}</div>
        </div>

        <div class="payment-summary-row total-row">
            <div>Order total:</div>
            <div class="payment-summary-money">$${formatCurrency(totalCents)}</div>
        </div>

        <button class="place-order-button button-primary">
            Place your order
        </button>
    </div>
   `;

    document.querySelector('.js-payment-summary')
    .innerHTML=paymentSummaryHTML;
}



