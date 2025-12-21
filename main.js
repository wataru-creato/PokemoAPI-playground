
let offset=0;
let add=12;

let generationSpeciesList=[];
let displayPokemonList=[];
let mode="all";

async function loadPokemon(){
    if(mode === "search") return; 
    if(mode==="all"){
     const listRes=await fetch(`https://pokeapi.co/api/v2/pokemon?offset=${offset}&limit=12`);
     const data=await listRes.json();
    
     for(const pokemon of data.results){

        const res = await fetch(pokemon.url);
        const detail = await res.json();

    
        const speciesRes = await fetch(detail.species.url);
        const species = await speciesRes.json();
        const jaName = species.names.find(n => n.language.name === "ja").name;

        const JaTypes=[];
        for(const t of detail.types){
            const typeRes=await fetch(t.type.url);
            const typeDetail=await typeRes.json();
            const JaTypeName=typeDetail.names.find(n=>n.language.name==="ja").name;
            JaTypes.push(JaTypeName);
        }

        displayPokemonList.push({
            id:detail.id,
            name:detail.name,
            jaName:jaName,
            image:detail.sprites.front_default,
            url:species.url,
            types: JaTypes,
            height: detail.height,
            weight: detail.weight,
            stats: detail.stats.map(s => ({ name: s.stat.name, value: s.base_stat }))
        });
        
     }
      offset+=add;
      document.getElementById("pokemonList").innerHTML = "";
      displayPokemon(displayPokemonList);
     }

     if(mode==="generation"){
        const offsetSelect=generationSpeciesList.slice(offset,offset+add);
        const newList=[];

        for(const sp of offsetSelect){
        const speciesRes=await fetch(sp.url)
        const species=await speciesRes.json();
        const pokemonURL = species.varieties[0].pokemon.url;//デフォルトの姿を読み込むために[0]を使用する
        
        const detailRes=await fetch(pokemonURL);
        const detail =await detailRes.json();
        const jaName = species.names.find(n => n.language.name === "ja").name;
        

        const JaTypes=[];
        for(const t of detail.types){
            const typeDetailRes=await fetch(t.type.url)
            const typeDetail=await typeDetailRes.json();
            const JaTypeName=typeDetail.names.find(n=>n.language.name==="ja").name;
            JaTypes.push(JaTypeName);
        }
        
         newList.push({
            id:detail.id,
            name:detail.name,
            jaName:jaName,
            image:detail.sprites.front_default,
            url:species.url,
            types: JaTypes,
            height:detail.height,
            weight:detail.weight,
            stats:detail.stats.map(s=>({name:s.stat.name,value:s.base_stat}))
        });
        newList.forEach((sp,idx)=>{
        const card=document.createElement("div");
        card.className="pokemon-card";
        card.dataset.index=idx;//配列の何番目かをみるためのもの
        card.addEventListener("click",()=>detailInfo(sp));
        card.innerHTML=`
                    <h2>${jaName}</h2>
                    <img src="${detail.sprites.front_default}" alt="${jaName.name}">
                    <p>タイプ：${JaTypes.join(",")}</p>`;

        document.getElementById("pokemonList").appendChild(card);
        });
        }
        offset+=add;

        displayPokemonList.push(...newList);
        document.getElementById("pokemonList").innerHTML = "";
        displayPokemon(newList);
     }
    

}

async function Select(){
    const gene=document.getElementById("generation-select").value;

    if(gene===""){
        mode="all";
         offset=0;
         document.getElementById("pokemonList").innerHTML="";
         displayPokemonList = [];
         loadPokemon();
        return;

    }else{
        mode="generation";
        offset=0;
        document.getElementById("pokemonList").innerHTML="";
        displayPokemonList = [];
        const res=await fetch(`https://pokeapi.co/api/v2/generation/${gene}/`);
    

    const data=await res.json();
    generationSpeciesList=data.pokemon_species;
    generationSpeciesList.sort((a, b) => {
        const idA = Number(a.url.match(/(\d+)\/$/)[1]);
        const idB = Number(b.url.match(/(\d+)\/$/)[1]);
        return idA - idB;
        });
    
    loadPokemon();
    
    }
   
}

function searchStart(){

    mode="all";
    console.log("search start!!");
    console.log("displayPokemonList", displayPokemonList);
    console.log("word", document.getElementById("searchWord").value);

    const word=document.getElementById("searchWord").value;
    document.getElementById("pokemonList").innerHTML = "";

     if(word === ""){
        mode = "all";
        document.getElementById("pokemonList").innerHTML = "";
        displayPokemon(displayPokemonList);
        return;
    }


    const search=displayPokemonList.filter(sp=>sp.jaName.startsWith(word));
    displayPokemon(search);

    console.log(
        "検索対象",displayPokemonList,
  displayPokemonList.map(sp => ({
    name: sp.name,
    jaName: sp.jaName
  }))
  
);
}

async function displayPokemon(list){
        
        list.forEach((sp,idx)=>{
        const card=document.createElement("div");
        card.className="pokemon-card";
        card.dataset.index=idx;
        card.addEventListener("click",()=>detailInfo(sp));
        card.innerHTML=`
                    <div class="card-inner">
                    <h2>${sp.jaName}</h2>
                    <img src="${sp.image}" alt="${sp.jaName}">
                    <p>タイプ：${sp.types.join(",")}</p>
                    </div>`;

        document.getElementById("pokemonList").appendChild(card);

            });
        
}

const statJP={
    hp:"HP",
    attack:"こうげき",
    defense:"ぼうぎょ",
    "special-attack":"とくこう",
    "special-defense":"とくぼう",
    speed:"すばやさ"
};

function detailInfo(pokemon){
    console.log("detailInfo呼ばれた", pokemon);
    currentPokemonId=pokemon.id;
     
    document.getElementById("detailInfo").innerHTML=
    `<div class="rounded-2xl shadow-xl p-8">
    <h2 class="font-bold text-3xl">${pokemon.jaName}</h2>
    <img src="${pokemon.image}"
    alt="${pokemon.jaName}" class="w-full">
    <p>タイプ:${pokemon.types.join(",")}</p>
    <p>高さ:${pokemon.height/10}m</p>
    <p>重さ:${pokemon.weight/10}kg</p>
    <p>種族値:<br> ${pokemon.stats.map(s => statJP[s.name] + ":" + s.value).join("<br>")}</p>
    </div>`
    document.getElementById("pokemonInfo").classList.remove("hidden");
    document.getElementById("pokemonList").classList.add(
        "opacity-30",
        "pointer-events-none"
    );
    

    console.log("表示できていますよ");
    console.log(displayPokemonList);

}

function hidenbutton(){
    document.getElementById("pokemonInfo").classList.add("hidden");
    console.log("clickしました,けす");
    console.log("結果",pokemonInfo);
    document.getElementById("pokemonList").classList.remove(
         "opacity-30",
        "pointer-events-none"
    );
}

function favoritesMode(pokemonID){
    console.log("お気に入りモード成功");
    document.getElementById("favorites").addEventListener("click",async()=>{

        const res=await fetch("main.php",{
            method:"POST",
            headers:{"Content-Type":"application/json"},
            body:JSON.stringify({
                pokemon_id:pokemonID
            }),
            credentials: "same-origin"
        });
        console.log("現在の状態",favoritesMode);
        const data=await res.json();
        console.log(data);

        if(data.status==="success"){
            console.log("お気に入り登録に成功しました");
        }else{
            console.log("お気に入り登録に失敗しました");
        }
    });
}

function favoritesBtnUpDate(like){
    const btn= document.getElementById("favorites");
    btn.textContent= like ? "★ お気に入り" : "☆ お気に入り";
}

let currentPokemonId=null;
function changefavorite(){
    // console.log("changefavo呼ばれた");
    if(!currentPokemonId)return;
    fetch("main.php",{
            method:"POST",
            credentials: "same-origin", 
            headers:{"Content-Type":"application/json"},
            body:JSON.stringify({
                pokemon_id:currentPokemonId
            }),
            })
            .then(res=>res.json())
            .then(data=>{
                favoritesBtnUpDate(data.favorite);
            })
            .catch(err=>{
                console.error(err);
            });
    
}

console.log("結果",displayPokemonList);
console.log("offset", offset);
console.log("mode", mode);

document.getElementById("loadMore").addEventListener("click", ()=>{
    if(mode === "search") return;
    loadPokemon();
});


document.getElementById("generation-select").addEventListener("change",Select);

loadPokemon();

document.getElementById("close").addEventListener("click", hidenbutton);

 document.getElementById("favorites").addEventListener("click",changefavorite);

document.getElementById("searchWord").addEventListener("input", searchStart);



