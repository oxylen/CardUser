import { useState } from 'react'
import "./Like.css";

function Like(){
    const [like, setLike] = useState(67)

    function handleClick(event){
        event.target.classList.toggle('like')
        if(event.target.classList.contains('like')){
            setLike(like+1)
        } else{
            setLike(like-1)
        }
    }

    return(
        <div>
            <div className="liked" onClick={event => handleClick(event)}></div>
            {like} likes
        </div>
    )
}

export default Like;