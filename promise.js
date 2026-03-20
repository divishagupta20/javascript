//promises-solves callback hell//objet in js--eventual completion


//has pending resolved and reject state;
let prom = new Promise((resolve,reject)=>{
    console.log("i am a promise");
    resolve("success");//if we will not write resolve or reject then is is pending
    //reject("error");
})

console.log(prom);


function data(id,nextdata){
    return new Promise((resolve,reject)=>{
     setTimeout(()=>{
        console.log(id);
        resolve("success");
        if(nextdata){
          nextdata();
        }
     },5000)
    })
}

let p = data(123,()=>{
    data(246)
});//first this will be pending but after 5 min when result will come it will success
console.log(p);
console.log(p);

p.then((res)=>{
    console.log("done donnaa donee",res);
})


function er(val,fun){
     return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            console.log(val);
            reject("error occured");
            if(fun){
                fun();
            }
        },3000)
     })
}

let pr = er(8987);
console.log(pr);

pr.catch((err)=>{
    console.log("sorry guyzzzz.",err)
})

//promise chain

function async1(id1){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            console.log(id1);
            resolve("success1");
        },1000)
    })
}

function async2(id2){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            console.log(id2);
            resolve("success2");
        },1000)
    })
}

console.log("fetching data1....")
let p1 = async1(123);

p1.then((res)=>{
    console.log(res);
    console.log("fetching data2....")
    let p2 = async2(5476);
    p2.then((res)=>{
        console.log(res);
    })
})


function prob(dataid){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
        console.log(dataid);
        resolve("doneee")
    },2000)
})
}

// let pro = prob(12548033);
// pro.then((res)=>{
//     console.log("yesss");
//     prob(2435).then(()=>{
//         console.log("no need for callback;")
//     })
// })


prob(678).then(()=>{
    return prob(908);
}).then(()=>{
    console.log("another way to write");
})

