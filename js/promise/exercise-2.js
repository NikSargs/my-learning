console.log('program started');

const promise = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve();
    }, 3000);
});


promise.then(() => {
    console.log('step 1 completed');

    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve('step 2 is completed')
        }, 3000)
    })
})