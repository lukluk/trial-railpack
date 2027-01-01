require('fs').writeFileSync('built.json', JSON.stringify({ api: process.env.API_URL }))
