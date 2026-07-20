import DeleteUser from "@/util/DeleteUser";
import Link from "next/link";

async function getUsers() {
    const userData = await fetch("http://localhost:3000/api/users");
    return await userData.json();
}

const page = async () => {
    const users = await getUsers();
    return (<>
        <h1>users page</h1>
        <table style={{ border: "1px solid black", width: "100%", textAlign: "center" }}>
            <tr style={{ background: "#ccc" }}>
                <th>Name</th>
                <th>Age</th>
                <th>Email</th>
                <th>Action</th>
            </tr>
            {users.data.map(user => {
                return <tr><td><Link href={`/users/${user.id}`}>{user.name}</Link></td><td>{user.age}</td><td>{user.email}</td><td><Link href={`/users/${user.id}/update`}>Update</Link> &nbsp; <DeleteUser id={user.id} /> </td></tr>
            })}
        </table>
    </>

    )
}

export default page