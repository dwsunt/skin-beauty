import React, { useEffect, useState } from 'react'

//Data
import products from './../../Product.json';

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Navigation, } from "swiper/modules"
import 'swiper/css';
import "swiper/css/effect-fade";
import { Link, useParams } from 'react-router-dom';

function ProductDetails() {
    const { id } = useParams();
    const product = products.find((p) => p.id == id);

    const [mainImage, setMainImage] = useState('');
    const [images, setImages] = useState([]);
    const [quantity, setQuantity] = useState(1);

    useEffect(() => {
        if (product) {
            setMainImage(product.image);
            setImages([product.image, product.secondImage].filter(Boolean));
            setQuantity(1)

        }
    }, [product]);

    const colors = ['#000000', '#7B3F00', '#9BBEC8'];
    return (
        <>
            <ol className='section-banner py-3 position-relative'>
                <li className='position-relative'><Link to='/'>Home</Link></li>
                <li className='position-relative active'><a href="#" className='ps-5'>Beauty</a></li>
                <li className='position-relative active'><a href="#" className='ps-5'>{product.Productname}</a></li>
            </ol>

            <div className='container py-5'>
                <div className='row'>
                    <div className='col-xl-6'>
                        <div className='d-flex flex-column-reverse flex-md-row mb-4'>
                            <div className='d-flex flex-column me-3 thumbnail-images'>
                                {images.map((img, idx) => (
                                    <img
                                        key={idx}
                                        src={img}
                                        alt=''
                                        onClick={() => setImages(img)}
                                        className={`img-thumbnail ${mainImage === img ? 'border-dark' : ''}`}
                                        style={{ width: 60, height: 80, objectFit: 'cover', cursor: 'pointer' }}
                                    />
                                ))}
                            </div>
                            <img src={mainImage} className='img-fluid' alt="" />
                        </div>
                    </div>
                    <div className='col-xl-6'>
                        <h5 className='fw-bold'>{product.price}</h5>
                        <h2 className='mb-4 fw-semibold'>{product.Productname}</h2>

                        <p className='mb-1 fw-semibold'>Color: Black</p>
                        <div className='d-flex gap-2 mb-4'>
                            {colors.map((color, idx) => (
                                <div
                                    key={idx}
                                    style={{
                                        backgroundColor: color,
                                        width: 25,
                                        height: 25,
                                        borderRadius: '50%',
                                        border: '1px sold #ccc',
                                        cursor: 'pointer',
                                    }}>
                                </div>
                            ))}
                        </div>
                        <p className='fw-semibold mb-1'>Quantity</p>
                        <div className='d-flex align-items-center gap-3 mb-4 quantity' >
                            <div className='d-flex align-items-center Quantity-box' style={{ maxWidth: '200px' }}>
                                <button className='btn-count border-0'
                                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                                >
                                    -
                                </button>
                                <input
                                    type='text'
                                    className='form-control text-center mx-2'
                                    value={quantity}
                                    readOnly
                                />
                                <button className='btn-count border-0'
                                    onClick={() => setQuantity((q) => Math.max(1, q + 1))}
                                >
                                    +
                                </button>
                            </div>
                            <button className='btn-custome w-100'>Add to cart</button>
                        </div>
                        <button className='btn-custome2 w-100 border-0'>Buy it now</button>

                        <hr />
                       
                        <p><strong>Collections:</strong>Beauty, Bestseller, New arrival</p>
                       
                    </div>
                </div>
            </div>
            <div className='container my-5'>
                <ul className='nav nav-tabs border-0 justify-content-center mb-4' id='productTab' role='tablist'>
                    <li className='nav-item' role='presentation'>
                        <button
                            className='nav-link tab active border-0 fw-bold fs-4 text-capitalize'
                            id='description-tab'
                            data-bs-toggle='tab'
                            data-bs-target='#description'
                            type='button'
                        >
                            Description
                        </button>
                    </li>
                    <li className='nav-item' role='presentation'>
                        <button
                            className='nav-link tab border-0 text-muted fs-4 text-capitalize'
                            id='shipping-tab'
                            data-bs-toggle='tab'
                            data-bs-target='#shipping'
                            type='button'
                        >
                            Shipping and return
                        </button>
                    </li>
                </ul>
                <div className='tab-content' id='productTabContent'>
                    <div className='tab-pane fade show active' id='description' role='tabpanel'>
                        <p><strong>For Normal, Oily, Combination Skin Types</strong></p>
                        <p>Complexion-perfecting</p>
                        <h5 className='mt-4'>Benefits</h5>
                        <ul className='Benefits-list p-0'>
                            <li className='position-relative'>Buildable medium</li>
                            <li className='position-relative'>Weighless, airy feel-no caking</li>
                            <li className='position-relative'>Long wearing</li>
                            <li className='position-relative'>Evens skin tone</li>
                            <li className='position-relative'>Avaiable</li>
                        </ul>
                    </div>
                    <div className='tab-pane fade' id='shipping' role='tabpanel'>
                        <p>We provide fast and reliable shipping to ensure your order arrives safely at your doorstep. Every package is handled with care, 
                            and you will receive tracking information once your order is on its way. 
                            If you receive a damaged, incorrect, or unsatisfactory product, our simple and transparent return process is designed to help you resolve the issue quickly. 
                            Your satisfaction is our priority, and our support team is always ready to assist you throughout the shipping and return process.</p>
                    </div>

                </div>
            </div>
        </>
    )
}

export default ProductDetails
