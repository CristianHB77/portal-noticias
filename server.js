const express = require('express');
const Parser = require('rss-parser');
const cors = require('cors');

const app = express();
const parser = new Parser();

app.use(cors());
app.use(express.static(__dirname));

const feeds = [
  "https://noticiasargentinas.com/atom.xml",
  "https://www.infobae.com/arc/outboundfeeds/rss/category/america/mundo/",
  "https://www.mdzol.com/rss/pages/ultimas-noticias-argentina.xml",
  "https://www.perfil.com/feed",
  "https://www.lanueva.com/news/rss/index?last_hour=1",
  "http://cadena3.com/rss/Mundo.xml",
  "https://news.google.com/rss/search?q=site:tn.com.ar&hl=es-419&gl=AR&ceid=AR:es-419",
  "https://news.google.com/rss/search?q=site:labrujula24.com&hl=es-419&gl=AR&ceid=AR:es-419"
];

app.get('/noticias', async (req, res) => {

  let allItems = [];

  for (let url of feeds) {
    try {
      const feed = await parser.parseURL(url);

      feed.items.forEach(item => {
        allItems.push({
          title: item.title,
          link: item.link,
          pubDate: item.pubDate || item.isoDate || new Date(),
          source: feed.title || url
        });
      });

    } catch (error) {
      console.log("Error con este feed:", url);
    }
  }

  allItems.sort((a, b) => new Date(b.pubDate) - new Date(a.pubDate));

  res.json(allItems.slice(0, 100));
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Servidor corriendo en puerto " + PORT);
});