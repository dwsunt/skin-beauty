import React, { useEffect, useState } from 'react';
import { Link } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

function Cart() {
  const [cartItems, setCartItems] = useState([]);

  // Load keranjang dari localStorage dan dengarkan event update
  useEffect(() => {
    const loadCart = () => {
      const savedCart = JSON.parse(localStorage.getItem('cart')) || [];
      setCartItems(savedCart);
    };

    loadCart(); // load pertama kali

    // Dengarkan event ketika keranjang diperbarui
    window.addEventListener('cartUpdated', loadCart);

    // Bersihkan listener ketika komponen unmount
    return () => window.removeEventListener('cartUpdated', loadCart);
  }, []);

  // Update jumlah produk
  const updateQuantity = (id, type) => {
    const updated = cartItems.map(item => {
      if (item.id === id) {
        if (type === 'increase') {
          return { ...item, quantity: item.quantity + 1 };
        } else if (type === 'decrease' && item.quantity > 1) {
          return { ...item, quantity: item.quantity - 1 };
        }
      }
      return item;
    });

    setCartItems(updated);
    localStorage.setItem('cart', JSON.stringify(updated));
  };

  // Hapus produk dari keranjang
  const removeItems = (id) => {
    const updated = cartItems.filter(item => item.id !== id);
    setCartItems(updated);
    localStorage.setItem('cart', JSON.stringify(updated));
    window.dispatchEvent(new Event('cartUpdated'));
    toast.error('Produk dihapus dari keranjang!');
  };

  // Hitung total harga semua produk
  const totalPrice = cartItems.reduce((acc, item) => {
    const rawPrice = item.price || "Rp0";
    const price = parseFloat(
      rawPrice.replace(/[^\d,-]/g, '').replace(',', '.')
    ) || 0;
    const qty = item.quantity || 1;
    return acc + (price * qty);
  }, 0);

  return (
    <>
      {/* Breadcrumb */}
      <ol className='section-banner py-3 position-relative'>
        <li className='position-relative'>
          <Link to='/'>Beranda</Link>
        </li>
        <li className='position-relative active'>
          <a href="#" className='ps-5'>Keranjang</a>
        </li>
      </ol>

      {/* Konten utama */}
      <div className='container my-5'>
        <h2 className='text-center mb-4 fw-bold'>💗 Keranjang Belanja Anda</h2>

        {cartItems.length === 0 ? (
          <div className='text-center'>
            <p className='lead'>Keranjang Anda kosong</p>
            <Link to='/shop' className='btn mt-3'>Kembali ke Toko</Link>
          </div>
        ) : (
          <div className='row g-4'>
            {/* Daftar produk */}
            <div className='col-lg-8'>
              {cartItems.map(item => (
                <div
                  key={item.id}
                  className='card shadow-sm border-0 rounded-4 mb-3 p-3'
                >
                  <div className='row align-items-center'>
                    <div className='col-3'>
                      <img
                        src={item.image}
                        className='img-fluid rounded-3'
                        alt={item.Productname}
                      />
                    </div>

                    <div className='col-9 d-flex flex-column justify-content-between align-items-start'>
                      <div className='text-start w-100'>
                        <h5 className='mb-2'>{item.Productname}</h5>
                        <p className='text-muted mb-1'>Harga: {item.price}</p>
                        <p className='text-muted mb-0'>
                          Total: Rp
                          {(
                            ((item?.price && typeof item.price === 'string'
                              ? Number(
                                  item.price
                                    .replace(/[^\d,-]/g, '')
                                    .replace(',', '.')
                                )
                              : 0) * (item?.quantity || 1))
                          ).toLocaleString('id-ID')}
                        </p>
                      </div>

                      <div className='d-flex align-items-center gap-3 mt-3'>
                        <button
                          className='btn btn-sm btn-outline-secondary'
                          onClick={() => updateQuantity(item.id, 'decrease')}
                        >
                          -
                        </button>

                        <span>{item.quantity}</span>

                        <button
                          className='btn btn-sm btn-outline-secondary'
                          onClick={() => updateQuantity(item.id, 'increase')}
                        >
                          +
                        </button>

                        <button
                          className='btn btn-sm btn-outline-danger'
                          onClick={() => removeItems(item.id)}
                        >
                          Hapus
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Ringkasan total */}
            <div className='col-lg-4'>
              <div className='card shadow-sm border-0 rounded-4 p-4'>
                <h5 className='mb-3'>Ringkasan Keranjang</h5>

                <div className='d-flex justify-content-between mb-2'>
                  <span>Total Produk</span>
                  <span>{cartItems.length}</span>
                </div>

                <div className='d-flex justify-content-between mb-2'>
                  <span>Total Harga</span>
                  <span className='fw-bold'>
                    Rp{totalPrice.toLocaleString('id-ID')}
                  </span>
                </div>

                <Link to='/checkout' className='btn w-100 mt-3'>
                  Lanjut ke Pembayaran
                </Link>
              </div>
            </div>
          </div>
        )}

        <ToastContainer
          position='top-right'
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
        />
      </div>
    </>
  );
}

export default Cart;