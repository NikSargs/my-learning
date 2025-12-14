console.log('program started');

const promise = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve('program is completed')
    }, 3000);
    setTimeout(() => {
        reject('program fails')
    }, 2000);
});

console.log("Program in progress");

x.them((value) => {
    console.log(value)
})