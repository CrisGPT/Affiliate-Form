import { Router, type IRouter } from "express";
import { db, membersTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { z } from "zod";

const router: IRouter = Router();

const createMemberBodySchema = z.object({
  name: z.string().min(1),
  age: z.coerce.number().int().min(1).max(120),
  email: z.string().email(),
  phone: z.string().min(1),
});

router.post("/members", async (req, res) => {
  const parsed = createMemberBodySchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: "validation_error",
      message: "Datos inválidos. Revisa los campos ingresados.",
    });
    return;
  }

  const { name, age, email, phone } = parsed.data;

  try {
    const existing = await db
      .select()
      .from(membersTable)
      .where(eq(membersTable.email, email))
      .limit(1);

    if (existing.length > 0) {
      res.status(409).json({
        error: "email_exists",
        message: "Este correo ya está registrado.",
      });
      return;
    }

    const [member] = await db
      .insert(membersTable)
      .values({ name, age, email, phone })
      .returning();

    res.status(201).json({
      id: member.id,
      name: member.name,
      age: member.age,
      email: member.email,
      phone: member.phone,
      membershipType: member.membershipType,
      membershipCost: Number(member.membershipCost),
      createdAt: member.createdAt.toISOString(),
    });
  } catch (err) {
    req.log.error({ err }, "Error creating member");
    res.status(500).json({
      error: "server_error",
      message: "Error interno del servidor.",
    });
  }
});

export default router;
