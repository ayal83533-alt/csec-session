const students =[
    { name:"Hana",score:90,track:"Frontend"},
    { name:"Dawit",score:72,track:"Backend"},
    { name:"Sara",score:85,track:"Frontend"},
    { name:"Samuel",score:58,track:"Backend"}
]

function calculateGrade(score){
    if(score >= 90){
        return "A"
    }else if(score >= 80 && score <= 89){
        return "B"
    }else if(score >= 70 && score <= 79){
        return "C"
    }else{
        return "F"
    }
}
console.log(calculateGrade(85));



function filterScore(filterstudents,score){
   const filterstudent = filterstudents.filter(s => s.score > score);
   return filterstudent;

}

console.log(filterScore(students,80));

function averageScore(scores){
    const allscores = scores.map(scores => scores.score);
    const maxScore = Math.max(...allscores);
    const minScore = Math.min(...allscores);
    let Totalscore = 0
    scores.forEach(element => {
        Totalscore += element.score;
        
    });
    let averagescore = 0
    let totalstudents = scores.length;

    averagescore = Number((Totalscore / totalstudents).toFixed(2))

    return{
        total:totalstudents ,
        average:averagescore,
        max:maxScore,
        min:minScore
    }
    /*
    console.log(averagescore);
    console.log(maxScore);
    console.log(minScore);
    */
}
averageScore(students);

function searchByName(student,name){
    const getName = student.filter(s => s.name.toLowerCase().includes(name.toLowerCase()))
    return getName;
}
console.log(searchByName(students,"sam"));


function getsummary(list){
    return averageScore(list);
}

console.log(getsummary(students));
