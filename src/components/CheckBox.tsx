import React, { useState } from 'react'
export default function CheckBox() {
    const [input,setInput] = useState<string[]>([]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value
        setInput((prev) => [...prev,value])
    }
  return (
    <div>
        <div>Sở thích: [ {input.map((element,index) => (
            <span key={index}>"{element}",</span>
        ))}]</div>
       <div>
         <input value="Đi chơi" type="checkbox"  onChange={handleChange} />
         <label htmlFor="">Đi chơi</label>
       </div>
       <div>
         <input value="Coder" type="checkbox"  onChange={handleChange} />
         <label htmlFor="">Coder</label>
       </div>
       <div>
         <input value="Xem code" type="checkbox"  onChange={handleChange} />
         <label htmlFor="">Xem code</label>
       </div>
       <div>
         <input value="Mơ Code" type="checkbox"  onChange={handleChange} />
         <label htmlFor="">Mơ Code</label>
       </div>
    </div>
  )
}