let bowling = {
    giocatori: [
        {name: "Livio", scores: []},
        {name: "Paola", scores: []},
        {name: "Filippo", scores: []},
        {name: "Giuseppe", scores: []}
    ],
    
    punteggi: function(){
        for(let i = 1; i <= 10; i++){
            this.giocatori.forEach((giocatore)=>giocatore.scores.push(Math.floor(Math.random() * (10 - 1 + 1) + 1)))
        }
    },
    punteggio_finale: function(){
        this.giocatori.forEach((giocatore)=>giocatore.final_score = giocatore.scores.reduce((acc, n)=>acc + n))
    },
    decrescente: function(){
        this.giocatori.sort((a, b)=>b.final_score - a.final_score)
    },
    vincitore: function(){
        let winner = this.giocatori[0];
        console.log(`Il vincitore è ${winner.name} con ${winner.final_score} punti`);
    },
    nuovo_giocatore: function(){
        this.giocatori.push({name: "Riccardo", scores:[]})
        for(let i = 1; i <= 10; i++){
            let newMember = this.giocatori.find(giocatore=>giocatore.name == "Riccardo")
            newMember.scores.push(Math.floor(Math.random() * (10 - 1 + 1) + 1));
            newMember.final_score = newMember.scores.reduce((acc, n)=> acc + n)
        }
    }
}

bowling.punteggi();

bowling.punteggio_finale();

bowling.nuovo_giocatore();

bowling.decrescente();

bowling.vincitore();

console.log(bowling.giocatori);


