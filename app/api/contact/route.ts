import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validar que los campos requeridos estén presentes
    if (!body.name || !body.email || !body.phone || !body.message) {
      return NextResponse.json({ error: "Faltan campos requeridos" }, { status: 400 })
    }

    // Aquí puedes agregar lógica para enviar el email
    // Por ahora, solo retornamos éxito
    console.log("Nuevo mensaje de contacto:", body)

    // En producción, aquí enviarías el email usando un servicio como:
    // - Nodemailer
    // - SendGrid
    // - Resend
    // - AWS SES
    // etc.

    return NextResponse.json({ ok: true, message: "Mensaje recibido correctamente" }, { status: 200 })
  } catch (error) {
    console.error("Error en contacto:", error)
    return NextResponse.json({ error: "Error al procesar la solicitud" }, { status: 500 })
  }
}
