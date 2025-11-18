import React from 'react'

function Contacts() {
  return (
    <>
      
      <section className="contact-section mt-5">
        <div className="container">
            <h2 className="section-title">Keep In Touch Wth Us</h2>
            <p className="section-subtitle">
                Be the first to know new skincare launches, exclusive offers, and <br />
                expert beauty tips for radiant skin.
            </p>

            <div className="row contact-boxes">
                {/* Address */}
                <div className="contact-col">
                    <div className="contact-box bg-transparant border-0">
                        <i className="ri-map-pin-line icon">
                            <h5>Address</h5>
                            <p>Rendom IT Solutions, 2nd Floor, Siddharth Complex</p>
                            <p className="mb-4">Kisaran, Medan</p>
                        </i>
                    </div>
                </div>

                <div className="contact-col">
                    <div className="contact-box bg-transparant border-0">
                        <i className="ri-phone-line i">
                            <h5>Contact</h5>
                            <p><strong>Mobile: </strong>0822 6821 4473</p>
                            <p><strong>E-mail: </strong>skinbeauty@gmail.com</p>
                        </i>
                    </div>
                </div>

                {/* Hours */}
                <div className="contact-col">
                    <div className="contact-box bg-transparant border-0">
                        <i className="ri-time-line icon">
                            <h5>Hour of opration</h5>
                            <p><strong>Senin - Jum'at: </strong>08:30 - 20:00</p>
                            <p><strong>Sabtu - Minggu: </strong>09:30 - 21:30</p>
                        </i>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="message-section">
        <h2 className="form-title">Send A Message</h2>
        <form className="contact-form">
            <div className="row">
                <input type="text" placeholder='Name' className="input" />
                <input type="email" placeholder='Email' className="input" />
            </div>
            <div className="row">
                <textarea placeholder='Message' className="textarea"></textarea>
            </div>
            <button type='submit' className="btn px-5">Submit</button>
        </form>
      </section>
    </>
  )
}

export default Contacts
