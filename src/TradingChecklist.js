import { useState } from “react”;

const criteria = [
{
id: “spread”,
label: “Bid/Ask Spread”,
requirement: “Less than 10%”,
color: “#EF9A9A”,
icon: “◈”,
significance: “The Bid/Ask Spread is your primary cost as a trader. It represents the gap between what buyers are willing to pay (bid) and what sellers are asking for (ask). Every time you enter and exit a trade, you pay this spread — it comes directly out of your profit.”,
idealRange: “Aim for a spread that is less than 10% of the option’s price. A higher spread creates a wider hole to dig out of before the trade becomes profitable, and makes it difficult to exit at a favorable price.”,
howToCalculate: “Formula: ((Ask − Bid) ÷ Ask) × 100 = Spread %. Example: Bid $1.80 / Ask $2.00 → ($0.20 ÷ $2.00) × 100 = 10%. At the edge of acceptable. Bid $1.90 / Ask $2.00 → 5% spread — ideal.”,
inputType: “percent”,
inputLabel: “Spread %”,
threshold: 10,
passCondition: “less”,
},
{
id: “oi”,
label: “Open Interest”,
requirement: “Over 2,000 contracts”,
color: “#FFCC80”,
icon: “◎”,
significance: “Open Interest (OI) is the total number of active option contracts that have not yet been settled. High OI means many participants are involved — making it a liquid, actively traded option. Low OI means you may struggle to find a buyer when you want to exit.”,
idealRange: “Ensure open interest is above 2,000 contracts minimum. This confirms sufficient market activity and liquidity. The higher the OI, the easier it is to enter and exit at your desired price without moving the market.”,
howToCalculate: “Check the OI column in your broker’s options chain for the specific strike and expiration you’re targeting. It’s displayed directly — no calculation needed. Look for 2,000+ as your baseline filter.”,
inputType: “number”,
inputLabel: “Open Interest”,
threshold: 2000,
passCondition: “greater”,
},
{
id: “volume”,
label: “Volume”,
requirement: “High hundreds or thousands”,
color: “#4FC3F7”,
icon: “◉”,
significance: “Volume is the number of contracts traded TODAY. Unlike OI (which accumulates over time), volume resets daily. High volume means active participation right now — making fills faster and tighter. Low volume = wide spreads and slippage risk.”,
idealRange: “Look for options with trading volume in the high hundreds at minimum — ideally in the thousands. Greater volume means better liquidity and easier execution at desirable prices without impacting the market.”,
howToCalculate: “Also found directly in the options chain volume column. For day trading: look for 500+ minimum. For swing trading: 200+ acceptable. Thousands of contracts = highly liquid, best conditions.”,
inputType: “number”,
inputLabel: “Today’s Volume”,
threshold: 500,
passCondition: “greater”,
},
{
id: “iv”,
label: “Implied Volatility (IV)”,
requirement: “Low for buying · High for selling”,
color: “#CE93D8”,
icon: “◆”,
significance: “Implied Volatility (IV) represents the market’s expectation of how much a stock will move. It directly affects option premiums — high IV = expensive premiums, low IV = cheaper premiums. Buying expensive options (high IV) means you need a bigger move just to break even.”,
idealRange: “When BUYING options: prefer lower IV — premiums are cheaper and less risk of IV crush after the move. When SELLING options: prefer higher IV — collect fatter premiums and profit when IV contracts back to normal.”,
howToCalculate: “Your broker displays IV % on the options chain. For context, compare current IV to the stock’s IV Rank (IVR) or IV Percentile. IVR below 30 = low IV (good for buying). IVR above 70 = high IV (good for selling).”,
inputType: “iv”,
inputLabel: “IV %”,
threshold: null,
passCondition: “context”,
},
{
id: “marketcap”,
label: “Market Capitalization”,
requirement: “$4 billion or more”,
color: “#A5D6A7”,
icon: “◇”,
significance: “Market cap filters out small, illiquid companies where options data can be unreliable. Companies below $4B often have thin options markets with wide spreads, erratic IV readings, and price manipulation risk — making them significantly riskier for options trading.”,
idealRange: “Focus exclusively on companies with a market cap of at least $4 billion. Options from sub-$4B companies often have unreliable implied volatility readings and poor liquidity, making entry and exit unpredictable.”,
howToCalculate: “Check the stock’s market cap on any financial platform (TradingView, Yahoo Finance, broker platform). Large cap = $10B+. Mid cap = $2B–$10B. Only trade options on mid-cap ($4B+) and large-cap companies.”,
inputType: “billions”,
inputLabel: “Market Cap ($B)”,
threshold: 4,
passCondition: “greater”,
},
];

const tradeTypes = [
{ id: “buy”, label: “BUYING OPTIONS”, desc: “Calls or Puts — long premium” },
{ id: “sell”, label: “SELLING OPTIONS”, desc: “Covered calls, cash-secured puts” },
];

function getSpreadPct(bid, ask) {
if (!bid || !ask || ask === 0) return null;
return ((ask - bid) / ask) * 100;
}

export default function OptionsChecklist() {
const [values, setValues] = useState({});
const [expanded, setExpanded] = useState(null);
const [tradeType, setTradeType] = useState(“buy”);
const [bidAsk, setBidAsk] = useState({ bid: “”, ask: “” });

const setValue = (id, val) => setValues(p => ({ …p, [id]: val }));

const getPass = (c) => {
if (c.id === “spread”) {
const spreadPct = getSpreadPct(parseFloat(bidAsk.bid), parseFloat(bidAsk.ask));
if (spreadPct === null) return null;
return spreadPct < c.threshold;
}
if (c.id === “iv”) return null; // context-based, no pass/fail
const v = parseFloat(values[c.id]);
if (isNaN(v) || values[c.id] === “”) return null;
return c.passCondition === “less” ? v < c.threshold : v >= c.threshold;
};

const getSpreadDisplay = () => {
const s = getSpreadPct(parseFloat(bidAsk.bid), parseFloat(bidAsk.ask));
return s !== null ? `${s.toFixed(1)}%` : null;
};

const passes = criteria.filter(c => getPass(c) === true).length;
const fails = criteria.filter(c => getPass(c) === false).length;
const pending = criteria.filter(c => getPass(c) === null).length;
const readyToTrade = passes >= 4 && fails === 0;
const ivValue = parseFloat(values[“iv”]);
const ivContext = !isNaN(ivValue) ? (tradeType === “buy” ? ivValue < 30 : ivValue > 50) : null;

return (
<div style={{ minHeight: “100vh”, background: “#08090b”, fontFamily: “‘Courier New’, monospace”, color: “#b0bec8” }}>

```
  {/* Header */}
  <div style={{ background: "#0c0e13", borderBottom: "1px solid #141c28", padding: "22px 28px 18px" }}>
    <div style={{ fontSize: "9px", letterSpacing: "5px", color: "#EF9A9A", marginBottom: "5px" }}>KENNY'S MASTERMIND</div>
    <div style={{ fontSize: "18px", fontWeight: "bold", letterSpacing: "3px", color: "#fff" }}>OPTIONS TRADING CHECKLIST</div>
    <div style={{ fontSize: "10px", color: "#2a3848", marginTop: "3px", letterSpacing: "1px" }}>EVALUATE EVERY CONTRACT BEFORE ENTRY</div>
  </div>

  <div style={{ padding: "24px 28px", maxWidth: "820px", margin: "0 auto" }}>

    {/* Trade Type Toggle */}
    <div style={{ marginBottom: "20px" }}>
      <div style={{ fontSize: "9px", letterSpacing: "3px", color: "#2a3848", marginBottom: "10px" }}>TRADE TYPE</div>
      <div style={{ display: "flex", gap: "10px" }}>
        {tradeTypes.map(t => (
          <button key={t.id} onClick={() => setTradeType(t.id)} style={{
            flex: 1, padding: "12px 16px", background: tradeType === t.id ? "#EF9A9A18" : "transparent",
            border: `1px solid ${tradeType === t.id ? "#EF9A9A" : "#1a2535"}`,
            color: tradeType === t.id ? "#EF9A9A" : "#3a5060",
            cursor: "pointer", fontFamily: "inherit", textAlign: "left",
          }}>
            <div style={{ fontSize: "10px", letterSpacing: "2px", marginBottom: "3px" }}>{t.label}</div>
            <div style={{ fontSize: "9px", color: tradeType === t.id ? "#EF9A9A88" : "#2a3848" }}>{t.desc}</div>
          </button>
        ))}
      </div>
    </div>

    {/* Score Bar */}
    <div style={{ background: "#0c0e13", border: "1px solid #141c28", padding: "16px 20px", marginBottom: "20px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
        <div style={{ fontSize: "9px", letterSpacing: "3px", color: "#2a3848" }}>CHECKLIST SCORE</div>
        <div style={{ display: "flex", gap: "16px", fontSize: "10px" }}>
          <span style={{ color: "#A5D6A7" }}>✓ {passes} PASS</span>
          <span style={{ color: "#EF9A9A" }}>✗ {fails} FAIL</span>
          <span style={{ color: "#3a5060" }}>— {pending} PENDING</span>
        </div>
      </div>
      <div style={{ height: "6px", background: "#141c28", display: "flex", gap: "2px", overflow: "hidden" }}>
        {criteria.map(c => {
          const p = c.id === "iv" ? ivContext : getPass(c);
          return (
            <div key={c.id} style={{
              flex: 1, height: "100%",
              background: p === true ? "#A5D6A7" : p === false ? "#EF9A9A" : "#1a2535",
              transition: "background 0.3s",
            }} />
          );
        })}
      </div>
      {passes >= 4 && fails === 0 && pending <= 1 && (
        <div style={{ marginTop: "12px", padding: "10px 14px", background: "#A5D6A712", border: "1px solid #A5D6A733", color: "#A5D6A7", fontSize: "11px", letterSpacing: "1px" }}>
          ✓ CONTRACT PASSES — Conditions are favorable to trade
        </div>
      )}
      {fails > 0 && (
        <div style={{ marginTop: "12px", padding: "10px 14px", background: "#EF9A9A10", border: "1px solid #EF9A9A33", color: "#EF9A9A", fontSize: "11px", letterSpacing: "1px" }}>
          ✗ {fails} CONDITION{fails > 1 ? "S" : ""} FAILED — Do not enter this contract
        </div>
      )}
    </div>

    {/* Criteria Cards */}
    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
      {criteria.map(c => {
        const isOpen = expanded === c.id;
        const pass = c.id === "iv" ? ivContext : getPass(c);
        const statusColor = pass === true ? "#A5D6A7" : pass === false ? "#EF9A9A" : "#2a3848";
        const statusLabel = pass === true ? "PASS" : pass === false ? "FAIL" : "PENDING";

        return (
          <div key={c.id} style={{
            border: `1px solid ${isOpen ? c.color + "44" : pass === false ? "#EF9A9A33" : "#141c28"}`,
            background: isOpen ? `${c.color}06` : "#0c0e13",
            transition: "all 0.2s",
          }}>
            {/* Header Row */}
            <div style={{ padding: "14px 18px", display: "flex", alignItems: "center", gap: "14px" }}>
              {/* Status dot */}
              <div style={{
                width: "10px", height: "10px", borderRadius: "50%",
                background: statusColor, flexShrink: 0,
                boxShadow: pass === true ? `0 0 6px ${statusColor}` : "none",
                transition: "all 0.3s",
              }} />

              {/* Label + requirement */}
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
                  <span style={{ fontSize: "13px", color: c.color, fontWeight: "bold", letterSpacing: "1px" }}>{c.label}</span>
                  <span style={{ fontSize: "9px", color: "#3a5060", letterSpacing: "1px" }}>{c.requirement}</span>
                </div>
              </div>

              {/* Status badge */}
              <span style={{ fontSize: "9px", letterSpacing: "2px", color: statusColor, minWidth: "50px", textAlign: "right" }}>
                {statusLabel}
              </span>

              {/* Expand */}
              <div onClick={() => setExpanded(isOpen ? null : c.id)} style={{ cursor: "pointer", color: "#2a3848", fontSize: "12px", padding: "4px" }}>
                {isOpen ? "▲" : "▼"}
              </div>
            </div>

            {/* Input Row */}
            <div style={{ padding: "0 18px 14px", display: "flex", alignItems: "center", gap: "12px" }}>
              {c.id === "spread" ? (
                <>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: "8px", letterSpacing: "2px", color: "#2a3848", marginBottom: "5px" }}>BID PRICE</div>
                    <input type="number" value={bidAsk.bid} onChange={e => setBidAsk(p => ({ ...p, bid: e.target.value }))}
                      placeholder="e.g. 1.90"
                      style={{ width: "100%", background: "#070809", border: "1px solid #1a2535", color: "#e0e8f0", padding: "7px 10px", fontSize: "13px", fontFamily: "inherit", outline: "none", boxSizing: "border-box" }}
                      onFocus={e => e.target.style.borderColor = c.color}
                      onBlur={e => e.target.style.borderColor = "#1a2535"}
                    />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: "8px", letterSpacing: "2px", color: "#2a3848", marginBottom: "5px" }}>ASK PRICE</div>
                    <input type="number" value={bidAsk.ask} onChange={e => setBidAsk(p => ({ ...p, ask: e.target.value }))}
                      placeholder="e.g. 2.00"
                      style={{ width: "100%", background: "#070809", border: "1px solid #1a2535", color: "#e0e8f0", padding: "7px 10px", fontSize: "13px", fontFamily: "inherit", outline: "none", boxSizing: "border-box" }}
                      onFocus={e => e.target.style.borderColor = c.color}
                      onBlur={e => e.target.style.borderColor = "#1a2535"}
                    />
                  </div>
                  {getSpreadDisplay() && (
                    <div style={{ textAlign: "right", minWidth: "80px" }}>
                      <div style={{ fontSize: "8px", letterSpacing: "2px", color: "#2a3848", marginBottom: "5px" }}>SPREAD</div>
                      <div style={{ fontSize: "16px", fontWeight: "bold", color: pass === true ? "#A5D6A7" : "#EF9A9A" }}>{getSpreadDisplay()}</div>
                    </div>
                  )}
                </>
              ) : c.id === "iv" ? (
                <div style={{ flex: 1, display: "flex", alignItems: "center", gap: "12px" }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: "8px", letterSpacing: "2px", color: "#2a3848", marginBottom: "5px" }}>IV RANK / IV %</div>
                    <input type="number" value={values[c.id] || ""} onChange={e => setValue(c.id, e.target.value)}
                      placeholder="e.g. 45"
                      style={{ width: "100%", background: "#070809", border: "1px solid #1a2535", color: "#e0e8f0", padding: "7px 10px", fontSize: "13px", fontFamily: "inherit", outline: "none", boxSizing: "border-box" }}
                      onFocus={e => e.target.style.borderColor = c.color}
                      onBlur={e => e.target.style.borderColor = "#1a2535"}
                    />
                  </div>
                  {values[c.id] && (
                    <div style={{ padding: "8px 12px", background: "#070809", border: `1px solid ${c.color}22`, minWidth: "140px" }}>
                      <div style={{ fontSize: "8px", letterSpacing: "1px", color: "#2a3848", marginBottom: "3px" }}>
                        {tradeType === "buy" ? "FOR BUYING" : "FOR SELLING"}
                      </div>
                      <div style={{ fontSize: "11px", color: ivContext ? "#A5D6A7" : "#EF9A9A" }}>
                        {tradeType === "buy"
                          ? ivContext ? "✓ LOW IV — Good to buy" : "✗ HIGH IV — Expensive premium"
                          : ivContext ? "✓ HIGH IV — Good to sell" : "✗ LOW IV — Thin premium"}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div style={{ flex: 1, display: "flex", alignItems: "center", gap: "12px" }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: "8px", letterSpacing: "2px", color: "#2a3848", marginBottom: "5px" }}>
                      {c.inputLabel}{c.id === "marketcap" ? " ($B)" : ""}
                    </div>
                    <input type="number" value={values[c.id] || ""} onChange={e => setValue(c.id, e.target.value)}
                      placeholder={c.id === "oi" ? "e.g. 3500" : c.id === "volume" ? "e.g. 1200" : "e.g. 8.5"}
                      style={{ width: "100%", background: "#070809", border: "1px solid #1a2535", color: "#e0e8f0", padding: "7px 10px", fontSize: "13px", fontFamily: "inherit", outline: "none", boxSizing: "border-box" }}
                      onFocus={e => e.target.style.borderColor = c.color}
                      onBlur={e => e.target.style.borderColor = "#1a2535"}
                    />
                  </div>
                  {values[c.id] && (
                    <div style={{ textAlign: "right", minWidth: "90px" }}>
                      <div style={{ fontSize: "8px", letterSpacing: "2px", color: "#2a3848", marginBottom: "4px" }}>THRESHOLD</div>
                      <div style={{ fontSize: "11px", color: "#3a5060" }}>
                        {c.passCondition === "greater" ? "≥" : "<"} {c.id === "marketcap" ? `$${c.threshold}B` : c.id === "oi" ? c.threshold.toLocaleString() : c.threshold}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Expanded Detail */}
            {isOpen && (
              <div style={{ borderTop: `1px solid ${c.color}22`, padding: "18px 18px 18px" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                  {[
                    { label: "WHY IT MATTERS", text: c.significance, icon: "◈" },
                    { label: "IDEAL RANGE", text: c.idealRange, icon: "◎" },
                    { label: "HOW TO CHECK", text: c.howToCalculate, icon: "◉" },
                  ].map(block => (
                    <div key={block.label} style={{ display: "flex", gap: "12px" }}>
                      <span style={{ color: c.color, fontSize: "12px", marginTop: "1px", flexShrink: 0 }}>{block.icon}</span>
                      <div>
                        <div style={{ fontSize: "8px", letterSpacing: "3px", color: c.color, marginBottom: "6px" }}>{block.label}</div>
                        <div style={{ fontSize: "12px", color: "#6a8090", lineHeight: "1.85" }}>{block.text}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>

    {/* Summary Card */}
    <div style={{ marginTop: "20px", background: "#0c0e13", border: "1px solid #141c28", padding: "18px 20px" }}>
      <div style={{ fontSize: "9px", letterSpacing: "3px", color: "#2a3848", marginBottom: "14px" }}>EVALUATION SUMMARY</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))", gap: "10px" }}>
        {criteria.map(c => {
          const pass = c.id === "iv" ? ivContext : getPass(c);
          return (
            <div key={c.id} style={{ padding: "10px 12px", background: "#070809", border: `1px solid ${pass === true ? c.color + "33" : pass === false ? "#EF9A9A33" : "#141c28"}` }}>
              <div style={{ fontSize: "9px", color: c.color, letterSpacing: "1px", marginBottom: "4px" }}>{c.label}</div>
              <div style={{ fontSize: "11px", color: pass === true ? "#A5D6A7" : pass === false ? "#EF9A9A" : "#2a3848", letterSpacing: "1px" }}>
                {pass === true ? "✓ PASS" : pass === false ? "✗ FAIL" : "— ENTER DATA"}
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ marginTop: "14px", paddingTop: "14px", borderTop: "1px solid #141c28" }}>
        <div style={{ fontSize: "9px", letterSpacing: "3px", color: "#2a3848", marginBottom: "8px" }}>FINAL VERDICT</div>
        {fails > 0 ? (
          <div style={{ padding: "12px 16px", background: "#EF9A9A0c", border: "1px solid #EF9A9A33", color: "#EF9A9A", fontSize: "12px", lineHeight: "1.6" }}>
            ✗ DO NOT TRADE — {fails} condition{fails > 1 ? "s" : ""} failed. Find a contract that meets all 5 criteria before entering.
          </div>
        ) : passes === 5 || (passes === 4 && criteria.find(c => c.id === "iv")) ? (
          <div style={{ padding: "12px 16px", background: "#A5D6A70c", border: "1px solid #A5D6A733", color: "#A5D6A7", fontSize: "12px", lineHeight: "1.6" }}>
            ✓ APPROVED — All conditions satisfied. This contract meets Kenny's options trading standards. Proceed with your entry setup.
          </div>
        ) : pending > 0 ? (
          <div style={{ padding: "12px 16px", background: "#4FC3F70c", border: "1px solid #4FC3F733", color: "#4FC3F7", fontSize: "12px", lineHeight: "1.6" }}>
            — INCOMPLETE — Enter all 5 data points to receive a full evaluation.
          </div>
        ) : null}
      </div>
    </div>

  </div>

  <div style={{ borderTop: "1px solid #141c28", padding: "12px 28px", fontSize: "9px", color: "#1a2535", letterSpacing: "2px", background: "#0c0e13", display: "flex", justifyContent: "space-between" }}>
    <span>KENNY'S MASTERMIND v1.0</span>
    <span>OPTIONS EVALUATION TOOL</span>
  </div>
</div>
```

);
}