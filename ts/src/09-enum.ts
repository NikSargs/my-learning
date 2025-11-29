enum ShapeKind {
    Circle,
    Square
}

const myShape = ShapeKind.Circle;


interface Circle {
    kind: ShapeKind.Circle;
    radius: number
}
interface Square {
    kind: ShapeKind.Square;
    sideLength: number
}

const circle1: Circle = {
    kind: ShapeKind.Circle,
    radius: 10
}

enum Grades {
    Junior = 'junior',
    Middle = 'middle',
    Senior = 'senior'
}

interface Dev {
    login: string,
    skils: string[],
    level: Grades,
}

const dev2: Dev = {
    level: Grades.Junior,
    login: 'niky',
    skils: ['HTML', 'CSS']
}

function upGrade(user: {level: Grades}) {
    if(user.level === Grades.Junior) {
        user.level = Grades.Middle
    } else if(user.level === Grades.Middle){
        user.level = Grades.Senior
    }
}

enum StatusCode {
    ERROR = 500,
    NOT_FOUND = 404,
    NOT_AUTH = 403
}