import React, { useState } from 'react'

import about1 from './../../assets/model7.jpeg';
import about2 from './../../assets/about.jpeg';
import client1 from './../../assets/logo1.png';
import client2 from './../../assets/logo2.png';
import client3 from './../../assets/logo3.png';
import client4 from './../../assets/logo4.jpg';



const About = () => {
  const [quote, setQuote] = useState(
    '"Quality products at great prices, delivering the perfect mix of affordability and excellence. Each item ensures great value for money"'
  );

  return (
    <>
      {/* About Header */}
      <section className='about-glowing-section d-flex align-items-center'>
        <div className='container'> 
          <div className='row'>
            <div className='col-md text-md-start text-center'>
              <p className='text-uppercase text-muted small mb-2'> Introducing</p>
              <h1 className='fw-bold display-5'> About Glowing</h1>
            </div>
          </div>
        </div>
      </section>

      {/* Main About Content */}
      <section className='py-5'>
        <div className='container text-center mb-5'>
          <h2 className='fw-bold'>
            Kami berusaha untuk hidup dengan kasih sayang, <br /> kebaikan dan empati.
          </h2>
          <p className='text-muted mx-auto' style={{maxWidth: '600px'}}>
            Kami adalah platform e-commerce skincare yang menghadirkan produk berkualitas tinggi untuk merawat kulitmu setiap hari. Fokus kami adalah memberikan pengalaman belanja yang mudah, 
            cepat, dan aman, dengan pilihan skincare terbaik yang telah terkurasi.
            
          </p>
        </div>
        
        {/* Face Image and Description */}
        <div className="container mb-5">
          <div className="row align-items-center">
            <div className="col-md-6 mb-4 mb-md-0 about-img1">
              <img src={about1} alt="Face" className="img-fluid rounded" />
            </div>
            <div className="col-md-6">
              <h3 className="fw-bold">Berikan kulit Anda cahaya sehat di seluruh tubuh</h3>
              <p className="text-muted">
                Menjaga kulit tetap sehat dimulai dari rutinitas perawatan yang konsisten. 
                Kulit membutuhkan hidrasi, perlindungan dari sinar matahari, 
                serta nutrisi yang tepat untuk tetap tampil cerah dan segar. 
                Dengan memilih produk yang sesuai kebutuhan kulit, kamu bisa menjaga kulit tetap lembap, halus, dan terawat setiap hari.
              </p>
            </div>
          </div>
        </div>

        {/* Mission and Product Image */}
        <div className="container">
          <div className="row align-items-center flex-md-row-reverse">
            <div className="col-12 col-lg-6 mb-4 about-img1">
              <img src={about2} alt="Products" className="img-fluid rounded" />
            </div>
            <div className="col-12 col-lg-6">
              <h4 className="fw-bold">Misi Kami</h4>
              <p className="text-muted">
               Produk skincare yang kami hadirkan dipilih melalui proses kurasi yang ketat untuk memastikan kualitas, keamanan, dan efektivitasnya. 
               Setiap produk memiliki kandungan yang dirancang untuk memenuhi berbagai kebutuhan kulit, mulai dari hidrasi, brightening, 
               perbaikan tekstur, hingga perlindungan dari faktor lingkungan. Kami percaya bahwa perawatan kulit yang tepat dapat memberikan hasil nyata dan jangka panjang.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Client Logos Section */}
      <section className="container-fluid b-light">
        <div className="container text-center my-4">
          <p className="lead fw-semibold">{quote}</p>
          <div className="mx auto" style={{maxWidth: '800px'}}>
          </div>

          <div className="row justify-content-center align-items-center mt-5 gy-4">
            <div className="col-6 col-sm-4 col-md-2 d-flex justify-content-center brands-img"
            onClick={() => setQuote('"Kulit sehat dimulai dari perawatan yang lembut — itulah rahasia kami."')} style={{
              cursor: 'pointer' }}>
                <img src={client1} alt="Goodness" className="img-fluid" style={{maxWidth: '200px',
                  objectFit: 'contain' }} />
              </div>

             <div className="col-6 col-sm-4 col-md-2 d-flex justify-content-center brands-img"
            onClick={() => setQuote('"Kembalikan kecantikan alami kulitmu dengan bahan terbaik dari alam."')} style={{
              cursor: 'pointer' }}>
                <img src={client2} alt="Grand Golden Galery" className="img-fluid" style={{maxWidth: '150px',
                  objectFit: 'contain' }} />
              </div>

              <div className="col-6 col-sm-4 col-md-2 d-flex justify-content-center brands-img"
            onClick={() => setQuote('"Kesederhanaan yang menenangkan, untuk kulit yang lebih bahagia."')} style={{
              cursor: 'pointer' }}>
                <img src={client3} alt="Grand Golden Galery" className="img-fluid" style={{maxWidth: '170px',
                  objectFit: 'contain' }} />
              </div>

              <div className="col-6 col-sm-4 col-md-2 d-flex justify-content-center brands-img"
            onClick={() => setQuote('"Kecantikan dimulai dari kulit yang terawat. 1025 Skincare hadir dengan formula lembut yang menutrisi tanpa kompromi."')} style={{
              cursor: 'pointer' }}>
                <img src={client4} alt="Grand Golden Galery" className="img-fluid" style={{maxWidth: '150px',
                  objectFit: 'contain' }} />
              </div>
          </div>
        </div>
      </section>
    </>
    
  )
}

export default About
