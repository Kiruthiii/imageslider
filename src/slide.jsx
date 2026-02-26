import {useState} from "react"
function Slider(){
    const images=[
        "https://picsum.photos/id/1015/600/300",
        "https://picsum.photos/id/1016/600/300",
        "https://picsum.photos/id/1018/600/300"
    ]
    const[index,setIndex]=useState(0)
    const next=()=>{
        if(index===images.length-1){
            setIndex(0)
        }
        else{
            setIndex(index+1)
        }
    }
    const prev=()=>{
        if(index===0){
            setIndex(images.length-1)
        }
        else{
            setIndex(index-1)
        }
    }
    return(
        <div>
            <h1>Image Slider</h1>
            <img src={images[index]} alt="slide" />
            <button onClick={prev}>prev</button>
            <button onClick={next}>next</button>
        </div>
    )
}
export default Slider;