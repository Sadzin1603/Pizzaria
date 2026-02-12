import pg from "pg";
import dotenv from "dotenv";
dotenv.config();

//CONEXÃO COM BANCO

async function con() {
  if (global.connection) {
    return global.connection.connect();
  }
  const { Pool } = pg;
  const pool = new Pool({
    connectionString: process.env.CONNECTION_STRING,
  });

  global.connection = pool;
  return pool.connect();
}

export async function selectPizzas() {
  const client = await con();
  const res = await client.query(
    "SELECT p.codigo_menu, p.name, p.ingredientes, MAX(CASE WHEN pr.tamanho_id = 1 THEN pr.valor END) AS preco_broto, MAX(CASE WHEN pr.tamanho_id = 2 THEN pr.valor END) AS preco_grande FROM Produtos p JOIN Precos pr ON p.id = pr.produto_id WHERE pr.tamanho_id != 3 GROUP BY  p.codigo_menu, p.name, p.ingredientes ORDER BY p.codigo_menu;",
  );
  return res.rows;
}

//SELECT pr.tamanho_id,p.name,p.ingredientes,pr.valor
//FROM produtos p
//JOIN precos pr ON p.id = pr.produto_id;
