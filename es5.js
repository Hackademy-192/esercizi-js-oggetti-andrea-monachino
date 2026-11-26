const list = [
    { firstName: 'Emma', lastName: 'Z.', country: 'Netherlands', continent: 'Europe', age: 29, logged: true },
    { firstName: 'Piotr', lastName: 'B.', country: 'Poland', continent: 'Europe', age: 128, logged: false },
    { firstName: 'Jayden', lastName: 'P.', country: 'Jamaica', continent: 'Americas', age: 42, logged: true }
];

function controlla() {
    list.forEach((utente) => {
        if (utente.logged) {
            alert(`${utente.firstName} è stato registrato.`);
        } else {
            alert(`${utente.firstName} non è registrato.`);
        }
    });
}

controlla();
