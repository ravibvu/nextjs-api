import React from 'react'

export default async function page({ params }) {
    const { userid } = await params

    return (
        <div>
            <h1>Update user page</h1>
            <p>User ID: {userid}</p>
        </div>
    )
}
