type Union1 = 'a' | 'b' | 'c' | 'd';
type Union2 = 'a' | 'e' | 'c' | 'i';
type Union3 = Union1 | Union2;
type Union4 = Union1 & Union2;

type Union5 = {a: string, b: string, c: number} & {a: string, t: boolean, z: null};

const example: Union5 = {
    a: 'asd',
    t: true,
    z: null
}

type User = {
    email: string,
    readonly login: string,
    password: string   
}

// interface Window {
//     isAuth?: boolean
// }

// window.isAuth

type Person = {
    readonly firstName: string,
    lastName: string,
    phone?: string,
    yearOfBirth?: number
}   

type Employee = {
    contractStart: Date
} & User & Person

type Developer = {
    skills: string[],
    level?: 'junior' | 'middle' | 'senior',
}