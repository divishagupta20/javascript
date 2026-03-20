const student = {
    name:"divisha",
    age: 78,
    printmarks: () =>{
        console.log(this.age);
    }
};


//special property of object is prototype(reference to object) that has variours method;


let emp = {
    taxrate : 50,
    caltax1(){
      console.log(this.taxrate);
    }
};


let karan = {
    salary : 5000
};

karan.__proto__ = emp;
console.log(karan.caltax1());


let arjun = {
    caltax1(){
        console.log("your tax is 20%");//overridden
    },
    caltax2(){
        console.log(33);
    }
}

arjun.__proto__ = emp;
console.log(arjun.caltax1())


class car {
    constructor(color){
        console.log("i initialize the object and made by default if not made manually")
        console.log(this.color)
        this.color = color;
        console.log(this.color)
    }
    start(){
        console.log("start");
    }//commas are not used for seperation in classes
    end(){
        console.log("end");
    }

    setbrand(brand){
       this.brand = brand;
    }
}


let fortuner = new car("blue");//object
fortuner.brand = "toyota";
console.log(fortuner.brand);
fortuner.setbrand("hello");
console.log(fortuner.brand);

fortuner.milage = 10;
console.log(fortuner.milage);

class parent{
    constructor(x,name){
        console.log("enter parent")
        console.log("i am the parent of :",x)
        this.species =name;
        console.log("exit parent")
    }
   hello(){
    console.log("i will be inherited");
   }

   over(){
    console.log("jygjy");
   }
    eat(){
        console.log("i want to eat something");
    }
} 


class child extends parent{
    constructor(n,name){
        console.log("enter child")//chile->parent
        super(n,name);//parent class is called before child class in constructor
        console.log("i am the child class")
         console.log("exit child")
    }
   
    over(){
        console.log("i will override");
    }

    eaten(){
        super.eat();
    }
}

let obj = new child("obj","molly");
console.log(typeof obj);
obj.hello();
obj.over();
console.log(obj.species);
obj.eaten();
obj.eat();




let a = 10;
let b = 20;

console.log(a+b);

try{
console.log(a+c);
} catch(err){
    console.log(err);
}

console.log(a+b);