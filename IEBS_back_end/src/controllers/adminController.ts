import type { Request, Response } from "express";
import { AgendaEvent, Culto, Leitura } from "../models/PortalModels.js";

// --- AGENDA ---
export async function listAgenda(_req: Request, res: Response): Promise<void> {
  const items = await AgendaEvent.find().sort({ date: 1 });
  res.json(items);
}

export async function createAgenda(req: Request, res: Response): Promise<void> {
  const created = await AgendaEvent.create(req.body);
  res.status(201).json(created);
}

export async function deleteAgenda(req: Request, res: Response): Promise<void> {
  await AgendaEvent.findByIdAndDelete(req.params.id);
  res.status(204).send();
}

// --- CULTOS ---
export async function listCultos(_req: Request, res: Response): Promise<void> {
  const items = await Culto.find();
  res.json(items);
}

export async function createCulto(req: Request, res: Response): Promise<void> {
  const created = await Culto.create(req.body);
  res.status(201).json(created);
}

export async function deleteCulto(req: Request, res: Response): Promise<void> {
  await Culto.findByIdAndDelete(req.params.id);
  res.status(204).send();
}

// --- LEITURA ---
export async function listLeituras(_req: Request, res: Response): Promise<void> {
  const items = await Leitura.find().sort({ createdAt: -1 });
  res.json(items);
}

export async function createLeitura(req: Request, res: Response): Promise<void> {
  const created = await Leitura.create(req.body);
  res.status(201).json(created);
}

export async function deleteLeitura(req: Request, res: Response): Promise<void> {
  await Leitura.findByIdAndDelete(req.params.id);
  res.status(204).send();
}