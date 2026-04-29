import Link from "@/components/Link"
import { SlBasket } from "react-icons/sl";
import { CiHeart } from "react-icons/ci";






const Header = () => {
    return (
        <>
            <nav className="navbar head-nav navbar-expand-lg">
                <div className="container-fluid">
                    <Link className="navbar-brand" href="#"><img src="/images/logo.svg" alt="" /></Link>
                    <div className="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
                            <li className="nav-item">
                                <Link className="nav-link active" aria-current="page" href="/">HomePage</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link active" href="/product">Shop</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link active" href="/about">About</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link active" href="/contact">Contact</Link>
                            </li>

                        </ul>
                        <div className="d-flex header-actions">
                            <button className="action-btn" aria-label="wishlist">
                                <CiHeart className="icon" />
                            </button>

                            <button className="action-btn cart-btn" aria-label="cart">
                                <SlBasket  className="icon" />
                                <span className="cart-count">0</span>
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

        </>
    )
}

export default Header