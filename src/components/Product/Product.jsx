//import image1 from "../../assets/image1.jpg"
import { useDispatch } from "react-redux"
import { AddItem } from "../../redux/cartSlice"
import "./Product.css"

function Product({name,image,price,id}){

    let dispatch = useDispatch()

    return(
        <div className="product">
            <img src={image} alt="" />
            <div className="product-details" key={id}>
                <span className="name">{name}</span>
                <span className="price">Ksh {price}/-</span>

                <button onClick={()=> {
                    dispatch(AddItem({name:name,image:image,price:price,id:id}))
                    alert("Product Added Successfully..")
                }}>Add +</button>
            </div>

        </div>

    )
}

export default Product