import Link from "next/link";
import AddEditProductActions from "./AddEditProductActions";

const getProducts = async () => {
    let data = await fetch("http://localhost:3000/api/products", { cache: "no-cache" });
    data = await data.json();
    if (data.success) {
        return data.result
    } else {
        return { success: false }
    }
}

const page = async () => {
    const productLists = await getProducts();
    return (<div style={{ display: "flex", flexDirection: "column", textAlign: "center", justifyContent: "center", alignItems: "center" }}><h1>Products list page</h1>
        <Link href="/">Back</Link>
        <table width={"100%"} border={1}>
            <thead>
                <tr><th>Name</th><th>Price</th><th>Color</th><th>Company</th><th>Category</th><th>Action</th></tr>
            </thead>
            <tbody>
                {productLists.map(product => {
                    return (
                        <tr key={product._id}>
                            <td>{product.name}</td>
                            <td>{product.price}</td>
                            <td>{product.color}</td>
                            <td>{product.company}</td>
                            <td>{product.category}</td>
                            <td><AddEditProductActions productId={product._id} /></td>
                        </tr>
                    )
                })}
            </tbody>
        </table>
    </div>)
}

export default page