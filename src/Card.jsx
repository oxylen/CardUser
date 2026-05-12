import "./Card.css";
import Like from "./Like"

function Card({user}){
    
    function onMouseOver(event,classname){
    event.currentTarget.classList.add(classname);
    }

    function onMouseLeave(event,classname){
    event.currentTarget.classList.remove(classname);
    }
    return (
        <article className={"card "+user.sexe}
            onMouseOver={event => onMouseOver(event,"border")} 
            onMouseLeave={event => onMouseLeave(event,"border")}>
            <img src={user.image} alt="image de profil"
                onMouseOver={(event)=>event.stopPropagation()}
                onMouseLeave={(event)=>event.stopPropagation()}
            />
            <h2 onMouseOver={(event)=>event.stopPropagation()}
                onMouseLeave={(event)=>event.stopPropagation()}
            >{user.pseudo}</h2>
            <h3 onMouseOver={(event)=>event.stopPropagation()}
                onMouseLeave={(event)=>event.stopPropagation()}
            >{user.email}</h3>
            <p onMouseOver={(event)=>event.stopPropagation()}
                onMouseLeave={(event)=>event.stopPropagation()}
            >{user.description}</p>
            <Like />
        </article>
    )
}

export default Card;