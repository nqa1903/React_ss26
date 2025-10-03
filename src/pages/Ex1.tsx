import React from 'react'
import { useParams } from 'react-router-dom'

export default function Ex1() {
    const {id} = useParams<string>();
  return (
    <div>
        <p>Id nhan duoc tu RUL : {id}</p>
    </div>
  )
}
