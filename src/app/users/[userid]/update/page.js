'use client'
import "./../../../style.css"
import { useEffect, useReducer } from "react"
import { useParams } from "next/navigation"

const initialState = {
    name: "",
    age: "",
    email: ""
}

const reducer = (state, action) => {
    switch (action.type) {
        case "name":
            return { ...state, name: action.payload }
        case "age":
            return { ...state, age: action.payload }
        case "email":
            return { ...state, email: action.payload }
        case "populate":
            return {
                ...state,
                name: action.payload?.name ?? "",
                age: action.payload?.age ?? "",
                email: action.payload?.email ?? ""
            }
        default:
            return state
    }
}

const Page = () => {
    const params = useParams()
    const userid = params?.userid
    const [state, dispatch] = useReducer(reducer, initialState)
    useEffect(() => {
        const loadUser = async () => {
            const response = await fetch(`/api/users/${userid}`)
            const data = await response.json()
            const user = data?.data?.[0]
            if (user) {
                dispatch({ type: "populate", payload: user })
            }
        }
        loadUser()
    }, [userid])

    const updateUserData = async () => {
        await fetch(`/api/users/${userid}`, {
            method: "PUT",
            body: JSON.stringify(state),
        })
    }

    return (
        <div className="add-user">
            <h1>Update user page</h1>
            <input
                type="text"
                value={state.name}
                placeholder="Enter Name:"
                className="input-field"
                onChange={(e) => dispatch({ type: "name", payload: e.target.value })}
            />
            <input
                type="number"
                value={state.age}
                placeholder="Enter Age:"
                className="input-field"
                onChange={(e) => dispatch({ type: "age", payload: e.target.value })}
            />
            <input
                type="email"
                value={state.email}
                placeholder="Enter Email:"
                className="input-field"
                onChange={(e) => dispatch({ type: "email", payload: e.target.value })}
            />
            <button className="btn" onClick={updateUserData}>Update User</button>
        </div>
    )
}

export default Page
