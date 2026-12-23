const baht = (n) => n.toLocaleString("th-TH", { maximumFractionDigits: 2 }) + " บาท";
const Row = ({ label, value, className = "" }) => (
  <div className={`flex justify-between py-1 ${className}`}><span>{label}</span><span>{value}</span></div>
);
export default function SummaryCard({ items, subtotal, discount, total, deposit }) {
  return (
    <div className="rounded-t-2xl border-b-8 border-dotted border-berry bg-white p-5">
      {items.map((i) => <Row key={i.id} label={`${i.name} × ${i.qty}`} value={baht(i.qty * i.price)} />)}
      <hr className="my-3 border-dashed border-ink/30" />
      <Row label="ยอดรวม" value={baht(subtotal)} />
      <Row label={discount > 0 ? "ส่วนลด 10%" : "ส่วนลด"} value={"-" + baht(discount)} className="text-pine" />
      <Row label="ยอดสุทธิ" value={baht(total)} className="text-xl font-semibold text-berry" />
      <Row label="มัดจำ 50%" value={baht(deposit)} />
      <Row label="ยอดคงเหลือ" value={baht(total - deposit)} />
    </div>
  );
}
