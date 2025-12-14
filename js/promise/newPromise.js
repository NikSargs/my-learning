const myPromise = new Promise((resolve, reject) => {
    setTimeout(() => {
        console.log('hello');
        //resolve("Here is your ice cream");
        reject("Sorry no ice cream");
    }, 5000);
})

myPromise.then((value) => {
    console.log('promise seems to be done')
    console.log(value)
}).catch((error) => {
    console.log(error)
})

console.log("Hello?");
console.log(myPromise);
