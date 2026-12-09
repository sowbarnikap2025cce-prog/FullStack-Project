export function isValidUser(userList, id) {
    return userList.some(user => user.id === Number(id))
}

export function findUserById(userList, id) {
    return userList.find(user => user.id === Number(id))
}