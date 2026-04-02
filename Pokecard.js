function Pokecard(props) {
    const pokePicture = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${props.id}.png`;

    return (
        <div className="pokecard">
            <h3 className="pokecard-name">{props.name}</h3>

            <img 
                className="pokecard-image"
                src={pokePicture} 
            />

            <div className="pokecard-data">
                <p>Type: {props.type}</p>
                <p>XP: {props.base_experience}</p>
            </div>
        </div>
    );
}