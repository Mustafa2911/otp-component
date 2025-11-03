import { useEffect, useState } from 'react';
import SingleInput from './SingleInput';

export default function OtpComponent(props:{count:number}) {
    const {count} = props;
    const [index,setIndex]=useState(0);
    const [otpValues,setOtpValues]=useState<string[]>(Array(count).fill(""));

    const onChangeInput=(index:number,value:string)=>{
        console.log("change on index:",index," value:",value);
        if(value.length >=1 && value.match(/^[0-9]+$/)===null){
            return;
        }
        setOtpValues((otpValues)=>{
            const newOtpValues=[...otpValues];
            newOtpValues[index]=value.slice(-1);
            return newOtpValues;
        })
        if(value.length>=1 && index < count - 1){
            setIndex((index)=>index+1);
        }else if (value.length==0 && index > 0){
            setIndex((index)=>index-1);
        }
    }
    const onFocus=(index:number)=>{
        console.log("focus on index:",index);
        setIndex(index);
    }
    const onPaste=(e:React.ClipboardEvent<HTMLInputElement>)=>{
        e.preventDefault();
        const pasteData=e.clipboardData.getData('Text');
        const pasteValues=pasteData.split('');
        setOtpValues(pasteValues.slice(0,count));
        if(pasteValues.length < count){
            setIndex(pasteValues.length);
        }else{
            setIndex(count - 1);
        }
    }

    useEffect(()=>{
        console.log("Current OTP Values:",otpValues.join(''));
    },[otpValues])

    const inputs=[];
    for(let i=0;i<count;i++){
        inputs.push(<SingleInput key={i} index={i} active={index} onFocus={onFocus} onPaste={onPaste} onChangeInput={onChangeInput} otpValues={otpValues[i]}/>)
    }

    const checkOtpFilled=otpValues.every((val)=>val !=="");
  return (
    <>
   { inputs && inputs.map((input)=>{
        return input; 
    })}
    <button disabled={!checkOtpFilled} onClick={()=>alert(`your otp is ${otpValues.join('')}`)}> Check otp</button>
    <button onClick={()=>{
        setIndex(0);
        setOtpValues(Array(count).fill(""));
    }}> Clear otp</button>
    </>
  )
}
