import React, { useState } from 'react'
import { useSearchParams } from 'react-router-dom'

export default function Ex3() {
    const [searchParams , setSearchParams] = useSearchParams();
    const [inputValue , setInputValue] = useState("");

    const studentName = searchParams.get("studentName") || "";

    const handleClick = (e:React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        if(inputValue.trim()){
            setSearchParams({studentName : inputValue});
        }
    }
  return (
    <div>
        <input type="text" placeholder='nhap tu khoa tim kiem' value={inputValue} onChange={(e) => setInputValue(e.target.value)}/>
        <button onClick={handleClick}>Tim kiem</button>
        <p>Ban dang tim hoc sinh : {studentName}</p>
    </div>
  )
}
