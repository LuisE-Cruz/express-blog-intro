const express = require('express')
const app = express()
const port = 3000

const posts = [
    {
        titolo: 'Primo post del blog',
        contenuto: 'contenuto primo blog',
        immagine: '/images/post1.svg',
        tags: ['primo', 'blog']
    },
    {
        titolo: 'Secondo post del blog',
        contenuto: 'contenuto secondo blog',
        immagine: '/images/post2.svg',
        tags: ['secondo', 'blog']
    },
    {
        titolo: 'Terzo post del blog',
        contenuto: 'contenuto terzo blog',
        immagine: '/images/post3.svg',
        tags: ['terzo', 'blog']
    },
    {
        titolo: 'Quarto post del blog',
        contenuto: 'contenuto quarto blog',
        immagine: '/images/post4.svg',
        tags: ['quarto', 'blog']
    },
    {
        titolo: 'Quinto post del blog',
        contenuto: 'contenuto quinto blog',
        immagine: '/images/post5.svg',
        tags: ['quinto', 'blog']
    }
];

app.use(express.static('public'));

app.get('/', (req, res) => {
    res.send('Server del mio blog')
});

app.get('/bacheca', (req, res) => {
    res.json(posts);
});

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})
