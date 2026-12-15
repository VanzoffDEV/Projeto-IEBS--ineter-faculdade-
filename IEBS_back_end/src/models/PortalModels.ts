import mongoose, { Schema } from "mongoose";

const agendaEventSchema = new Schema(
  {
    title: { type: String, required: true },
    date: { type: String, required: true }, // Ex.: "2026-12-10"
    time: { type: String, required: true }, // Ex.: "19:30"
    location: { type: String, required: true },
    description: { type: String, required: true },
    category: { type: String, default: "Evento" },
  },
  { timestamps: true }
);

const cultoSchema = new Schema(
  {
    dayOfWeek: { type: String, required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    time: { type: String, required: true },
    location: { type: String, required: true },
    format: { type: String, enum: ["Presencial e Online", "Presencial"], required: true },
    watchUrl: { type: String },
  },
  { timestamps: true }
);

const leituraSchema = new Schema(
  {
    title: { type: String, required: true },
    reference: { type: String, required: true },
    author: { type: String, required: true },
    category: {
      type: String,
      enum: ["Estudo Bíblico", "Devocional", "Discipulado", "Notícia"],
      required: true,
    },
    readTime: { type: String, required: true },
    coverUrl: { type: String, required: true },
    description: { type: String, required: true },
    summary: { type: String, required: true },
    content: { type: [String], required: true },
    LinkNoticia: { type: String },
  },
  { timestamps: true }
);

export const AgendaEvent = mongoose.model("AgendaEvent", agendaEventSchema);
export const Culto = mongoose.model("Culto", cultoSchema);
export const Leitura = mongoose.model("Leitura", leituraSchema);