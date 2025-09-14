import { Request, Response } from "express";
import * as service from "./barang.service";

export const create = async (req: Request, res: Response) => {
  try {
    const { nama, harga, stok } = req.body;
    const barang = await service.createBarang(nama, harga, stok);
    return res.status(201).json({ barang });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const getAll = async (req: Request, res: Response) => {
  try {
    const barang = await service.getAllBarang();
    return res.status(200).json({ barang });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const getById = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const barang = await service.getBarangById(id);
    if (!barang) return res.status(404).json({ message: "Barang not found" });
    return res.status(200).json({ barang });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const update = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const { nama, harga, stok } = req.body;
    const barang = await service.updateBarang(id, nama, harga, stok);
    if (!barang) return res.status(404).json({ message: "Barang not found" });
    return res.status(200).json({ barang });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const remove = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const barang = await service.getBarangById(id);
    if (!barang) return res.status(404).json({ message: "Barang not found" });
    const deleteBarang = await service.deleteBarang(id);
    return res.status(200);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};