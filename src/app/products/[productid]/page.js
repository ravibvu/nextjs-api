'use client'
import Link from "next/link";
import { useReducer, useEffect } from "react"
import "./../../style.css"
import { useParams, useRouter } from "next/navigation"
const reducer = (state, action) => {
    switch (action.type) {
        case "name":
            return { ...state, name: action.value }
        case "price":
            return { ...state, price: action.value }
        case "color":
            return { ...state, color: action.value }
        case "company":
            return { ...state, company: action.value }
        case "category":
            return { ...state, category: action.value }
        case "setInitialValue":
            return { ...state, name: action.value.name, price: action.value.price, color: action.value.color, company: action.value.company, category: action.value.category }
        default:
            return state

    }
}

const page = () => {
    const initialState = {};
    const route = useRouter()
    const [state, dispatch] = useReducer(reducer, initialState);
    const { productid } = useParams();
    useEffect(() => {
        const getProductDetails = async () => {
            let product;
            try {
                product = await fetch(`/api/products/${productid}`);
                product = await product.json();
                dispatch({ type: "setInitialValue", value: product.result })
            } catch (e) {
                console.log(e)
            }
        }
        getProductDetails()
    }, [productid])

    const updateProduct = async () => {
        try {
            let result = await fetch(`/api/products/${productid}`, {
                method: "PUT",
                body: JSON.stringify(state)
            });
            result = await result.json()
            if (result.success) {
                route.push("/products");
            }

        } catch (e) {
            console.log(error)
        }
    }

    return (<div>
        <h1>Edit Product</h1>
        <Link href="/products">Back</Link>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", textAlign: "center", alignItems: "center" }}>
            <input type="text" value={state.name} placeholder="Enter Product Name:" className="input-field" onChange={(e) => dispatch({ type: "name", value: e.target.value })} />
            <input type="number" value={state.price} placeholder="Enter Product Price:" className="input-field" onChange={(e) => dispatch({ type: "price", value: e.target.value })} />
            <input type="text" value={state.color} placeholder="Enter Color:" className="input-field" onChange={(e) => dispatch({ type: "color", value: e.target.value })} />
            <input type="text" value={state.company} placeholder="Enter Product company:" className="input-field" onChange={(e) => dispatch({ type: "company", value: e.target.value })} />
            <input type="text" value={state.category} placeholder="Enter product category:" className="input-field" onChange={(e) => dispatch({ type: "category", value: e.target.value })} />
            <button className="btn" onClick={updateProduct} disabled={state.name === "" || state.color === ""}>Update Product</button>
        </div>
    </div>)
}

export default page