import { cart, removecart, updatedelivery } from '../../data/cart.js';
import { products, getproduct } from '../../data/products.js';
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';
import { deliveryoptions, getdeliveryoption } from '../../data/deliveryoptions.js';
import { renderpaymentSummary } from './paymentSummary.js';


const today = dayjs();
const deliveryDate = today.add(7, 'days');
console.log(deliveryDate.format('dddd,MMMM D'));



export function renderOrderSummary() {
    let cartsummaryHTML = '';

    cart.forEach((cartitem) => {

        const productId = cartitem.productId;

        const matchingProduct = getproduct(productId);

        const deliveryoptionid = cartitem.deliveryoptionid;

        const deliveryoption = getdeliveryoption(deliveryoptionid);

        const today = dayjs();
        const deliveryDate = today.add(
            deliveryoption.deliveryDays,
            'days'
        );
        const dateString = deliveryDate.format(
            'dddd,MMMM D'
        );


        cartsummaryHTML +=
            `
        <div class="cart-item-container 
        js-cart-${matchingProduct.id}">
                <div class="delivery-date">
                Delivery date: ${dateString}
                </div>

                <div class="cart-item-details-grid">
                <img class="product-image"
                    src="${matchingProduct.image}">

                <div class="cart-item-details">
                    <div class="product-name">
                    ${matchingProduct.name}
                    </div>
                    <div class="product-price">
                    $${(matchingProduct.priceCents / 100).toFixed(2)}
                    </div>
                    <div class="product-quantity">
                    <span>
                        Quantity: <span class="quantity-label">${cartitem.quantity}</span>
                    </span>
                    <span class="update-quantity-link link-primary">
                        Update
                    </span>
                    <span class="delete-quantity-link link-primary js-delete-link"
                    data-product-id="${matchingProduct.id}">
                        Delete
                    </span>
                    </div>
                </div>

                <div class="delivery-options">
                    
                ${deliveryoptionHTML(matchingProduct,
                cartitem)}
                    </div>
                    </div>
                </div>                </div>
            </div>
        `;
    });

    function deliveryoptionHTML(matchingProduct, cartitem) {
        let html = '';

        deliveryoptions.forEach((deliveryoption) => {
            const today = dayjs();
            const deliveryDate = today.add(
                deliveryoption.deliveryDays,
                'days'
            );
            const dateString = deliveryDate.format(
                'dddd,MMMM D'
            );


            const priceSrting = deliveryoption.priceCents
                === 0
                ? 'Free'
                : `$ ${(deliveryoption.priceCents / 100).toFixed(2)}`;

            const ischecked = deliveryoption.id
                === cartitem.deliveryoptionid;
            html +=
                ` 
           <label class="js-delivery-option">
                <div class="delivery-options-title">
                    Choose a delivery option:
                </div>
                <div class="delivery-option">
                    <input type="radio" 
                    ${ischecked ? 'checked' : ''}
                        class="delivery-option-input"
                        name="delivery-option-${matchingProduct.id}"
                        data-product-id="${matchingProduct.id}"
                        data-delivery-option-id="${deliveryoption.id}"
                        >
                    <div>
                        <div class="delivery-option-date">
                            ${dateString}
                        </div>
                        <div class="delivery-option-price">
                            ${priceSrting} Shipping
                        </div>
                    </div>
                </div>
            </label>`
        });

        return html;
    }

    document.querySelector('.js-order-summary').innerHTML = cartsummaryHTML;

    document.querySelectorAll('.js-delete-link')
        .forEach((link) => {
            link.addEventListener('click', () => {
                const productId = link.dataset.productId;
                removecart(productId);
                const container = document.querySelector(
                    `.js-cart-${productId}`
                );
                container.remove();

                renderpaymentSummary();
            });
        });

    document.querySelectorAll('.delivery-option-input')
        .forEach((element) => {
            element.addEventListener('click', (e) => {
                const { productId, deliveryOptionId } = element.dataset;
                updatedelivery(productId, deliveryOptionId);
                renderOrderSummary();
                renderpaymentSummary();
            });

        });
}


