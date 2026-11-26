const list = [
    { firstName: 'Mark', lastName: 'G.', country: 'Scotland', continent: 'Europe', age: 22, language: 'JavaScript' },
    { firstName: 'Victoria', lastName: 'T.', country: 'Puerto Rico', continent: 'Americas', age: 30, language: 'Python' },
    { firstName: 'Emma', lastName: 'B.', country: 'Norway', continent: 'Europe', age: 19, language: 'Clojure' }
];

function ritorno() {
    const filtrato = list.filter((el) => el.language === `Python`);

    if (filtrato.length > 0) {
        return filtrato.forEach((el) => console.log(`Risultato: ${el.firstName} - ${el.country}`));
    } else {
        return console.log(`Non ci sono sviluppatori Python`);
    }
}

ritorno();
