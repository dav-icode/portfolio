"use server";
import db from "@/db";
import { revalidatePath } from "next/cache";

export async function createContact(formData: FormData) {
  try {
    const firstname = formData.get("firstname") as string;
    const lastname = formData.get("lastname") as string;
    const email = formData.get("email") as string;
    const message = formData.get("message") as string;
    const phone = formData.get("phone") as string;

    if (!firstname || !lastname || !email || !message || !phone) {
      return {
        success: false,
        error: "Preencha todos os campos",
      };
    }

    const contact = await db.contato.create({
      data: {
        firstname,
        lastname,
        email,
        phone,
        message,
      },
    });

    // Revalida a página (atualiza cache do Next.js)
    revalidatePath("/contact");

    return {
      success: true,
      contact,
      message: "Mensagem enviada com sucesso!",
    };
  } catch (erro) {
    return { success: false, error: erro };
  }
}

export default createContact;
