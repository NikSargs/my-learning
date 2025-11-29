type level = 'junior' | 'middle' | 'senior';

interface Developer {
    login: string,
    skils: string[],
    level: level,
}

const developer: Developer = {
    login: 'nik',
    skils: ['programming', 'cooking'],
    level: 'junior'
}

function gradeDeveloper(level: level, developer: Developer): void {
    if(developer.level === level) {
        console.log('level is the same');
    } else {
        developer.level = level;
    }
}

console.log(developer.level);

gradeDeveloper('senior', developer);

console.log(developer.level)