interface User {
    login: string;
    email?: string;
    password: string;
    isOnline?: boolean;
    lastVisited?: Date;
}

interface Admin {
    login: string;
    email?: string;
    password: string;
    isOnline?: boolean;
    lastVisited?: string;
    role?: string;
}

const user: User = {
    login: 'nik',
    password: '1026'

}

function login(user: {login: string, password: string}) {
    if(user.login && user.password) {
        console.log('hello ' + login);
    } else {
        console.log('go away');
    }
};

login(user);