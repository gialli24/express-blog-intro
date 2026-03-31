const express = require('express');

const app = express();
const PORT = 3000;

const posts = [
    {
        title: 'Esplorando Node.js',
        content: 'Un primo post sul server Express con rotte statiche e JSON.',
        image: '/images/post-1.svg',
        tags: ['node', 'express', 'backend']
    },
    {
        title: 'Post di programmazione',
        content: 'Condivido suggerimenti per migliorare il codice e la struttura del progetto.',
        image: '/images/post-2.svg',
        tags: ['programmazione', 'consigli', 'best-practice']
    },
    {
        title: 'Routing in Express',
        content: 'Come definire rotte semplici e restituire JSON in un’app Node.',
        image: '/images/post-3.svg',
        tags: ['express', 'routing', 'api']
    },
    {
        title: 'Asset statici',
        content: 'Serviamo immagini e file statici con il middleware integrato di Express.',
        image: '/images/post-4.svg',
        tags: ['static', 'assets', 'express']
    },
    {
        title: 'Primo blog con Node',
        content: 'Una semplice bacheca in memoria per iniziare a costruire il blog.',
        image: '/images/post-5.svg',
        tags: ['blog', 'tutorial', 'start']
    }
];

app.use(express.static('public'));

app.get('/', (req, res) => {
    res.send('Server del mio blog');
});

app.get('/bacheca', (req, res) => {
    res.json({ posts });
});

app.listen(PORT, () => {
    console.log(`Server ascolta su http://localhost:${PORT}`);
});
