import React from 'react'
import { MdDelete } from "react-icons/md";

const DeleteBtn = () => {
    return (
        <button>
            <MdDelete className='text-red-400' />
        </button>
    )
}

export default DeleteBtn