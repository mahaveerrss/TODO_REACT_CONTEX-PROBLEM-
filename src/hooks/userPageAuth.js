 
export function login(username, password) {
    // Dummy authentication logic
    if (username === 'user@email.com' && password === 'pass') {
        return { username: 'user'  , id: new Date().getTime(), password ,   email: username };
    } 
    else {
        return {username, id: new Date().getTime(), password ,   email: username};
    }
}