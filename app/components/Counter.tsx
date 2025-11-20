// "use client" 지시어는 이 컴포넌트가 클라이언트 측에서 렌더링되어야 함을 나타냅니다. pge.tsx에서 관리
import { useState } from "react"

export default function Counter() {
    // useState
    // tyoeScript
    const [count, setCount] = useState<number>(0); // 기존값은 0, count를 변수로 설정

    return (
        <div>
            <h1 className="text-2xl m-2">{count}</h1>
            <button className="px-4 py-2 mr-3 bg-blue-500 text-white rounded hover:bg-blue-700"
                onClick={()=>{setCount(count+1)}}
                >+</button>
            <button className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-700"
                onClick={()=>{setCount(count-1)}}
                >-</button>
        </div>
    )
}