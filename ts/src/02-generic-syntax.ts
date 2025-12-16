// type TypeFactory<T> = T;
// type XType = TypeFactory<string>;

function toArray<T>(...args: T[]): T[] {
    return args;
}

toArray<number>(1, 2, 3);
toArray('asd', 'qwe');

function head(value: string): string;
function head<T>(value: T[]): T;
function head(value: boolean[]): boolean;
function head(value: Date[]): Date;
function head(value: any): any {
    return value[0];
}

head(['12', 'asddsa']);

interface ModelData<T> {
    title: string,
    value: T
}

const obj2: ModelData<Array<number>> = {
    title: "123sda",
    value: [1234]
}