import "./Card.css";

function Card({user}){
    
    function onMouseOver(event,classname){
    event.target.classList.add(classname);
    }

    function onMouseLeave(event,classname){
    event.target.classList.remove(classname);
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
        </article>
    )
}

export default Card;