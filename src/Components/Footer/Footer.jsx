import React from 'react'

function Footer() {
  return (
    <>
      <footer className="footer mt-5 py-5">
        <div className="container">
            <div className='row gy-4'>
                <div className="col-lg-8">
                    <div className="row">
                        <div className="col-md-4">
                            <h3 className="mb-3">Company</h3>
                            <p className="mb-0">Find a location nearest</p>
                            <p className="mb-4">you. see <strong>Our Stores</strong></p>
                            <p className="mb-0"><strong>+391 4782 993</strong></p>
                            <p>skin@beauty</p>
                        </div>

                        <div className="col-md-4">
                            <h3 className="mb-3">Useful Links</h3>
                            <ul className="list-unstyled">
                                <li className="mb-2">
                                    <a href="#" className="text-decoration-none">- New Product</a>
                                </li>

                                <li className="mb-2">
                                    <a href="#" className="text-decoration-none">- Best Seller</a>
                                </li>

                                <li className="mb-2">
                                    <a href="#" className="text-decoration-none">- Bundle & save</a>
                                </li>

                                <li className="mb-2">
                                    <a href="#" className="text-decoration-none">- Online Gift Card</a>
                                </li>
                            </ul>
                        </div>

                        <div className="col-md-4">
                            <h3 className="mb-3">Information</h3>
                            <ul className="list-unstyled">
                                <li className="mb-2">
                                    <a href="#" className="text-decoration-none">- Start A Return</a>
                                </li>

                                <li className="mb-2">
                                    <a href="#" className="text-decoration-none">- Contact Us</a>
                                </li>

                                <li className="mb-2">
                                    <a href="#" className="text-decoration-none">- Shipping FAQ</a>
                                </li>

                                <li className="mb-2">
                                    <a href="#" className="text-decoration-none">- Privacy Policy</a>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4">
                    <h3 className="mb-4">Good Emails</h3>
                    <p className="mb-5">Enter your emai below to be the first to know about new collections
                        and prouct launches</p>
                    
                    <div className="subscribe-box d-flex">
                        <input type="email" className="form-control" placeholder='Enter your email address'/>
                    <button className="btn">Subscribe</button>
                    </div>
                </div>
            </div>

            <div className='footer-bottom mt-5'>
                <div className='row algn-items-start'>
                    <div className='col-lg-4'>
                        <div className="footer-icon-text d-flex gap-3 justify-content-center
                        justify-content-lg-end">
                            <p>@Glowing2025 | Powered by skinbeauty</p>
                            <div className='footer-icons d-flex gap-2'>
                                <i className='footer-icons d-flex gap-2'></i>
                                <i className='ri-instagram-line'></i>
                                <i className='ri-twitter-x-line'></i>
                                <i className='ri-youtube-fill'></i>
                            </div>
                        </div>
                    </div>
                    <div className='col-lf-4'>
                        <div className='footer-logo text-center'>
                            <a href="#" className='navbar-brand mx-auto order-0'>
                                <h2 className='m-0 fw-bold' style={{letterSpacing: '2px'}}>SKINBEAUTY</h2>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </footer>
    </>
  )
}

export default Footer
