import pool from "../../config/db";

export const createBarang = async (
  nama: string,
  harga: number,
  stok: number
) => {
  const result = await pool.query(
    `INSERT INTO barang (nama, harga, stok) VALUES ($1, $2, $3) RETURNING *`,
    [nama, harga, stok]
  );
  return result.rows[0];
};

export const getAllBarang = async () => {
  const result = await pool.query(`SELECT * FROM barang ORDER BY id Desc`);
  return result.rows;
};

export const getBarangById = async (id: number) => {
  const result = await pool.query(`SELECT * FROM barang WHERE id = $1`, [id]);
  return result.rows[0];
};

export const updateBarang = async (
  id: number,
  nama: string,
  harga: number,
  stok: number
) => {
  const result = await pool.query(
    `UPDATE barang SET nama = $1, harga = $2, stok = $3 WHERE id = $4 RETURNING *`,
    [nama, harga, stok, id]
  );
  return result.rows[0];
};

export const deleteBarang = async (id: number) => {
  const result = await pool.query(`DELETE FROM barang WHERE id = $1`, [id]);
  return result.rows[0];
};
