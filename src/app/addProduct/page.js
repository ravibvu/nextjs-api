'use client'
import { useReducer } from 'react'
import Link from "next/link";
import "./../style.css"
import { useRouter } from 'next/navigation';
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
        case "reset":
            return { ...state, name: "", price: 0, color: "", company: "", category: "" }
        default:
            return state
    }

}
export default function Home() {
    const initialState = {
        "name": "",
        "price": 0,
        "color": "",
        "company": "",
        "category": ""
    }
    const [state, dispatch] = useReducer(reducer, initialState)
    const route = useRouter()

    const addProduct = async () => {
        let result = await fetch("/api/products", {
            method: "POST",
            body: JSON.stringify(state)
        })
        result = await result.json()
        dispatch({ type: "reset", value: {} })
        route.push("/products")
    }

    return (
        <div style={{ display: 'flex', flexDirection: "column", textAlign: "center", justifyContent: "center", alignItems: "center" }}>
            <Link href="/">Back</Link>
            <div>
                <input type="text" value={state.name} placeholder="Enter Product Name:" className="input-field" onChange={(e) => dispatch({ type: "name", value: e.target.value })} />
                <input type="number" value={state.price} placeholder="Enter Product Price:" className="input-field" onChange={(e) => dispatch({ type: "price", value: e.target.value })} />
                <input type="text" value={state.color} placeholder="Enter Color:" className="input-field" onChange={(e) => dispatch({ type: "color", value: e.target.value })} />
                <input type="text" value={state.company} placeholder="Enter Product company:" className="input-field" onChange={(e) => dispatch({ type: "company", value: e.target.value })} />
                <input type="text" value={state.category} placeholder="Enter product category:" className="input-field" onChange={(e) => dispatch({ type: "category", value: e.target.value })} />
                <button className="btn" onClick={addProduct} disabled={state.name === "" || state.color === ""}>Add Product</button>
            </div>

        </div>
    );
}
