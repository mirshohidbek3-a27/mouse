// Vercel Serverless Function — Telegram token faqat server muhitida saqlanadi.
module.exports = async (req, res) => {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Faqat POST so‘rovi qabul qilinadi." });
  }
  const token = process.env.BOT_TOKEN;
  const chatId = process.env.CHAT_ID;
  if (!token || !chatId) return res.status(500).json({ error: "Telegram sozlamalari serverda kiritilmagan." });
  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
    const c = body?.customer, items = body?.items;
    if (!c || !Array.isArray(items) || items.length < 1 || items.length > 40) {
      return res.status(400).json({ error: "Buyurtma ma’lumotlari noto‘g‘ri." });
    }
    const clean = v => String(v || "").trim().slice(0, 500);
    const name=clean(c.name), phone=clean(c.phone), region=clean(c.region), district=clean(c.district), address=clean(c.address), note=clean(c.note);
    if (name.length < 3 || !/^\+?[0-9 ()-]{9,18}$/.test(phone) || !region || !district || !address) {
      return res.status(400).json({ error: "Ism, telefon va manzil maydonlarini to‘g‘ri to‘ldiring." });
    }
    let total=0;
    const lines=items.map((it,i)=>{
      const title=clean(it.name), price=Number(it.price), quantity=Number(it.quantity);
      if (!title || !Number.isFinite(price) || price<0 || !Number.isInteger(quantity) || quantity<1 || quantity>99) throw new Error("Mahsulot ma’lumotlari noto‘g‘ri.");
      total += price*quantity;
      return `${i+1}. ${title}\n   Narxi: ${new Intl.NumberFormat("uz-UZ").format(price)} so‘m\n   Soni: ${quantity} dona`;
    });
    if (!Number.isFinite(total) || total > 1000000000 || Math.abs(total-Number(body.total))>1) return res.status(400).json({error:"Buyurtma jami qiymati mos kelmadi."});
    const date = new Intl.DateTimeFormat("uz-UZ",{dateStyle:"medium",timeStyle:"short",timeZone:"Asia/Tashkent"}).format(new Date());
    const message = `🛍 YANGI BUYURTMA — MouseZone\n\n👤 Mijoz: ${name}\n📞 Telefon: ${phone}\n📍 Viloyat: ${region}\n🏙 Tuman/shahar: ${district}\n📌 Manzil: ${address}\n\n📦 BUYURTMA MAHSULOTLARI:\n${lines.join("\n\n")}\n\n💰 JAMI: ${new Intl.NumberFormat("uz-UZ").format(total)} so‘m\n\n📝 Izoh: ${note || "Yo‘q"}\n🕒 Sana: ${date}`;
    const tg = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method:"POST", headers:{"Content-Type":"application/json"},
      body:JSON.stringify({chat_id:chatId,text:message})
    });
    const result=await tg.json();
    if (!tg.ok || !result.ok) return res.status(502).json({error:"Telegram xabarni qabul qilmadi. Keyinroq qayta urinib ko‘ring."});
    return res.status(200).json({ok:true,message:"Buyurtma yuborildi."});
  } catch (error) {
    return res.status(400).json({error:error.message || "Buyurtmani qayta ishlashda xatolik."});
  }
};