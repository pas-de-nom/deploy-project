let body = document.querySelector("body");
let compte = document.querySelector(".score");
let bot = document.querySelector(".bot");
let box_game = document.querySelector(".box_game");

// compteur du score du player
let score = 0;
let best_value = 0;

//timer
let timer = document.getElementById("timer")
let hour = document.querySelector(".heur");
let seconde = document.querySelector(".seconde");
let play = document.querySelector(".play");

//best score... pas au point
let best_score = document.querySelector(".best_score");
console.log(best_score);



// test maintenir le bot dans la box game
bot.style.position = 'absolute';
bot.style.top = "130px"; // min 130 et max 470
bot.style.left = "23pc"; // min 23 et max 59


// function charger des valeur des score et mov du bot
function Bot_fonction (){
    score++
        compte.innerHTML =`score : ${score}`
    
        if (score > best_value){
            best_value = score;
            best_score.innerHTML = `${best_value}`;        
        };
    
    /*changement aleatoire de la position du player */
        //axe des ordeonnees
        let y = Math.floor(Math.random()*430);
    
        //axe des abcises
        let x = Math.floor(Math.random()*37.8);
    
        while (y >= 470 || y <= 130 ) {
            y = Math.floor(Math.random()*420);
        }
        while (x < 23 || x > 59) {
            x = Math.floor(Math.random()*59);
        }
    
        bot.style.position = 'absolute';
        bot.style.top = "0px";
        bot.style.top =+ y +"px"
      
        bot.style.left = "0pc";
        bot.style.left =+ x + "pc"
    
    
        // conditionnel de win 
        switch (score) {
            case 5:
                bot.style.background = "red";
                box_game.style.background = 'rgb(90, 3, 3)';
                break;
            case 10:
                bot.style.background = "yellow";
                box_game.style.background = 'rgb(109, 116, 15)';
                break;
            case 30:
                bot.style.background = "green";
                box_game.style.background = "rgb(5, 63, 0)";
                break;
            case 45:
                bot.style.background = "lightblue";
                box_game.style.background = "rgb(0, 27, 36)";
                break;
            case 50:
                body.innerHTML = `
        <div class="End_game">
            <h1>congratulation</h1>
            <p>your score is : ${score}</p>
        </div>
            `; 
                break; 
        }
}

//play.... / move player (bot)
play.addEventListener("click", ()=>{
    let timOut = setInterval(()=> {
    //deplacement du bot
    bot.addEventListener("click", Bot_fonction);

    seconde.textContent--;
    parseInt(seconde.textContent)

    if (seconde.textContent < 0) {
        seconde.textContent = '59'
        // apres l'ecoulement de 59 seconde
        hour.textContent--
        hour.innerHTML =`0${hour.textContent}`
    }

    if (seconde.textContent < 10 && hour.textContent < 10) {
        seconde.innerHTML =`0${seconde.textContent}`;
    }


    if (hour.textContent == 0 && seconde.textContent == 0) {

        // mov du bot stopper a la fin de la partie
        bot.removeEventListener("click", Bot_fonction)
        if ( score < 50) {
                    // Créer un élément et l'ajouter au DOM

                    let game_over_time = setInterval(()=>{
                        const message = document.createElement("div");
                        message.textContent = "Game Over !";
                        message.style.position = "fixed";
                        message.style.top = "42%";
                        message.style.left = "50%";
                        message.style.width = "300px"
                        message.style.transform = "translate(-50%, -50%)";
                        message.style.backgroundColor = "red";
                        message.style.padding = "170px";
                        message.style.color = "white";
                        message.style.fontSize = "45px";

document.body.appendChild(message);
setTimeout(() => {
    message.remove();
    clearInterval(game_over_time);
}, 2000);

        })

            
        }

// Désactive le clic sur bot a la fin du timer

// Retirer après 3 secondes
    setTimeout(() => {}, 2000);
        clearInterval(timOut);    
        }
    }, 1000);
});

// recommencer une partie apres un game over
let replay = document.querySelector(".replay");

replay.addEventListener("click", ()=>{

    bot.style.position = 'absolute';
    bot.style.top = "65px";
    bot.style.left = "0.7pc";

    score = 0;
    compte.innerHTML =`score: ${score}`;

    hour.innerHTML = `01`
    seconde.innerHTML = `00`    
});

//thanks 