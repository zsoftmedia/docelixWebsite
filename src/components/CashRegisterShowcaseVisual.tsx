import Image from "next/image";
import type { ReactElement } from "react";
import type { Locale } from "@/lib/site";
import registerScreen from "../../public/images/product/docelix-austrian-cash-register-rksv.png";
import { Icon } from "./Icon";
import s from "./CashRegisterShowcaseVisual.styles";

// Sample data for the illustration; amounts in cents keep the totals exact.
const receiptLines = [
  { de: "Cappuccino", en: "Cappuccino", qty: 2, cents: 390 },
  { de: "Croissant", en: "Croissant", qty: 2, cents: 270 },
  { de: "Mineralwasser", en: "Mineral water", qty: 1, cents: 320 },
] as const;
const dayTotalCents = 128450;
const cardShare = 0.68;

// A decorative QR-style mark: three finder squares plus a fixed pseudo-random fill.
const qrBits =
  "101101001011010010110101011001101010110100101101011010100110101101010011010110101";
function ReceiptCode({ className }: { className: string }) {
  const cells: ReactElement[] = [];
  for (let y = 0; y < 9; y++) {
    for (let x = 0; x < 9; x++) {
      if (qrBits[y * 9 + x] === "1")
        cells.push(
          <rect key={`${x}-${y}`} x={6 + x} y={6 + y} width="1" height="1" />,
        );
    }
  }
  const finder = (x: number, y: number) => (
    <g key={`f${x}-${y}`}>
      <rect
        x={x}
        y={y}
        width="5"
        height="5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      />
      <rect x={x + 1.5} y={y + 1.5} width="2" height="2" />
    </g>
  );
  return (
    <svg
      className={className}
      viewBox="0 0 21 21"
      fill="currentColor"
      aria-hidden="true"
      shapeRendering="crispEdges"
    >
      {finder(0.5, 0.5)}
      {finder(15.5, 0.5)}
      {finder(0.5, 15.5)}
      {cells}
    </svg>
  );
}

/** Product-led visual for the cash-register showcase: the real setup screen plus signed-receipt context. */
export function CashRegisterShowcaseVisual({ locale }: { locale: Locale }) {
  const de = locale === "de";
  const money = (cents: number) =>
    new Intl.NumberFormat(de ? "de-AT" : "en-IE", {
      style: "currency",
      currency: "EUR",
    }).format(cents / 100);
  const percent = (value: number) =>
    new Intl.NumberFormat(de ? "de-AT" : "en-IE", {
      style: "percent",
      maximumFractionDigits: 0,
    }).format(value);
  const receiptTotal = receiptLines.reduce(
    (sum, line) => sum + line.qty * line.cents,
    0,
  );

  return (
    <div className={s.panel}>
      <div className={s.stage} data-reveal-group>
        <div className={s.frame}>
          <Image
            src={registerScreen}
            alt={
              de
                ? "Docelix Registrierkasse: Einrichtung mit fiskaly SIGN AT und FinanzOnline neben einem RKSV-Belegdrucker"
                : "Docelix cash register: setup with fiskaly SIGN AT and FinanzOnline next to an RKSV receipt printer"
            }
            fill
            sizes="(max-width: 680px) calc(100vw - 56px), (max-width: 900px) calc(100vw - 120px), 640px"
          />
        </div>

        <div className={s.status} aria-hidden="true">
          <i />
          fiskaly SIGN AT <span>· {de ? "verbunden" : "connected"}</span>
        </div>

        <div className={s.receipt} aria-hidden="true">
          <div className={s.receiptHead}>
            <strong>{de ? "Beleg" : "Receipt"} K1-0142</strong>
            <span className={s.signed}>
              <Icon name="check" size={11} />
              {de ? "RKSV signiert" : "RKSV signed"}
            </span>
          </div>
          <ul className={s.lines}>
            {receiptLines.map((line) => (
              <li key={line.en}>
                <span>
                  {line.qty}× {de ? line.de : line.en}
                </span>
                <span>{money(line.qty * line.cents)}</span>
              </li>
            ))}
          </ul>
          <div className={s.receiptFoot}>
            <div>
              <small>{de ? "Gesamt · Karte" : "Total · Card"}</small>
              <strong>{money(receiptTotal)}</strong>
            </div>
            <ReceiptCode className={s.qr} />
          </div>
        </div>

        <div className={s.total} aria-hidden="true">
          <span>{de ? "Tagesumsatz Kasse 1" : "Register 1 sales today"}</span>
          <strong>{money(dayTotalCents)}</strong>
          <div className={s.bar}>
            <i className="w-[68%] bg-brand-blue" />
            <i className="w-[32%] bg-brand-orange" />
          </div>
          <div className={s.legend}>
            <span>
              <b className="bg-brand-blue" />
              {de ? "Karte" : "Card"} {percent(cardShare)}
            </span>
            <span>
              <b className="bg-brand-orange" />
              {de ? "Bar" : "Cash"} {percent(1 - cardShare)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
