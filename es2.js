const list = [
    { firstName: 'Sofia', lastName: 'I.', country: 'Argentina', continent: 'Americas', age: 35, language: 'Java' },
    { firstName: 'Lukas', lastName: 'X.', country: 'Croatia', continent: 'Europe', age: 35, language: 'Python' },
    { firstName: 'Madison', lastName: 'U.', country: 'United States', continent: 'Americas', age: 32, language: 'Ruby' }
];

function greetings() {
    list.forEach((el) => {
        el.greetings = `Awee regà, mi chiamo ${el.firstName} e lavoro con ${el.language}, ma effettivamente è meglio javascript`;
    });
    return list;
}

console.log(greetings());
