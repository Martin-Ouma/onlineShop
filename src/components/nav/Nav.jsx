import { FaShopify } from "react-icons/fa6";
import { IoSearchOutline } from "react-icons/io5";
import { IoMdCart } from "react-icons/io";
import "./Nav.css";

import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

function Nav() {

    const items = useSelector((state) => state);

    return (
        <div className="nav">

            <div className="top-nav">

                <Link to="/">
                    <div className="logo">
                        <span>V-Shop</span>
                        <FaShopify />
                    </div>
                </Link>

                <form className="search-box">
                    <input type="text" placeholder="Search Items..." />

                    <button type="submit">
                        <IoSearchOutline />
                    </button>
                </form>

                <Link to="/cart">
                    <div className="cart-box">
                        <IoMdCart />
                        <span>{items.cart.length}</span>
                    </div>
                </Link>

            </div>

            <ul className="bottom-nav">

                <li>
                    <Link to="/">Home</Link>
                </li>

                <li>
                    <Link to="/shop">Shop</Link>
                </li>

                <li>
                    <Link to="/cart">Cart</Link>
                </li>

                <li>
                    <Link to="/contact">Contact</Link>
                </li>

            </ul>

        </div>
    );
}

export default Nav;