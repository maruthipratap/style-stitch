import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import api from '../utils/api';
import useCartStore from '../context/CartContext';
import LoadingSpinner from '../components/LoadingSpinner';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCartStore();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState('');
  const [selectedSize, setSelectedSize] = useState('M');
  const [selectedColor, setSelectedColor] = useState(0);
  const [addingToCart, setAddingToCart] = useState(false);

  // Stitch design images
  const stitchImages = [
    'https://lh3.googleusercontent.com/aida/AP1WRLtRjtW8y9XvLcJ9Fly4f-n9zaRXqYFtX0-2nNevWj2dGABxfnR3_mteucsG_xDfQk3YnoEYhr5Woey068iqzO80jjVgjJ9GncAE_kX-I7F2kwkscmdTBGTvW_QGPzoh5PGpNHGgAhqFn0TO9gQ0c-h5U2L_xsSZWPsKM3bfgr49IJUblNeIkz_n8Tjzff_xzEFamsOLwK_wpHwyyFPw8ZNEGHopKiVMyGjtHXi2zq7ZWRdhLSWUVN_GfQ',
    'https://lh3.googleusercontent.com/aida/AP1WRLuZz7k1RkFZOFUedfSji_e_e8t78NKlQjG50jBNfoY2DE0stFfpWTr6MDZzQQywjd4py0Zsu2ygvMzk_JdHB46dEN2gTbGElC--d1qniNNf459-Cha3Kdg3-xG6BzzlCMCz52r7Z-OKqqn6tZl4AP-NgjzM7SvjRlORFJfhoqXGqfOCV-abOc_f6hBHaxVF6f9Zh3Bvla9yJ0-OecXAJNYfVkxX4jiMOQJyeCmd_s-d1i2YLwCcm3UD03w',
    'https://lh3.googleusercontent.com/aida/AP1WRLsvddeOIhN5HtydlpqkGaFgxA0lLg9KS40WbDjx1A_Gqz2baedGe11n9pFq7L9h3tDIZK_OhLSCfkSIilzsbTrUWgYfuLlz9oFzgqrw_1D33rdeFqIjZYsJM4R6DLccRm5z0CKpThU7D9zCBZJosgdjJcMZwQCJauNOeZrnc1Xrwwcw7TqDQQGQrKSnW6hVST2Gv-kIWPmN4cB3O2tpVM294Okx3fahigAuE84LQTqR3OHdX_On6cZ46SI',
    'https://lh3.googleusercontent.com/aida/AP1WRLtlO_wT1W6NCQfC8RTjg46FmE_spcULxKJxMAerBebgJxCaBrvny2T9HQRqIx2tjzUv7PRXO6g22mVnp3Ca97HzTJQ8QN_gMFVrTOZ5peho-7yimsJ00vbc30pPOJkszwqe-MEA1qlh0DFcrBTqdrzimqJprkDARVntZ58WdXZB0uhrh_uG1Dl2YIqVMiMv3szRyZjcFgka1paENOu58GAFJOyNd4fv-u0jQJzdD2e8KiUTt4Xj5S8IPw',
  ];

  const colorSwatches = [
    { hex: '#00423c', name: 'Emerald' },
    { hex: '#3b2a24', name: 'Sable' },
    { hex: '#d4ccc4', name: 'Oatmeal' },
  ];

  const communityTryOns = [
    {
      name: 'Elena V.',
      product: 'Sculpted Wool Blazer',
      price: '$590.00',
      image: 'https://lh3.googleusercontent.com/aida/AP1WRLtQuEHD6UmZkzFt332wOP70AVM2-RJXpHCVkJ6NZcfQPo5vXjNhYf_JPg9O-47ejd_EidZ074mTRgHGckUG8lHlIIXK0pE1t9GsDCCKsdBGiIE13SUNqSNEjnWa42dNHfD6rNBE_jYI6H2bCzHPMmRXhUQKc0GOGKz6WzUswf8DPIa-bL1gdYmLL69Y_fcEaRO0q4hr81Gx-cp8RhgmJ3_cIQCjqWLuAv7-oPdohoRAGa-NUqDLmZf1OmE',
      avatar: 'https://lh3.googleusercontent.com/aida/AP1WRLtMWbpw8Yw7P5yqGapsBtqcw3U2JLuZXw_mGhEq93CIhxYthAlFFI8qs5AXK9dKFL_KHrHdj-xngQLrZEaaoMEnK-EXaxG7wKMhYoCAmHA1tcXtBDVgRoY6IFrlGCkFO8z66fi_EgUaKFYVJXp09tt-aqHUWTZxi2-9jTCVdRTq8LSSVNft_3ZhejgeajXfyyE_IXrANvYFhssHUFGLJEpJ7ScR7k_Wi87WpTwC1CZnYMiRJRdZccnvmdA',
    },
    {
      name: 'Marcus L.',
      product: 'Linen Wide Trousers',
      price: '$285.00',
      image: 'https://lh3.googleusercontent.com/aida/AP1WRLsvHjZ7x7WDjr35GLi7x2fMbHbi0X1dB1CrKV9pVTWlH1HcYA_ULrAs9DXpq3e_gT2Be-yU-QKVs3ixGuGjNrfpmGpHQ-hbqp0FCGKTMNDiExpdwrB34ivZ1ayC1pLEwAZDcb2OBUILupVTzBbejsn_Vx1chBFu6gQQRNlJM68RilL5dsTvdA7mMBE2xlrfAJXMGGdge8eyMjJeKvCpwFL7kC6tJJ8i3pbjfFdgY3ElBFp8m9VIFY-xgQ',
      avatar: 'https://lh3.googleusercontent.com/aida/AP1WRLtCQIcBHX9Cqi-W4Vbl7aAJrIUJ14uRjoS1DFWBExv7OAKTUMh3rxox4dRXkthu43b76-rDG79xX99TXMlY7HFs3gQV_JWvZT3mJj4PeWvTIF0OSVG6h06etTiu79tYsMMUkMiK0LRzn-m0zJHqDpmVBDZoZwxctOUlpisJu6Ty4BmqNPFgUTvBOQHX_fA3koMXjAkvg4HdRRuxawfN_uTSxmQDV-lvUhqNadP5y7bUOY3znoR_6IGFgw',
    },
    {
      name: 'Sarah J.',
      product: 'Cashmere Knit Shell',
      price: '$195.00',
      image: 'https://lh3.googleusercontent.com/aida/AP1WRLs4RhGqb0eTHkNlCBbNSfEH6dacMj4bkt3m0N1w-q1qVZ0swIsFxC7Wcl23Bx73iIs4Hvz3InzUarsdmaI4NRK-txjuzBGFrM5LH-6AXDWzXzyRYkK8LBecymmEpj-AMtzlYtyVdDBoz7r3vrcLh71xmCtkA1rKLB7M6ZdDtvhS6OyhtssXv2bzjifEGVYe8nyL4mWOCEKJJAWZNUHIhB9nOiSDsSS22Xwfc4VP3YXQG-eXgNSk1NsGXx8',
      avatar: 'https://lh3.googleusercontent.com/aida/AP1WRLsG8vy1nvCjnyXfdBvNuQHN_gQ2E2UKmymYtxv2kfx824LWvR2ciqB94nmAB9oo0JyEZ-Le_xtYjwoWaOCwbzpVqy4hqM1B0B3VUBvRhlIz4dTcTtWMVla_k8u6XsMod9xtYu5OJagXuRknll31fbcvFPOTnwZALnobj8VdE00bH3Y4HjgEZCOQVeGBNpNvaAS-KLYvl5GxJ9I10G4cg9jrv4XXJQN0YXl68OETILmlGHns3YmemIVaJjY',
    },
  ];

  const reviews = [
    {
      name: 'Amelia Thorne',
      quote: '"The AI try-on was spot on. I was worried about the bust area, but it fits exactly as the preview suggested. The silk quality is unparalleled."',
      image: 'https://lh3.googleusercontent.com/aida/AP1WRLuNAnEERbzp8KsRCwjuAWhLEXi6HMGqPq3jS6xC7lIonTAEqe-FDfWmjC-rgmKkcDPZFaHQuAWAqXcCUyckrXnYE8MMl_8_X0C9L-IReN9BKQLZq-HjEV2a-kWJjjx17QQOpZGZdlDpqE4YHYkciLrfZFSK_NilQaH6v2RzcVq9yQYACidvw_8Ezo9e8UKJETIJ7wauYy-kBzgYp20vgAm5T7OlyYRutod0LlrlRx38MFxcmjWAextzHg',
      avatar: 'https://lh3.googleusercontent.com/aida/AP1WRLvAo4A9kBn938hyyl4po1Zcs_di2AVDTbzxFpOAVdOo-Yydhb8f5Di8teGHDYDuegqaCnDtKLGZDIyYMNy0kWmbtu8GidndjbL8_PJcqzECUM-6fd9FPCw68lq-7mjMOdomjTpHeg1qwjiQL_-rEOevUQykh3Lfpj76-lZ2mLYjVyUcLQwhWf2zkad4DYbpx5i6PB6d-GV63P12pCG2K6Dm8vzrcyMsGIv-_-vsg0_NwiFGuuYjWrEFs3Y',
    },
    {
      name: 'David Chen',
      quote: '"Bought this for my partner. The virtual sizing tool eliminated all the guesswork. Delivery was pristine and the material feels truly premium."',
      image: 'https://lh3.googleusercontent.com/aida/AP1WRLsk33PHnhcydhwEMz2MRYJqvxwwvLA49mihoZVovznYp6Ay_ymzVjRptFlPjZf1cIyAcXfdoFmESfXksYT_GO4RUtU57xx4ErBXxcXL21chmHvOxW9lZXu9rK0myJWT2syH8j5lhItc3B9xJ0Q3RioZOJwBSLQz6hnwSIGuV6Uc4PNWZw2vyXLMO8DVGteHQ_vGHvEa7zn9ZafqBolsK4X96JY5QjYyzjr_BbD7hXzy1cJvJEj9DhHGepc',
      avatar: 'https://lh3.googleusercontent.com/aida/AP1WRLsgF5rKr7JxzG3Lwh3ys17kjUnfmvT_JAxiG5cxI4YeI8Sbal-ULJ6j_cpg1xZZNLrouJDTxPDDRARTGInDiV0_Z5uVUPThN0Fcg-SdtEh1rggwqcjmjD_vv9Xm8H-FxGd3gvbuuQ8StpFEBngWqtVEQpnUxTO3LJ5hiesRJGlJBL_fxVwjMnOWIRGSPzFfr-n67WaVjZfGT2UgOkxRsUbp7ylnf19C94DVyX4yhY28bUpYUX885fKGfis',
    },
    {
      name: 'Isabella Rossi',
      quote: '"Sustainability matters to me, and StyleStitch makes it easy to see the impact. Plus, I\'ve never had a slip dress fit this perfectly."',
      image: 'https://lh3.googleusercontent.com/aida/AP1WRLubYYefr74M9OxPGRPuLiha5oFOzVy3XGZKyQ35P8j3MPhd6M1eHgiubEjlvrwRjVFmuzJW26WPL3s8XBXlEJKCscxBMlv7E_RnAh5iYlQUUHHpft3g_C8XS3rqnskXtnWGAAkTud1UfhKLDQZXP17-liscCRd5hfkOoc7ayheZOFx_KCpaxvTsQ7GvofsIgy9ooRzEvf4Q9cjHzdkEM3bOHFjDWm2hmHrojldbiLo2EsAUK1KGjWNJ3bU',
      avatar: 'https://lh3.googleusercontent.com/aida/AP1WRLu8A4QfefpmIG98qvFAlfJFC6u1kIDlWTeSUQtTdu-zSj2kyS5qFY1CS4qsqMPXfnMEdlt94Tt4U6jemfcXEjgLha9WKcLy4UpoHpjIL9Uj8xCb5P8QPBI2PI3k1w-5lsi9vR94Ncs7mqII4WDbra2MFyhlFGRGYszSE99Gkn3bd0sJYQ25FIhfBTddy6iGYOMwKCy-rZh0aUJpxn_N74cEo8M6aFwETOkEFUjyPvXC8kIXd210vELhMQ',
    },
  ];

  const tryOnPreviewImage = 'https://lh3.googleusercontent.com/aida/AP1WRLtH5tSkMivUE8Ii3G3uTivse4Gya-pHtWg6sUOMGury9kzROy9sEpBASs5xR_iWIWgA1KnuvKi5CxKzmidARuAqfVi0JHPFYhyUHKnfU7prnSCIdEY-x3mBOHBXr1-yKq2CkJuwiVqI6JufZIid_wfEl6YCOaJMwZxKoX3LRkHBLNuCJILRg-KPVN_Q0-D0_chTch52zZI9JWCyTwTuVDYiB1usedG2FeHWkEiNwdQr_RYy-MSUFpa86Q';

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const { data } = await api.get(`/products/${id}`);
        const prod = data.data;
        setProduct(prod);
        if (prod.images?.length > 0) {
          setActiveImage(prod.images[0]?.url || prod.images[0]);
        } else {
          setActiveImage(stitchImages[0]);
        }
      } catch (err) {
        console.error('Using Stitch fallback design', err);
        setProduct({
          _id: id,
          name: 'The Ethereal Silk Slip',
          price: 345,
          description: 'Ethically sourced 100% Mulberry Silk',
          category: 'CONSCIOUS COLLECTION',
          images: stitchImages,
          sizes: ['XS', 'S', 'M', 'L'],
        });
        setActiveImage(stitchImages[0]);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = async () => {
    if (!product) return;
    setAddingToCart(true);
    try {
      addItem({
        _id: product._id,
        name: product.name,
        price: product.price,
        image: activeImage,
        size: selectedSize,
        color: colorSwatches[selectedColor]?.name,
        quantity: 1,
      });
      toast.success('Added to closet!');
    } catch {
      toast.error('Failed to add item');
    } finally {
      setAddingToCart(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--stitch-background)' }}>
        <LoadingSpinner />
      </div>
    );
  }

  const images = product?.images?.length > 0
    ? product.images.map(img => img?.url || img)
    : stitchImages;

  const sizes = product?.sizes?.length > 0 ? product.sizes : ['XS', 'S', 'M', 'L'];

  return (
    <div className="min-h-screen" style={{ background: 'var(--stitch-background)', color: 'var(--stitch-on-background)' }}>
      <main className="pt-6 pb-20 scroll-smooth">
        {/* ─── Hero Gallery & Product Info ─────────────────── */}
        <section className="max-w-[1440px] mx-auto px-5 md:px-20 grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Mobile Try-On Button */}
          <div className="md:hidden flex justify-center mb-4 col-span-full">
            <Link
              to={`/try-on?product=${product?._id}`}
              className="px-8 py-3 rounded-full flex items-center gap-2 shadow-lg active:scale-95 transition-transform text-white font-semibold"
              style={{ background: 'linear-gradient(135deg, #006a61 0%, #fc695c 100%)' }}
            >
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>auto_fix_high</span>
              Try On Me
            </Link>
          </div>

          {/* Image Gallery */}
          <div className="md:col-span-7 flex flex-col gap-4">
            {/* Main Image */}
            <div className="aspect-[3/4] rounded-xl overflow-hidden shadow-sm relative group" style={{ background: 'var(--stitch-surface-container)' }}>
              <img className="w-full h-full object-cover" src={activeImage || images[0]} alt={product?.name || 'Product'} />
              {/* Floating Try-On Button (Desktop) */}
              <Link
                to={`/try-on?product=${product?._id}`}
                className="hidden md:flex absolute bottom-8 left-1/2 -translate-x-1/2 text-white font-semibold px-10 py-4 rounded-full items-center gap-3 shadow-[0_20px_40px_rgba(0,106,97,0.3)] hover:scale-105 active:scale-95 transition-all duration-300 z-10"
                style={{ background: 'linear-gradient(135deg, #006a61 0%, #fc695c 100%)' }}
              >
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>auto_fix_high</span>
                Virtual Try-On
              </Link>
            </div>
            {/* Thumbnail Grid */}
            <div className="grid grid-cols-3 gap-4">
              {images.slice(1, 4).map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(img)}
                  className="aspect-square rounded-xl overflow-hidden relative transition-all"
                  style={{
                    background: 'var(--stitch-surface-container)',
                    border: activeImage === img ? '2px solid var(--brand-primary)' : '2px solid transparent',
                  }}
                >
                  <img className="w-full h-full object-cover" src={img} alt={`View ${i + 2}`} />
                  {i === 2 && images.length > 4 && (
                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center text-white font-semibold">
                      +{images.length - 3} Photos
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Product Details Sidebar */}
          <div className="md:col-span-5 flex flex-col gap-6">
            <div className="sticky top-24">
              <div className="flex flex-col gap-2">
                <span className="text-label-md tracking-widest" style={{ color: 'var(--brand-primary)' }}>
                  {product?.category?.toUpperCase() || 'CONSCIOUS COLLECTION'}
                </span>
                <h1 className="text-headline-lg leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
                  {product?.name || 'The Ethereal Silk Slip'}
                </h1>
                <p className="text-headline-md" style={{ color: 'var(--stitch-on-surface-variant)' }}>
                  ${product?.price?.toFixed(2) || '345.00'}
                </p>
              </div>

              <div className="mt-8 flex flex-col gap-6">
                {/* Color Swatches */}
                <div>
                  <span className="text-label-md block mb-3">SELECT COLOR</span>
                  <div className="flex gap-4">
                    {colorSwatches.map((swatch, i) => (
                      <button
                        key={swatch.name}
                        onClick={() => setSelectedColor(i)}
                        className="w-12 h-12 rounded-full p-0.5 transition-all"
                        style={{
                          border: `2px solid ${selectedColor === i ? 'var(--brand-primary)' : 'transparent'}`,
                          background: 'var(--stitch-background)',
                        }}
                      >
                        <div className="w-full h-full rounded-full" style={{ background: swatch.hex }} />
                      </button>
                    ))}
                  </div>
                </div>

                {/* AI Size Recommendation */}
                <div className="p-6 rounded-2xl" style={{ background: 'var(--stitch-surface-container-low)', border: '1px solid rgba(108,122,119,0.05)' }}>
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined" style={{ color: 'var(--brand-primary)', fontVariationSettings: "'FILL' 1" }}>magic_button</span>
                      <span className="text-label-md" style={{ color: 'var(--brand-primary)' }}>AI STYLIST PICK</span>
                    </div>
                    <button className="text-label-sm underline" style={{ color: 'var(--stitch-on-surface-variant)' }}>Size Guide</button>
                  </div>
                  <p className="text-body-md mb-4">
                    Based on your <span className="font-bold">Body Profile</span>, we recommend <span className="font-bold">Size M</span> for a tailored fit.
                  </p>
                  <div className="grid grid-cols-4 gap-2">
                    {sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className="py-3 rounded-full text-label-md transition-all"
                        style={{
                          border: selectedSize === size ? '2px solid var(--brand-primary)' : '1px solid rgba(108,122,119,0.2)',
                          background: selectedSize === size ? 'rgba(0,106,97,0.05)' : 'transparent',
                          fontWeight: selectedSize === size ? 'bold' : 'normal',
                        }}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                {/* CTAs */}
                <div className="flex flex-col gap-3">
                  <button
                    onClick={handleAddToCart}
                    disabled={addingToCart}
                    className="w-full py-5 rounded-full font-semibold text-label-md hover:opacity-90 transition-all disabled:opacity-50"
                    style={{ background: 'var(--stitch-on-background)', color: 'var(--stitch-surface-container-lowest)' }}
                  >
                    {addingToCart ? 'ADDING...' : 'ADD TO CLOSET'}
                  </button>
                  <button
                    className="w-full py-5 rounded-full font-semibold text-label-md hover:opacity-80 transition-all"
                    style={{ border: '1.5px solid var(--stitch-on-background)', color: 'var(--stitch-on-background)' }}
                  >
                    SAVE FOR LATER
                  </button>
                </div>

                {/* Logistics */}
                <div className="flex flex-col gap-4 pt-4" style={{ borderTop: '1px solid rgba(108,122,119,0.1)' }}>
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined" style={{ color: 'var(--stitch-on-surface-variant)' }}>eco</span>
                    <span className="text-body-md">Ethically sourced 100% Mulberry Silk</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined" style={{ color: 'var(--stitch-on-surface-variant)' }}>local_shipping</span>
                    <span className="text-body-md">Complimentary shipping on orders over $250</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── Interactive Try-On Section ──────────────────── */}
        <section className="mt-24 py-20" style={{ background: 'var(--stitch-surface-container-lowest)' }}>
          <div className="max-w-[1440px] mx-auto px-5 md:px-20">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <span className="text-label-md tracking-widest block mb-4" style={{ color: 'var(--brand-primary)' }}>VIRTUAL ATELIER</span>
                <h2 className="text-headline-lg mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>See This on You</h2>
                <p className="text-body-lg mb-8 max-w-md" style={{ color: 'var(--stitch-on-surface-variant)' }}>
                  Our AI engine stitches the fabric to your unique silhouette, accounting for drape, tension, and movement.
                </p>
                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-4 p-4 rounded-xl hover:opacity-80 transition-colors cursor-pointer group" style={{ border: '1px solid rgba(108,122,119,0.1)' }}>
                    <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: 'var(--stitch-surface-container)' }}>
                      <span className="material-symbols-outlined" style={{ color: 'var(--brand-primary)' }}>accessibility_new</span>
                    </div>
                    <div>
                      <p className="text-label-md font-semibold">My Body Profile</p>
                      <p className="text-label-sm" style={{ color: 'var(--stitch-on-surface-variant)' }}>Last updated 2 days ago</p>
                    </div>
                    <span className="material-symbols-outlined ml-auto group-hover:translate-x-1 transition-transform">chevron_right</span>
                  </div>
                  <div className="flex items-center gap-4 p-4 rounded-xl hover:opacity-80 transition-colors cursor-pointer group" style={{ border: '1px solid rgba(108,122,119,0.1)' }}>
                    <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: 'var(--stitch-surface-container)' }}>
                      <span className="material-symbols-outlined" style={{ color: 'var(--brand-primary)' }}>straighten</span>
                    </div>
                    <div>
                      <p className="text-label-md font-semibold">Detailed Measurements</p>
                      <p className="text-label-sm" style={{ color: 'var(--stitch-on-surface-variant)' }}>Precision fit: 98% accuracy</p>
                    </div>
                    <span className="material-symbols-outlined ml-auto group-hover:translate-x-1 transition-transform">chevron_right</span>
                  </div>
                </div>
              </div>
              <div className="relative group">
                <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl relative" style={{ border: '8px solid var(--stitch-surface-container-highest)' }}>
                  <img className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" src={tryOnPreviewImage} alt="Virtual Try-On Preview" />
                  <div className="absolute inset-0 pointer-events-none mix-blend-overlay" style={{ background: 'rgba(0,106,97,0.05)' }} />
                  <div className="absolute top-6 right-6 glass-card px-4 py-2 rounded-full flex items-center gap-2" style={{ border: '1px solid rgba(255,255,255,0.2)' }}>
                    <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: 'var(--brand-primary)' }} />
                    <span className="text-label-sm">AI MAPPING ACTIVE</span>
                  </div>
                  <Link
                    to={`/try-on?product=${product?._id}`}
                    className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white font-semibold px-10 py-4 rounded-full flex items-center gap-3 shadow-xl hover:scale-105 transition-all"
                    style={{ background: 'linear-gradient(135deg, #006a61 0%, #fc695c 100%)' }}
                  >
                    <span className="material-symbols-outlined">refresh</span>
                    Recalculate Drape
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── Material & Sustainability ──────────────────── */}
        <section className="py-24 max-w-[1440px] mx-auto px-5 md:px-20">
          <div className="flex flex-col md:flex-row gap-12">
            <div className="md:w-1/3">
              <h2 className="text-headline-lg sticky top-32" style={{ fontFamily: "'Playfair Display', serif" }}>Material &amp; Sustainability</h2>
            </div>
            <div className="md:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-12">
              {[
                { icon: 'eco', title: 'Regenerative Silk', desc: 'Sourced from small-scale farms in Italy that practice regenerative sericulture, restoring local biodiversity.' },
                { icon: 'water_drop', title: 'Zero-Waste Dyeing', desc: 'Our unique pigment is achieved through a closed-loop system that recycles 99.8% of water used.' },
                { icon: 'verified', title: 'Virtual Prototyping', desc: 'By using AI for 100% of our fitting phases, we\'ve reduced textile waste by 42%.' },
                { icon: 'history_edu', title: 'Artisan Craft', desc: 'Hand-finished by our master seamstresses in our Florence atelier, ensuring every seam is timeless.' },
              ].map(item => (
                <div key={item.title} className="flex flex-col gap-4">
                  <span className="material-symbols-outlined text-4xl" style={{ color: 'var(--brand-primary)' }}>{item.icon}</span>
                  <h3 className="text-headline-md">{item.title}</h3>
                  <p className="text-body-md" style={{ color: 'var(--stitch-on-surface-variant)' }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── Community: Customers Also Tried ────────────── */}
        <section className="py-20 overflow-hidden" style={{ background: 'rgba(231, 215, 209, 0.3)' }}>
          <div className="max-w-[1440px] mx-auto px-5 md:px-20 mb-12 flex justify-between items-end">
            <div>
              <span className="text-label-md tracking-widest block mb-2" style={{ color: 'var(--brand-primary)' }}>COMMUNITY STYLE</span>
              <h2 className="text-headline-lg" style={{ fontFamily: "'Playfair Display', serif" }}>Customers Also Tried</h2>
            </div>
          </div>
          <div className="flex gap-6 px-5 md:px-20 overflow-x-auto pb-4" style={{ scrollbarWidth: 'none' }}>
            {communityTryOns.map((item) => (
              <div key={item.name} className="min-w-[300px] md:min-w-[400px] snap-start group cursor-pointer">
                <div className="aspect-[3/4] rounded-2xl overflow-hidden mb-6 relative" style={{ background: 'var(--stitch-surface)' }}>
                  <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src={item.image} alt={item.product} />
                  <div className="absolute bottom-4 left-4 glass-card px-3 py-1.5 rounded-full flex items-center gap-2" style={{ border: '1px solid rgba(255,255,255,0.2)' }}>
                    <div className="w-6 h-6 rounded-full overflow-hidden" style={{ background: 'var(--stitch-surface-container)' }}>
                      <img alt={item.name} src={item.avatar} className="w-full h-full object-cover" />
                    </div>
                    <span className="text-label-sm">Tried by {item.name}</span>
                  </div>
                </div>
                <h4 className="text-label-md font-semibold">{item.product}</h4>
                <p style={{ color: 'var(--stitch-on-surface-variant)' }}>{item.price}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ─── Real Try-On Reviews ────────────────────────── */}
        <section className="py-24 max-w-[1440px] mx-auto px-5 md:px-20">
          <h2 className="text-headline-lg mb-12" style={{ fontFamily: "'Playfair Display', serif" }}>Real Try-On Moments</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviews.map((review) => (
              <div key={review.name} className="p-8 rounded-2xl flex flex-col gap-6 h-full" style={{ background: 'var(--stitch-surface-container-low)' }}>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden" style={{ background: 'var(--stitch-surface-container)' }}>
                    <img alt={review.name} src={review.avatar} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <p className="text-label-md font-semibold">{review.name}</p>
                    <div className="flex" style={{ color: 'var(--brand-primary)' }}>
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className="material-symbols-outlined" style={{ fontSize: '18px', fontVariationSettings: "'FILL' 1" }}>star</span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="aspect-square rounded-xl overflow-hidden" style={{ background: 'var(--stitch-surface-container)' }}>
                  <img className="w-full h-full object-cover" src={review.image} alt={`Review by ${review.name}`} />
                </div>
                <p className="text-body-md italic" style={{ color: 'var(--stitch-on-surface-variant)' }}>{review.quote}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default ProductDetail;
