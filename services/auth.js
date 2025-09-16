const usermap = new Map();

function setUser(id, user) {
    usermap.set(id, user);
}

function getUser(id) {
    return usermap.get(id);
}
function deleteUser(id) {
    usermap.delete(id);
}

module.exports = { setUser, getUser, deleteUser };