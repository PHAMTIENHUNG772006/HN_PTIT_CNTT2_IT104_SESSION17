import React, { useState } from 'react'

export default function ChangeColor() {
    const [color, setColor] = useState("black")
    const handleClick = () => {
        setColor("red")
    }
  return (
    <div>
        <div style={{color}}>Thay đổi màu thẻ</div>
        <button onClick={handleClick} >Change Color</button>
    </div>
  )
}
