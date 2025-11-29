const numbers = [1, 2, 3, 4, true, ''];

const strs: string[] = [];
const strs2: Array<string> = [];

strs.push('123');

interface Car {
    wheels: number;
    brand: string;
}

const cars: Car[] = [];
cars.push({ brand: 'Audi', wheels: 3});

const arrOfarr: string[][] = [];
arrOfarr.push(['', '']);

function printArr(arr: unknown[]): void {
    arr.forEach((el, index) => {
        console.log(el, index);
    })
}