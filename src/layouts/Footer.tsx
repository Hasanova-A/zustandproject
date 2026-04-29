"use client"
import React from "react";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";
import { RiTwitterXLine } from "react-icons/ri";

// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';


const Footer = () => {

  const logos = [
   "/images/about.webp",
   "/images/branda.jpeg",
   "/images/brandb.jpeg",
   "/images/brandc.jpeg",
   "/images/brandd.jpeg",
   "/images/branda.jpeg",
   "/images/branda.jpeg",
   "/images/branda.jpeg",
  ];

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-logos-slider">
          <Swiper
            spaceBetween={24}
            slidesPerView={8}
            loop={true}
            breakpoints={{
              0: {
                slidesPerView: 1.5,
                spaceBetween: 12,
              },
              480: {
                slidesPerView: 2.2,
                spaceBetween: 14,
              },
              576: {
                slidesPerView: 3,
                spaceBetween: 16,
              },
              768: {
                slidesPerView: 4,
                spaceBetween: 18,
              },
              992: {
                slidesPerView: 5,
                spaceBetween: 20,
              },
              1200: {
                slidesPerView: 6,
                spaceBetween: 20,
              },
              1400: {
                slidesPerView: 7,
                spaceBetween: 22,
              },
              1600: {
                slidesPerView: 8,
                spaceBetween: 24,
              },
            }}
          >
            {logos.map((logo, index) => (
              <SwiperSlide key={index}>
                <div className="footer-logo-card">
                  <img src={logo} alt={`brand-logo-${index + 1}`} />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <div className="footer-content">
          <div className="footer-col">
            <a href="#">CUSTOMER SERVICE</a>
            <a href="#">FIND STORE</a>
            <a href="#">ABOUT SYNORY</a>
            <a href="#">PRESS LOUNGE</a>
          </div>

          <div className="footer-col">
            <a href="#">FEATURES</a>
            <a href="#">SERVICES WE PROVIDE</a>
            <a href="#">ON SALES</a>
            <a href="#">NEW COLLECTIONS</a>
          </div>

          <div className="footer-newsletter">
            <h3>Subscribe to Our Newsletter</h3>
            <p>
              Subscribe to our newsletter for new products, trends and offers.
            </p>

            <form className="footer-form">
              <input type="email" placeholder="Enter email address.." />
              <button type="submit">SUBSCRIBE</button>
            </form>
          </div>

          <div className="footer-community">
            <h3>Join our Community</h3>

            <div className="footer-socials">
              <a href="#" aria-label="facebook">
                <FaFacebookF />
              </a>
              <a href="#" aria-label="x">
                <RiTwitterXLine />
              </a>
              <a href="#" aria-label="instagram">
                <FaInstagram />
              </a>
              <a href="#" aria-label="youtube">
                <FaYoutube />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>2026 © Synory Theme. All Rights Reserved.</p>

          <div className="footer-bottom-links">
            <a href="#">Cookies</a>
            <span>•</span>
            <a href="#">Terms &amp; conditions</a>
            <span>•</span>
            <a href="#">Privacy policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;