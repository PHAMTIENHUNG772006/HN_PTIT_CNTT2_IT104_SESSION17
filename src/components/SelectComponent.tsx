import React, { useState } from 'react'

export default function SelectComponent() {
    const [town, setTown] = useState("");

    const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setTown(e.target.value)
    }
  return (
    <div>
        <div>Thành phố: {town}</div>
        <select onChange={handleChange}>
            <option value="Hà Nội">Hà Nội</option>
            <option value="Hà Nam">Hà Nam</option>
            <option value="Hà Giang">Hà Giang</option>
            <option value="Hà Tĩnh">Hà Tĩnh</option>
        </select>
    </div>
  )
}
