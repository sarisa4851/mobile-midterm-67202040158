export default function ProductCard({ product, value, onChange }) {
  const n = Number(value);
  const error = value === "" ? "" : n < 0 ? "จำนวนต้องไม่ติดลบ"
    : n === 0 ? "จำนวนต้องมากกว่า 0" : !Number.isInteger(n) ? "กรอกเป็นจำนวนเต็ม" : "";
  const step = (d) => onChange(String(Math.max(0, Math.floor(n || 0) + d)));
  const btn = "h-12 w-12 shrink-0 rounded-full bg-pine text-2xl text-white";
  return (
    <div className="border-b border-berry/20 py-4">
      <div className="flex justify-between gap-2">
        <label htmlFor={product.id}>{product.name}</label>
        <span className="text-berry">{product.price} บาท</span>
      </div>
      <div className="mt-2 flex items-center justify-end gap-2">
        <button type="button" className={btn} onClick={() => step(-1)} aria-label={`ลด ${product.name}`}>−</button>
        <input id={product.id} type="number" inputMode="numeric" placeholder="0" value={value}
          onChange={(e) => onChange(e.target.value)}
          className="h-12 w-20 rounded-lg border border-ink/30 text-center text-lg" />
        <button type="button" className={btn} onClick={() => step(1)} aria-label={`เพิ่ม ${product.name}`}>+</button>
      </div>
      {error && <p role="alert" className="mt-1 text-right text-sm text-red-700">{error}</p>}
    </div>
  );
}
