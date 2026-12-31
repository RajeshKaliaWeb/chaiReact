import React from 'react'
import { useParams } from 'react-router'

function User() {
    const { id } = useParams();
    return (
        <>
        <div className='p-6 text-center'>User Id: {id}</div>
        </>
    )
}

export default User