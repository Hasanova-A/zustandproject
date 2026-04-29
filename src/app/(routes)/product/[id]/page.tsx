import { Product } from "@/types/productType";
import Link from "next/link";
import { FiHome } from "react-icons/fi";
import { GoHeart } from "react-icons/go";
import { PiShoppingCartSimpleBold } from "react-icons/pi";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";

type ProductDetailProps = {
  params: Promise<{
    id: string;
  }>;
};

async function getProduct(id: string): Promise<Product | null> {
  const res = await fetch("http://localhost:3000/api/products", {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Product fetch failed");
  }

  const products: Product[] = await res.json();
  return products.find((item) => item.id === Number(id)) || null;
}

const ProductDetail = async ({ params }: ProductDetailProps) => {
  const { id } = await params;
  const product = await getProduct(id);

  if (!product) {
    return <h2 className="text-center my-5">Product not found</h2>;
  }

  return (
    <section className="product-detail-section">
      <div className="container">
        <div className="row align-items-center detail-row">
          <div className="col-12 col-lg-6">
            <div className="detail-image-area">
              <img src={product.image} alt={product.title} />
            </div>
          </div>

          <div className="col-12 col-lg-6">
            <div className="detail-content">
              <div className="detail-breadcrumb">
                <Link href="/">
                  <FiHome />
                </Link>
                <Link href="/product">» Shop</Link>
                <span>» {product.title}</span>
              </div>

              <h1>{product.title}</h1>

              <h2>
                $
                {product.price}
              </h2>

              <p className="detail-desc">
                The {product.title} brings modern Scandinavian comfort into your
                living space. Its clean lines, soft contours, and balanced
                proportions create a relaxed yet refined look that suits both
                minimalist and cozy interiors. Upholstered in a durable,
                easy-care fabric, this product offers a supportive seat with
                plush cushioning that stays comfortable through everyday
                lounging.
              </p>

              <div className="detail-actions d-flex">
                <div className="cart-area">
                  <div className="quantity-box">
                    <button type="button">−</button>
                    <span>1</span>
                    <button type="button">+</button>
                  </div>

                  <button type="button" className="detail-cart-btn">
                    Add to cart
                    <PiShoppingCartSimpleBold />
                  </button>
                </div>

                <div className="add-wish">
                  <button type="button" className="wishlist-btn">
                    <GoHeart />
                    <span>Add to wishlist</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductDetail;