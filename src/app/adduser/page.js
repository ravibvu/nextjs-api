'use client'
import { useReducer } from "react"
import "./../style.css"

const reducer = (state, action) => {
    switch (action.type) {
        case "name":
            return { ...state, name: action.payload }
        case "age":
            return { ...state, age: action.payload }
        case "email":
            return { ...state, email: action.payload }
        default:
            return state
    }
}
export default function page() {
    const initialState = {
        name: "",
        age: 0,
        email: ""
    }
    const [state, dispatch] = useReducer(reducer, initialState);
    const addUser = async () => {
        let response = await fetch("http://localhost:3000/api/users", {
            method: "POST",
            body: JSON.stringify(state),
            headers: {
                "Content-Type": "application/json"
            }
        });
        let data = await response.json();
    };

    return (<div className="add-user">
        <h1>Add new user</h1>
        <input type="text" placeholder="Enter Name:" className="input-field" onChange={e => dispatch({ type: 'name', payload: e.target.value })} />
        <input type="number" placeholder="Enter Age:" className="input-field" onChange={e => dispatch({ type: "age", payload: e.target.value })} />
        <input type="email" placeholder="Enter Email:" className="input-field" onChange={e => dispatch({ type: "email", payload: e.target.value })} />
        <button className="btn" onClick={addUser}>Add User</button>
    </div>)
}