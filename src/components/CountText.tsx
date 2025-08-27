import React, {  useState } from 'react'
export default function CountText() {
    const [input,setInput] = useState("");

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setInput(e.target.value)
    }
  return (
    <div>
        <input value={input} type="text" placeholder='Nhập nội dung' onChange={handleChange} />
        <div>Số lượng kí tự trong  đoạn text: {input.length}</div>
    </div>
  )
}
