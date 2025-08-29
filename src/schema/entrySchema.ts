import { z } from "zod";

export const entrySchema = z.object({
  nombre: z.string().trim().min(2, "Minimo 2 letras").max(30, "Maximo 30 letras"),
  apellido: z.string().trim().min(2, "Minimo 2 letras").max(30, "Maximo 30 letras"),
  correo: z.string().trim().transform(s => s.toLowerCase()).pipe(z.email({ message: "Correo Invalido"})),
  password: z.string()
  .min(8, "Min 8 letras")
  .max(50, "Maximo de 50 letras")
  .regex(/[A-Z]/, "Minimo una Mayuscula")
  .regex(/[a-z]/, "Minimo una minuscula")
  .regex(/[0-9]/, "Minimo un Numero")
  .regex(/[\W_]/, "Debe tener al menos un caracter especial"),
  confirmPassword: z.string()

}).refine(
  (d) => d.password === d.confirmPassword,
  { path: ["confirmPassword"], message: "Las contraseñas no coinciden"}
);

export const entryWithConfirmedPass = entrySchema.extend({
  confirmPassword: z.string()
}).refine(
  (data) => data.password === data.confirmPassword
)

export type EntryForm = z.infer<typeof entrySchema>;