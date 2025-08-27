import React, { useEffect, useState } from 'react'

export default function Exercise01() {
    const [name, setName] = useState("")
    useEffect(() => {
       setName( "Nguyễn Văn A");
    })
  return (
    <div>
        Họ và tên : {name}
    </div>
  )
}
