'use client'
const DeleteUser = ({ id }) => {
    const DeleteUser = async () => {
        await fetch("/api/users/" + id, {
            method: "DELETE",
        })
    }

    return (
        <div>
            <button onClick={DeleteUser}>Delete User</button>
        </div>
    )
}

export default DeleteUser