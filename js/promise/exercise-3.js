console.log('program started');

const promise = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve({data: "Hello friend", error: null});
    }, 5000)
});

promise.then((value) => {
    console.log(value);

    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("First chain complete!");
        }, 2000)
    })
}).then((value) => {
    console.log(value);
})

promise.then((value) => {
    console.log(value);

    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Second chain is complete");
        }, 10000)
    })
}).then((value) => {
    console.log(value);
})