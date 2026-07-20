'use client'
import { useState } from "react"

const page = () => {
    const [file, setFile] = useState()
    const onSubmit = async (e) => {
        e.preventDefault()
        console.log(file)
        const formData = new FormData();
        formData.set("file", file);
        let result = await fetch('/api/upload', {
            method: "POST",
            body: formData
        });
        result = await result.json()
        if (result.success) {
            alert("File uploaded")
        }
    }
    return (<div>
        <h1>Upload a Image</h1>
        <form onSubmit={onSubmit}>
            <input type="file" name="file" onChange={(e) => setFile(e.target.files[0])} />
            <button type="submit">Upload Image</button>
        </form>
    </div>)
}

export default page