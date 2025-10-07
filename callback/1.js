var letter =['a','m','a','r','a']
var r = letter.reduce(function(acc,curr){
    if(acc[curr]){
        acc[curr]+=1
    }
    else{
        acc[curr]=1
    }
    return acc
},{})
// var name ="rana outer"
// const user2={
//     name:"rana",
//     printname:()=> this.name

// }// this go to the window scope 
var name ="rana outer"
const user2={
    name: "rana",
    printname:()=> user2.name

}// that returns the inner scope here

