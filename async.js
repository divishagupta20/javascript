//async fn always return a promise;

async function name() {
    console.log("hello");
}

//return promise;

//await pauses the execution of surroundings until asyncs fn promise is setteled;
//can only be used to in async fun;

function api(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            console.log("data is fetched");
            resolve("success");
        },2000)
    })
}

async function n() {
    await api();
    await api();
}
n();

 function prob(dataid){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
        console.log(dataid);
        resolve("doneee")
    },5000)
})
}

async function s() {
    await prob(1);
     await prob(2);
      await prob(3);

}


s();
