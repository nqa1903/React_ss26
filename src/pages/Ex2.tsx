import React from 'react'
import { useParams } from 'react-router-dom'

export default function Ex2() {
    const {name} = useParams<string>();
  return (
    <div>
        Giá trị tên nhận được trên url : {name}        
    </div>
  )
}
