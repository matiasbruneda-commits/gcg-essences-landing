// api/pedido.js
// Endpoint seguro para guardar pedidos de la landing en Airtable.
// Variables necesarias en Vercel:
// AIRTABLE_TOKEN
// AIRTABLE_BASE_ID
// AIRTABLE_TABLE_NAME

const DEFAULT_BASE_ID = "appkcGsXVsrQkmjvR";
const DEFAULT_TABLE_NAME = "Pedidos";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Método no permitido" });
  }

  try {
    const token = process.env.AIRTABLE_TOKEN;
    const baseId = process.env.AIRTABLE_BASE_ID || DEFAULT_BASE_ID;
    const tableName = process.env.AIRTABLE_TABLE_NAME || DEFAULT_TABLE_NAME;

    if (!token) {
      return res.status(500).json({ error: "Falta configurar AIRTABLE_TOKEN en Vercel." });
    }

    const body = req.body || {};

    const cliente = String(body.cliente || "").trim();
    const whatsapp = String(body.whatsapp || "").trim();
    const direccion = String(body.direccion || "").trim();
    const formaPago = String(body.formaPago || "").trim();
    const productos = String(body.productos || "").trim();
    const total = Number(body.total || 0);

    if (!cliente || !whatsapp || !direccion || !formaPago || !productos || !total) {
      return res.status(400).json({ error: "Faltan datos obligatorios del pedido." });
    }

    const fields = {
      "Fecha": new Date().toISOString(),
      "Cliente": cliente,
      "WhatsApp": whatsapp,
      "Dirección": direccion,
      "Forma de Pago": formaPago,
      "Productos": productos,
      "Total": total,
      "Estado": "Nuevo pedido",
      "Observaciones": String(body.observaciones || ""),
      "Origen": String(body.origen || "Landing"),
      "Prioridad": String(body.prioridad || "Normal")
    };

    const airtableUrl = `https://api.airtable.com/v0/${baseId}/${encodeURIComponent(tableName)}`;

    const airtableResponse = await fetch(airtableUrl, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${token}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ fields })
    });

    const data = await airtableResponse.json();

    if (!airtableResponse.ok) {
      console.error("Airtable error:", data);
      return res.status(airtableResponse.status).json({
        error: "Airtable rechazó el pedido.",
        detail: data
      });
    }

    return res.status(200).json({
      ok: true,
      id: data.id,
      fields: data.fields
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Error interno al guardar el pedido." });
  }
}
