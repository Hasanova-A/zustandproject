import { Product } from "@/types/productType";
import Link from "next/link";
import { GoHeart } from "react-icons/go";
import { PiShoppingCartSimpleBold } from "react-icons/pi";
import { IoEyeOutline } from "react-icons/io5";

const SingleProduct = ({ id, title, image, price }: Product) => {
    
  return (
    <div className="col-12 col-sm-6 col-md-4">
      <div className="product-card">
        <div className="product-image-box">
          <div className="product-icons">
            <Link href={`/product/${id}`} className="product-icon">
              <IoEyeOutline />
            </Link>

            <button className="product-icon">
              <GoHeart />
            </button>
          </div>

          <img src={image} alt={title} className="product-img" />

          <button className="add-cart-btn">
            ADD TO CART
            <PiShoppingCartSimpleBold />
          </button>
        </div>

        <div className="product-info">
          <h5>{title}</h5>
          <p>${price}</p>
        </div>
      </div>
    </div>
  );
};

export default SingleProduct;