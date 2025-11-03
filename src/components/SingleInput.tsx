import { useEffect, useRef } from "react"

export default function SingleInput(props:{index:number,otpValues:string,active:number,onPaste:(e:React.ClipboardEvent<HTMLInputElement>)=>void,onFocus:(index:number)=>void,onChangeInput:(index:number,value:string)=>void}) {
    const {index,onChangeInput,active,onFocus,otpValues,onPaste}=props
    const inputref=useRef(null);
    useEffect(()=>{
        if(active===index && inputref && inputref.current){
            (inputref.current as HTMLInputElement).focus();
        }
    },[active])
  return (
  <>
  <input type="text" value={otpValues} onPaste={onPaste} ref={inputref} onFocus={()=>onFocus(index)} onChange={(e)=>onChangeInput(index,e.target.value)} style={{width:"40px",height:"40px",fontSize:"24px",textAlign:"center",marginRight:"8px"}}/>
  </>
  )
}
