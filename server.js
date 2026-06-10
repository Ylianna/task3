const express = require('express');

const app = express();

function gcd(a, b) {
    while (b) {
        [a, b] = [b, a % b];
    }
    return a;
}

function lcm(a, b) {
    return a / gcd(a, b) * b;
}

app.get('/ylianna_iodo_mail_ru', (req, res) => {
    const { x, y } = req.query;

    const a = Number(x);
    const b = Number(y);

    if (
        !Number.isInteger(a) ||
        !Number.isInteger(b) ||
        a <= 0 ||
        b <= 0
    ) {
        return res.type('text/plain').send('NaN');
    }

    res.type('text/plain').send(String(lcm(a, b)));
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
});