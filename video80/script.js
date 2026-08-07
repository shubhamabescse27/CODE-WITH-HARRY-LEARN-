// let obj = {
//     a: 1,
//     b: "Harry"
// }
// console.log(obj)
// let animal = {
//     eats: true
// };
// let rabbit = {
//     jumps: true
// };
// rabbit.__proto__ = animal;
class Animal{
    constructor(){
        console.log("Object is created...")
    }
    eats(){
        console.log("Kha raha hu")
    }
    jumps(){
        console.log("Kood raha hoon")
    }
}
class Lion extends Animal {
    constructor(name){
        super(name)
       
        console.log("object is created and he is a lion..")

    }

}
let a = new Animal("Bunny");
console.log(a)

let l = new Lion("Shera")
console.log(l)
