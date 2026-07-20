const page = async ({ params }) => {
    const { userid } = await params;
    let userData = {};
    if (userid) {
        const userDetails = await fetch(`http://localhost:3000/api/users/${userid}`)
        userData = await userDetails.json();
    }
    return (
        <>
            <h1>users Details</h1>
            {userData.data[0] && (
                <div>
                    <p>Name: {userData.data[0].name}</p>
                    <p>Email: {userData.data[0].email}</p>
                </div>
            )}
        </>
    )
}

export default page;