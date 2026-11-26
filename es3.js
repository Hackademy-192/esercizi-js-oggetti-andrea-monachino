const list = [
    { firstName: 'Emma', lastName: 'Z.', country: 'Netherlands', continent: 'Europe', age: 29, eyes: 'Brown' },
    { firstName: 'Piotr', lastName: 'B.', country: 'Poland', continent: 'Europe', age: 128, eyes: 'Black' },
    { firstName: 'Jayden', lastName: 'P.', country: 'Jamaica', continent: 'Americas', age: 42, eyes: 'Green' }
];

function occhi() {
    const verde = list.some((el) => el.eyes === `Green`);

    if (verde > 0) {
        return verde;
    } else {
        return `${verde}\nNessuno ha gli occhi verdi`;
    }
}

console.log(occhi());
