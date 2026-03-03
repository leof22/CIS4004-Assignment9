async function fetchData(){
    
    //Grab the Name Entered by User, Converting it to Lowercase
   const pokemonName = document.getElementById("pokemonName").value.toLowerCase(); 

   //Data from PokeAPI
   const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`);

   try{

        if(response.ok){
            const data = await response.json();

            //Grabbing Sprite From API to Display on Page
            const spriteUrl = data.sprites.front_default;
            const pokemonImage = document.getElementById("pokemonSprite").src = spriteUrl;
            
            //Grabbing Cry From API to Play on Page
            const pokemonCry = data.cries.latest;
            document.getElementById("pokemonCryAudio").src = pokemonCry;

            //Grabbing Move Data from the PokeAPI
            const pokemonMoves = data.moves;

            //Creating an Array For Pokemon Moves
            const moveList= [
            document.getElementById("moveList1"),
            document.getElementById("moveList2"),
            document.getElementById("moveList3"),
            document.getElementById("moveList4"),
            ];

            //Clears the previous move list 
            moveList.forEach(list => {
                list.innerHTML = "<option value=\"defaultOption\" selected disabled> --Select a Move--</option>";
            });

            //Loops through the PokeAPI Move Data 
            pokemonMoves.forEach(moveArray => {
                const moveName = moveArray.move.name;
                
                //Adds the move names to the dropdown list
                moveList.forEach(list => {
                    const moveElement = document.createElement("option");
                    moveElement.textContent = moveName;
                    list.appendChild(moveElement);
                });
            });

            
        }

        //Error Handling for Invlaid Pokemon Name
        else{
            alert("Pokemon not found. Please check the name and try again.");
        }
   }
   catch(error) {
        console.error("Error fetching data:", error);
   }


}

function addToTeam(){
    
    const teamList = document.getElementById("teamList");

    //Grabbing Pokemon Name, Sprite, and Move List - While Appending it to the page
    const pokemonName = document.getElementById("pokemonName").value.toLowerCase();
    
    const pokemonSprite = document.createElement("img");
    pokemonSprite.src = document.getElementById("pokemonSprite").src;

    teamList.appendChild(pokemonSprite);
    
    const selectedMove1 = document.getElementById("moveList1").value;
    const selectedMove2 = document.getElementById("moveList2").value;
    const selectedMove3 = document.getElementById("moveList3").value;
    const selectedMove4 = document.getElementById("moveList4").value;
    
    //Creating a List For the Users prefered pokemon along with their moves
    const teamMember = document.createElement("li");
    
    teamMember.textContent = 
    `Moves: ${selectedMove1}, ${selectedMove2}, 
    ${selectedMove3}, ${selectedMove4}`;
    
    teamList.appendChild(teamMember);
}