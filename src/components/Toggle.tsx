import React, { useState } from 'react'

export default function Toggle() {
    const [isShow,setIsShow] = useState<boolean>(false)

    const handleClick = () => {
        setIsShow(true)
    }
  return (
    <div>
        <button onClick={handleClick}>Toggle</button>
        {isShow && 
        <div>Tiêu đề văn bản</div>
        }
    </div>
  )
}
