"use client";
import { useState } from "react";
import ProductCard from "../components/ProductCard";
import SummaryCard from "../components/SummaryCard";

const PRODUCTS = [
  { id: "milk-cake", name: "เค้กนมสด", price: 220 },
  { id: "cream-cake", name: "เค้กครีม", price: 200 },
  { id: "jam-cake", name: "เค้กแยม", price: 200 },
  { id: "cornflake-190", name: "คุกกี้คอร์นเฟลก 190 กรัม", price: 100 },
  { id: "cornflake-280", name: "คุกกี้คอร์นเฟลก 280 กรัม", price: 150 },
  { id: "grain-190", name: "คุกกี้ธัญพืช 190 กรัม", price: 100 },
  { id: "grain-280", name: "คุกกี้ธัญพืช 280 กรัม", price: 150 },
];
const field = "mt-2 h-12 w-full rounded-lg border border-ink/30 px-3";
const primary = "mt-4 h-14 w-full rounded-full bg-berry text-lg text-white";

export default function Page() {
  const [step, setStep] = useState(1);
  const [qty, setQty] = useState({});
  const [method, setMethod] = useState("pickup");
  const [customer, setCustomer] = useState({ name: "", phone: "", address: "" });
  const [error, setError] = useState("");
  const [code, setCode] = useState("");

  const valid = (v) => Number.isInteger(Number(v)) && Number(v) > 0;
  const items = PRODUCTS.filter((p) => valid(qty[p.id])).map((p) => ({ ...p, qty: Number(qty[p.id]) }));
  const subtotal = items.reduce((s, i) => s + i.qty * i.price, 0);
  const discount = subtotal >= 500 ? subtotal * 0.1 : 0;
  const total = subtotal - discount;
  const deposit = total * 0.5;

  const go = (n) => { setError(""); setStep(n); window.scrollTo(0, 0); };
  const next = () => {
    if (Object.values(qty).some((v) => v !== "" && !valid(v)))
      return setError("แก้จำนวนสินค้าให้เป็นจำนวนเต็มมากกว่า 0 (หรือเว้นว่าง)");
    if (!items.length) return setError("เลือกสินค้าอย่างน้อย 1 ชิ้น");
    if (!customer.name.trim()) return setError("กรอกชื่อผู้สั่ง");
    if (!/^0\d{8,9}$/.test(customer.phone)) return setError("กรอกเบอร์โทร 9–10 หลัก ขึ้นต้นด้วย 0");
    if (method === "delivery" && !customer.address.trim()) return setError("กรอกที่อยู่จัดส่ง");
    go(2);
  };
  const confirm = () => { setCode("STVC-" + Date.now().toString(36).toUpperCase().slice(-6)); go(3); };
  const reset = () => { setQty({}); setCustomer({ name: "", phone: "", address: "" }); setMethod("pickup"); go(1); };
  const input = (key, label) => (
    <input className={field} placeholder={label} aria-label={label} value={customer[key]}
      inputMode={key === "phone" ? "tel" : "text"}
      onChange={(e) => setCustomer({ ...customer, [key]: e.target.value })} />
  );
  const way = method === "pickup" ? "รับที่จุดจำหน่าย" : "จัดส่ง";

  return (
    <main className="mx-auto min-h-screen max-w-[390px] px-4 pb-8">
      <header className="-mx-4 bg-berry px-4 py-5 text-white">
        <h1 className="text-2xl font-semibold">STVC New Year Treats</h1>
        <p className="text-butter">สั่งจองเบเกอรี่ปีใหม่ ครบ 500 บาท ลด 10%</p>
      </header>
      <nav className="py-3 text-center text-sm" aria-label="ขั้นตอน">
        ขั้นที่ {step} จาก 3: {["เลือกสินค้า", "สรุปยอด", "ยืนยันแล้ว"][step - 1]}
      </nav>

      {step === 1 && <>
        {PRODUCTS.map((p) => (
          <ProductCard key={p.id} product={p} value={qty[p.id] ?? ""}
            onChange={(v) => { setQty({ ...qty, [p.id]: v }); setError(""); }} />
        ))}
        <div className="mt-4 grid grid-cols-2 gap-2">
          {[["pickup", "รับที่จุดจำหน่าย"], ["delivery", "จัดส่ง"]].map(([v, l]) => (
            <button key={v} type="button" aria-pressed={method === v} onClick={() => setMethod(v)}
              className={`h-12 rounded-lg border-2 border-pine ${method === v ? "bg-pine text-white" : ""}`}>{l}</button>
          ))}
        </div>
        {input("name", "ชื่อผู้สั่ง")}
        {input("phone", "เบอร์โทร")}
        {method === "delivery" && input("address", "ที่อยู่จัดส่ง")}
        <p className="mt-4 text-right text-xl">ยอดรวม {subtotal.toLocaleString()} บาท</p>
        {error && <p role="alert" className="mt-2 text-red-700">{error}</p>}
        <button className={primary} onClick={next}>ดูสรุปยอด</button>
      </>}

      {step === 2 && <>
        <SummaryCard {...{ items, subtotal, discount, total, deposit }} />
        <p className="mt-3">วิธีรับสินค้า: {way}</p>
        {subtotal < 500 && <p className="text-pine">ซื้อเพิ่ม {500 - subtotal} บาท รับส่วนลด 10%</p>}
        <button className={primary} onClick={confirm}>ยืนยันคำสั่งซื้อ</button>
        <button className="mt-2 h-12 w-full underline" onClick={() => go(1)}>กลับไปแก้ไข</button>
      </>}

      {step === 3 && <section className="text-center">
        <p>รหัสคำสั่งซื้อ</p>
        <p className="my-2 text-4xl font-semibold text-berry">{code}</p>
        <p className="mx-auto w-fit rounded-full bg-butter px-4 py-2">สถานะ: รอชำระมัดจำ</p>
        <p className="mt-4">{customer.name} ({way})</p>
        <p>มัดจำ {deposit.toLocaleString()} บาท คงเหลือ {(total - deposit).toLocaleString()} บาท</p>
        <button className={primary} onClick={reset}>สั่งจองรายการใหม่</button>
      </section>}
    </main>
  );
}
