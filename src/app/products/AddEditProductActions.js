'use client'

import { useRouter } from "next/navigation"

const AddEditProductActions = ({ productId }) => {
    const route = useRouter()

    const updateProduct = () => {
        route.push(`/products/${productId}`)
    }
    const deleteProduct = async () => {
        const userInput = confirm("Are you sure");
        if (userInput) {
            try {
                let result = await fetch(`/api/products/${productId}`, {
                    method: "DELETE"
                });
                result = await result.json()
                if (result.success) {
                    route.push("/products");
                }

            } catch (e) {
                console.log(e)
            }
        }
    }
    return (
        <div>
            <span><button onClick={updateProduct}>Edit</button></span> &nbsp;
            <span><button onClick={deleteProduct}>Delete</button></span>
        </div>
    )
}

export default AddEditProductActions