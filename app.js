const express = require('express')
const app = express()
const port = 3000

const posts = [
    {
        titolo: 'Primo post del blog',
        contenuto: 'contenuto primo blog',
        immagine: '',
        tags: ['primo', 'blog']
    },
    {
        titolo: 'Secondo post del blog',
        contenuto: 'contenuto secondo blog',
        immagine: '',
        tags: ['secondo', 'blog']
    },
    {
        titolo: 'Terzo post del blog',
        contenuto: 'contenuto terzo blog',
        immagine: '',
        tags: ['terzo', 'blog']
    },
    {
        titolo: 'Quarto post del blog',
        contenuto: 'contenuto quarto blog',
        immagine: '',
        tags: ['quarto', 'blog']
    },
    {
        titolo: 'Quinto post del blog',
        contenuto: 'contenuto quinto blog',
        immagine: '',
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
