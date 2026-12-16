let total = 0; // ძველი -const total = 0;
let days = 0;
let goodDays = 0;

for (let day = 1; day <= 7; day++) { // ძველი-day < 7
    const answer = prompt(`დღე ${day}: რამდენი ნაბიჯი გადადგი?`);

    if (answer === null) {
        break; // ძველი-continue;
    }

    const steps = Number(answer); // ძველი-const steps = answer;
    total += steps;
    days++;

    if (steps >= 10000) { // ძველი-steps > 10000
        goodDays++;
    }
}

console.log(`შეყვანილი დღეები: ${days}`);
console.log(`ჯამი: ${total}`);
console.log(`საშუალოდ დღეში: ${total / days}`); // ძველი-total / 7
console.log(`10 000+ ნაბიჯის დღეები: ${goodDays}`);