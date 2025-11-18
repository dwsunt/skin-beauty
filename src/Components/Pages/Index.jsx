import { useState } from 'react';
import { toast, ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import { Link, useNavigate } from "react-router-dom";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Navigation } from "swiper/modules"

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/effect-fade';

//data
import Products from './../../Product.json';

import subBanner1 from './../../assets/10.png'
import subBanner2 from './../../assets/99.png';

import brand1 from './../../assets/logo1.png'
import brand2 from './../../assets/logo2.png'
import brand3 from './../../assets/logo3.png'
import brand4 from './../../assets/logo4.jpg'

import femalebanner from './../../assets/model6.jpeg'

import discover1 from './../../assets/3.png'
import discover2 from './../../assets/bg4.png'

import socialImage1 from './../../assets/00.png'
import socialImage2 from './../../assets/6.png'
import socialImage3 from './../../assets/9.png'
import socialImage4 from './../../assets/8.png'
import socialImage5 from './../../assets/7.png'
import socialImage6 from './../../assets/88.png'

function Index() {

    const [filterSortOption , setFilterSortOption] = useState('all');

    const navigate = useNavigate();

    const addToWishlist = (product) => {
        const existing = JSON.parse(localStorage.getItem('wishlist')) || [];
        if(!existing.some(p => p.id === product.id)) {
            const updated = [...existing, product];
            localStorage.setItem('wishlist', JSON.stringify(updated));
            window.dispatchEvent(new Event('wishlistUpdated'));
            toast.success(`${product.Productname} added to Your wishlist`);
        }
        else{
            toast.info(`${product.Productname} is already in your wishlist`);
        }
    }

    const addToCart = (product) => {
        const existing = JSON.parse(localStorage.getItem('cart')) || [];
        const alreadyInCart = existing.find(p => p.id === product.id);

        if(!alreadyInCart) {
            const updatedProduct = {...product, quantity: 1};
            const updatedCart = [...existing, updatedProduct];
            localStorage.setItem('cart', JSON.stringify(updatedCart));
            window.dispatchEvent(new Event('cartUpdated'));
            toast.success(`${product.Productname} added to Your Cart!`);
        }
        else{
            toast.info(`${product.Productname} is already in your Cart!`);
        }
    }
    return (
        <>
            {/* Hero */}
            <div className='hero'>
                <Swiper
                    slidesPerView={1}
                    spaceBetween={0}
                    modules={[Autoplay, EffectFade]}
                    effect='fade'
                    loop={true}
                    autoplay={{
                        delay: 3000
                    }}
                >
                    <SwiperSlide>
                        <div className='hero-wrap hero-wrap1'>
                            <div className='hero-content'>
                                <h5>- KECANTIKAN ALAMI -</h5>
                                <h1>Cantik Alami, Setiap Hari</h1>
                                <p className='my-3'>Perawatan kulit dengan bahan bersih dan non-toksik untuk hasil yang nyata dan kulit yang sehat bercahaya.</p>
                                <a href="#" className='btn hero-btn mt-3'>Shop Now</a>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className='hero-wrap hero-wrap2'>
                            <div className='hero-content'>
                                <h5>- NATURAL -</h5>
                                <h1>Dari Alam untuk Kulitmu</h1>
                                <p className='my-3'>Produk perawatan kulit yang bersih, aman, dan terinspirasi dari rutinitas kehidupan nyata — karena setiap kulit punya cerita.</p>
                                <a href="#" className='btn hero-btn mt-3'>Shop Now</a>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className='hero-wrap hero-wrap3'>
                            <div className='hero-content'>
                                <h5>- GET THE GLOW -</h5>
                                <h1>Glowing Tanpa Ribet</h1>
                                <p className='my-3'>Sentuhan lembut dari bahan alami yang menjaga keindahan kulitmu.</p>
                                <a href="#" className='btn hero-btn mt-3'>Shop Now</a>
                            </div>
                        </div>
                    </SwiperSlide>
                </Swiper>
            </div>
            <div>

            </div>

            {/* Products */}
            <div className='products-container py-5 my-5'>
                <div className='container position-relative'>
                    <div className='row'>
                        <div className='section-title mb-5 product-ttle text-center'>
                            <h2 className='fw-semibold fs-1'>Our Featured Products</h2>
                            <p className='text-muted'>Get the skin you want to feel</p>
                        </div>
                    </div>
                    <Swiper
                    slidesPerView={4}
                    spaceBetween={20}
                    modules={[Navigation]}
                    navigation={{ nextEl:".product-swiper-next", prevEl:".product-swiper-prev"}}
                    breakpoints={{
                        1399:{slidesPerView:4},
                        1199:{slidesPerView:3},
                        991:{slidesPerView:2},
                        767:{slidesPerView:1.5},
                        0:{slidesPerView:1},
                    }}
                    className='mt-4 swiper position-relative'
                >
                    {Products.filter(product => product.id >= 1 && product.id <= 33).map(product => (
                        <SwiperSlide key={product.id}>
                            <div className='product-item text-center position-relative'>
                                <div className='product-image w-100 position-relative overflow-hidden'>
                                    <img src={product.image} className='img-fluid' alt=""  />
                                    
                                    <div className='product-icons gap-3'>
                                        <div className='product-icon' title='Add to Wishlist' onClick={() => addToWishlist(product)}>
                                            <i className='bi bi-heart fs-5'></i>
                                        </div>
                                        <div className='product-icon' title='Add to Cart' onClick={() => addToCart(product)}>
                                            <i className='bi bi-cart3 fs-5'></i>
                                        </div>
                                    </div>
                                    <span className={`tag badge text-white ${product.tag === 'New' ? 'bg-danger' : 'bg-success'}`}>
                                        {product.tag}
                                    </span>
                                </div>
                                    <Link to={`/product/${product.id}`} className='text-decoration-none text-black'>
                                        <div className='product-content pt-3'>
                                            <span className='price text-decoration-none'>{product.price}</span>
                                            <h3 className='title pt-1'>{product.Productname}</h3>
                                        </div>
                                    </Link>
                            </div>
                        </SwiperSlide>
                    ))}
        
                    </Swiper>
                </div>
            </div>

            {/*Banner*/}
            <div className='banner py-5'>
                <div className='container'>
                    <div className='row'>
                        <div className='col-lg-6 banner-car overflow-hidden position-relative'>
                            <img src={subBanner1} className='img-fluid rounded banner-img' />
                            <div className='banner-content position-absolute'>
                                <h3>NEW COLLECTION</h3>
                                <h1>Intersive Glow C+ <br /> Serum
                                <br /></h1>
                                <button className='btn banner-btn mt-2'>EXPLORE MORE</button>
                            </div>
                        </div>

                        <div className='col-lg-6 banner-car overflow-hidden position-relative banner-mt'>
                            <img src={subBanner2} className='img-fluid rounded banner-img' />
                            <div className='banner-content banner-content2 position-absolute'>
                                <h1>25% off Everything</h1>
                                <p>Makeup with extende range in <br />colors for every human</p>
                                <button className='btn banner-btn mt-2'>SHOP NOW</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Service */}
            <div className='container py-5 my-5'>
                <div className='row text-center'>
                    <div className="row text-center my-5">
                        <div className="col-lg-3 col-sm-6 mb-4">
                            <i className="ri-truck-line fs-1 mb-2"></i>
                            <h4 className="mt-2 mb-1">Free Shipping</h4>
                            <p className="text-muted fs-6 fw-semibold">Free shipping for orders over Rp130.000</p>
                        </div>

                        <div className="col-lg-3 col-sm-6 mb-4">
                            <i className="ri-refresh-line fs-1 mb-2"></i>
                            <h4 className="mt-2 mb-1">Returns</h4>
                            <p className="text-muted fs-6 fw-semibold">Free returns for 30 days</p>
                        </div>

                        <div className="col-lg-3 col-sm-6 mb-4">
                            <i className="ri-secure-payment-line fs-1 mb-2"></i>
                            <h4 className="mt-2 mb-1">Secure Payment</h4>
                            <p className="text-muted fs-6 fw-semibold">100% secure payment system</p>
                        </div>

                        <div className="col-lg-3 col-sm-6 mb-4">
                            <i className="ri-customer-service-2-line fs-1 mb-2"></i>
                            <h4 className="mt-2 mb-1">24/7 Support</h4>
                            <p className="text-muted fs-6 fw-semibold">We’re here anytime you need help</p>
                        </div>
                    </div>
                </div>
                {/*Seen in */}
                <div className="brands-container text-center my-5">
                <h2 className="fw-semibold fs-2 mb-4">Brand</h2>
                <div className="brands d-flex justify-content-center align-items-start flex-wrap gap-4">
                    
                    <div className="brand-item text-center">
                    <img src={brand1} alt="COSRX" className="brand-logo" />
                    <p className="text-muted mt-2 fst-italic">
                        “Kulit sehat dimulai dari perawatan yang lembut — itulah rahasia kami.”
                    </p>
                    </div>

                    <div className="brand-item text-center">
                    <img src={brand2} alt="Skin1004" className="brand-logo" />
                    <p className="text-muted mt-2 fst-italic">
                        “Kembalikan kecantikan alami kulitmu dengan bahan terbaik dari alam.”
                    </p>
                    </div>

                    <div className="brand-item text-center">
                    <img src={brand3} alt="Anua" className="brand-logo" />
                    <p className="text-muted mt-2 fst-italic">
                        “Kesederhanaan yang menenangkan, untuk kulit yang lebih bahagia.”
                    </p>
                    </div>

                     <div className="brand-item text-center">
                    <img src={brand4} alt="Anua" className="brand-logo" />
                    <p className="text-muted mt-2 fst-italic">
                        “Kecantikan dimulai dari kulit yang terawat. 1025 Skincare hadir dengan formula lembut yang menutrisi tanpa kompromi.”
                    </p>
                    </div>
                </div>
            </div>
        </div>
        
        {/*Favorite Beauty */}
        <div className='favorite-beauty py-5 my-5'>
            <div className='container'>
                <div className='row'>
                    <div className='section-title mb-5 favorite-beauty-title text-center'>
                        <h2 className='fw-semibold fs-1'>Customer favorite beauty essentials</h2>
                        <p>Made using clean, non toxic ingrediants, our products are designed for everyone</p>
                    </div>
                </div>

                            <div className='row'>
                                <div className='col-lg-5'>
                                    <div className='favorite-beauty-banner mb-lg-0 mb-5 position-relative'>
                                        <img src={femalebanner} className='img-fluid' w-100 alt="" style={{height: '90hv', objectFit: 'cover'}} />
                                    <div className="favorite-beauty-banner-title">
                                        <h3 className="fs-2">Empower Yourself</h3>
                                        <p className="fs-6">Get the skin you want to feel</p>
                                        <button className="btn btn-default">Explore More</button>
                                    </div>
                                    </div>
                                </div>
                                <div className="col-lg-7">
                                    <div className="row">
                                        {Products
                                        .filter(product => product.id >= 2 && product.id <= 7)
                                        .map(product => (
                                        <div className='col-md-4 mb-0'>
                                    <div key={product.id}>
                                        <div className='product-item mb-5 text-center position-relative'>
                                            <div className='product-image w-100 position-relative overflow-hidden'>
                                                <img src={product.image} className='img-fluid' alt=""  />
                                                
                                                <div className='product-icons gap-3'>
                                                    <div className='product-icon' title='Add to Wishlist' onClick={() => addToWishlist(product)}>
                                                        <i className='bi bi-heart fs-5'></i>
                                                    </div>
                                                    <div className='product-icon' title='Add to Cart' onClick={() => addToCart(product)}>
                                                        <i className='bi bi-cart3 fs-5'></i>
                                                    </div>
                                                </div>
                                                <span className={`tag badge text-white ${product.tag === 'New' ? 'bg-danger' : 'bg-success'}`}>
                                                    {product.tag}
                                                </span>
                                            </div>
                                                <Link to={`/product/${product.id}`} className='text-decoration-none text-black'>
                                                    <div className='product-content pt-3'>
                                                        <span className='price'>{product.price}</span>
                                                        <h3 className='title pt-1'>{product.Productname}</h3>
                                                    </div>
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/*Discover */}
            <div className='discover container py-5'>
                <div className="section-title mb-5 favorite-beauty-title text-center">
                    <h2 className="fw-semibold fs-1">More to discover</h2>
                    <p className="text-center">Our bundles were designed to conveniently package <br />Your
                    tanning essentials while saving you money</p>
                </div>
                <div className="row g-5">
                    <div className="col-md-6 discover-card text-center">
                        <div className="discover-img section-image rounded">
                            <img src={discover1} alt="Summer Collection" className='img-fluid rounded' />
                        </div>
                        <div className="discover-info mt">
                            <div>Summer Collection</div>
                            <button className="btn mt-2">Shop Now <i className="bi bi-arrow-right ms-2"></i></button>
                        </div>
                    </div>
                    <div className="col-md-6 discover-card text-center">
                        <div className="discover-img section-image rounded">
                            <img src={discover2} alt="From Our Blog" className='img-fluid rounded' />
                        </div>
                        <div className="discover-info mt-3">
                            <div>Winter Collection</div>
                            <button className="btn mt-2">Read More <i className="bi bi-arrow-right ms-2"></i></button>
                        </div>
                    </div>
                </div>
            </div>
            
            {/* Social Image */}
            <div className="social-image-container py-5 px-5 mx-auto">
                <div className="row g-4">
                    <div className="col-lg-2 col-md-4">
                        <div className="social-wrapper position-relative overflow-hidden">
                            <img src={socialImage1} alt="" className='img-fluid' />
                            <i className="bi bi-instagram"></i>
                        </div>
                    </div>
                    <div className="col-lg-2 col-md-4">
                        <div className="social-wrapper position-relative overflow-hidden">
                            <img src={socialImage2} alt="" className='img-fluid' />
                            <i className="bi bi-instagram"></i>
                        </div>
                    </div>
                    <div className="col-lg-2 col-md-4">
                        <div className="social-wrapper position-relative overflow-hidden">
                            <img src={socialImage3} alt="" className='img-fluid' />
                            <i className="bi bi-instagram"></i>
                        </div>
                    </div>
                    <div className="col-lg-2 col-md-4">
                        <div className="social-wrapper position-relative overflow-hidden">
                            <img src={socialImage4} alt="" className='img-fluid' />
                            <i className="bi bi-instagram"></i>
                        </div>
                    </div>
                    <div className="col-lg-2 col-md-4">
                        <div className="social-wrapper position-relative overflow-hidden">
                            <img src={socialImage5} alt="" className='img-fluid' />
                            <i className="bi bi-instagram"></i>
                        </div>
                    </div>
                    <div className="col-lg-2 col-md-4">
                        <div className="social-wrapper position-relative overflow-hidden">
                            <img src={socialImage6} alt="" className='img-fluid' />
                            <i className="bi bi-instagram"></i>
                        </div>
                    </div>
                </div>
            </div>


            <ToastContainer
            position='top-right'
            autoClose={2000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            />
        </>

    )
}

export default Index
