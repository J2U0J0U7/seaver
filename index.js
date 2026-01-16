  const xhr = new XMLHttpRequest();

        xhr.onload = function(){
            if(xhr.status === 200){
                const data = JSON.parse(xhr.responseText);
                const container = document.getElementById("cards");
                const players = data.players;
                 const card = document.createElement("div");

                 players.forEach(player =>{
                    const card;
                 })
               
                let statsHtml = "";
                let teamsHTML = "";
                let awardsHTML = "";

            for(let team=0; team<player.teams.length; team++)

                

        };
    }
        xhr.open("GET", "player.json");
        xhr.send();