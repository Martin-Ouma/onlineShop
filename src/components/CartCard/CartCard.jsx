import { useDispatch } from "react-redux";
import "./CartCard.css"
import { RiDeleteBin5Line } from "react-icons/ri";
import { RemoveItem } from "../../redux/cartSlice";
//import image1 from "../../assets/image1.jpg"

function CartCard({name,price,image,id}){

    let dispatch=useDispatch()

    return(
        <div className="cartCard">
            <div className="left-card">
                <img src={image} alt="" />
                <div className="name-price">
                    <span>{name}</span>
                    <span>Ksh {price}/-</span>

                </div>
            </div>

            <div className="right-card">
                <button onClick={()=>{
                    dispatch(RemoveItem(id))
                    alert("Product Removed Successfully..")
                }}>Remove <RiDeleteBin5Line/></button>

            </div>

        </div>
    )
}

export default CartCard