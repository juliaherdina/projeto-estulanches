require('dotenv').config();
const app = require('./app');
const { initDb, pool } = require('./db');

const port = Number(process.env.PORT || 3000);

async function start() {
  try {
    await initDb();
    app.listen(port, '0.0.0.0', () => {
      console.log(`EstuLanches iniciado na porta ${port}`);
    });
  } catch (error) {
    console.error('Erro ao iniciar a aplicacao:', error.message);
    process.exit(1);
  }
}

process.on('SIGTERM', async () => {
  await pool.end();
  process.exit(0);
});

start();