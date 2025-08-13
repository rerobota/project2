import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { TrendingUp, ShieldCheck, Wallet, Search, Filter, ChevronDown, ExternalLink, AlertTriangle, RefreshCw } from "lucide-react";

const MOCK_POOLS = [
  { id: "steth-lido", chain: "Ethereum", protocol: "Lido", asset: "stETH", apy: 4.23, tvl: 6150000000, risk: "Низкий", link: "#" },
  { id: "wbtc-aave", chain: "Ethereum", protocol: "Aave", asset: "WBTC", apy: 0.87, tvl: 980000000, risk: "Низкий", link: "#" },
  { id: "usdc-beefy-bsc", chain: "BSC", protocol: "Beefy", asset: "USDC", apy: 7.15, tvl: 12000000, risk: "Средний", link: "#" },
  { id: "eth-curve", chain: "Ethereum", protocol: "Curve", asset: "ETH", apy: 2.14, tvl: 2200000000, risk: "Средний", link: "#" },
  { id: "sol-marinade", chain: "Solana", protocol: "Marinade", asset: "SOL", apy: 7.9, tvl: 860000000, risk: "Средний", link: "#" },
  { id: "usdt-tron", chain: "Tron", protocol: "JustLend", asset: "USDT", apy: 10.2, tvl: 73000000, risk: "Высокий", link: "#" },
];

const CHAINS = ["Все сети", "Ethereum", "Solana", "BSC", "Tron"];
const RISKS = ["Все риски", "Низкий", "Средний", "Высокий"];
const SORTS = [
  { label: "По доходности (APY)", value: "apy" },
  { label: "По TVL", value: "tvl" },
  { label: "По протоколу", value: "protocol" },
];

function formatUSD(x) {
  if (x >= 1_000_000_000) return `$${(x/1_000_000_000).toFixed(1)}B`;
  if (x >= 1_000_000) return `$${(x/1_000_000).toFixed(1)}M`;
  if (x >= 1_000) return `$${(x/1_000).toFixed(1)}K`;
  return `$${x}`;
}

function App() {
  const [q, setQ] = useState("");
  const [chain, setChain] = useState("Все сети");
  const [risk, setRisk] = useState("Все риски");
  const [sortBy, setSortBy] = useState("apy");

  const filtered = useMemo(() => {
    const base = MOCK_POOLS.filter(p =>
      (chain === "Все сети" || p.chain === chain) &&
      (risk === "Все риски" || p.risk === risk) &&
      (q.trim() === "" || `${p.protocol} ${p.asset} ${p.chain}`.toLowerCase().includes(q.toLowerCase()))
    );
    const sorted = [...base].sort((a,b) => {
      if (sortBy === "apy") return b.apy - a.apy;
      if (sortBy === "tvl") return b.tvl - a.tvl;
      return a.protocol.localeCompare(b.protocol);
    });
    return sorted;
  }, [q, chain, risk, sortBy]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white text-slate-800">
      <header className="sticky top-0 z-40 border-b bg-white/80 backdrop-blur">
        <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-2xl bg-slate-900 text-white grid place-items-center font-bold">Δ</div>
            <div>
              <div className="font-semibold text-slate-900">DeFi Yield Scout</div>
              <div className="text-xs text-slate-500">Независимый агрегатор доходности (демо)</div>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a className="hover:text-slate-900 text-slate-600" href="#features">Возможности</a>
            <a className="hover:text-slate-900 text-slate-600" href="#pools">Пулы</a>
            <a className="hover:text-slate-900 text-slate-600" href="#risks">Риски</a>
            <a className="hover:text-slate-900 text-slate-600" href="#faq">FAQ</a>
          </nav>
          <div className="flex items-center gap-3">
            <button className="px-3 py-2 rounded-2xl bg-slate-900 text-white text-sm flex items-center gap-2 shadow">
              <Wallet className="h-4 w-4"/> Подключить кошелёк
            </button>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-4 pt-8">
        <div className="grid md:grid-cols-5 gap-6 items-start">
          <div className="md:col-span-3">
            <motion.h1 initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{duration:0.4}} className="text-3xl md:text-4xl font-bold tracking-tight">
              Ищите лучшие DeFi-доходности <span className="text-slate-500">в одном месте</span>
            </motion.h1>
            <p className="mt-3 text-slate-600 max-w-2xl">
              Фильтруйте пулы по сети, активу и риску. Демо-данные ниже — замените на ваши API/индексы.
            </p>
            <div className="mt-6 grid sm:grid-cols-3 gap-4">
              <StatCard icon={<TrendingUp className="h-5 w-5"/>} title="Средний APY" value="5.6%"/>
              <StatCard icon={<ShieldCheck className="h-5 w-5"/>} title="Покрытые протоколы" value="300+"/>
              <StatCard icon={<RefreshCw className="h-5 w-5"/>} title="Обновление данных" value="~5 мин"/>
            </div>
          </div>
          <div className="md:col-span-2">
            <div className="rounded-2xl border bg-white p-4 shadow-sm">
              <div className="text-sm text-slate-500">Поиск и фильтры</div>
              <div className="mt-3 flex items-center gap-2">
                <div className="relative grow">
                  <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"/>
                  <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Aave, Lido, USDC…" className="w-full pl-9 pr-3 py-2 rounded-xl border focus:outline-none"/>
                </div>
                <Menu value={chain} setValue={setChain} items={CHAINS} icon={<Filter className="h-4 w-4"/>}/>
                <Menu value={risk} setValue={setRisk} items={RISKS} icon={<ShieldCheck className="h-4 w-4"/>}/>
                <Menu
                  value={SORTS.find(s=>s.value===sortBy)?.label || "Сортировка"}
                  setValue={(v)=>{ const f = SORTS.find(s=>s.label===v); if (f) setSortBy(f.value); }}
                  items={SORTS.map(s=>s.label)}
                  icon={<ChevronDown className="h-4 w-4"/>}
                />
              </div>
              <div className="mt-4 text-xs text-slate-500">Совет: начните с сети и отсортируйте по APY или TVL.</div>
            </div>
          </div>
        </div>
      </section>

      <section id="pools" className="mx-auto max-w-7xl px-4 py-8">
        <div className="flex items-end justify-between mb-3">
          <h2 className="text-xl font-semibold">Лучшие пулы (демо)</h2>
          <a className="text-sm text-slate-500 hover:text-slate-700" href="#">Документация API</a>
        </div>
        <div className="rounded-2xl overflow-hidden border bg-white shadow-sm">
          <div className="grid grid-cols-12 px-4 py-3 text-xs font-medium uppercase text-slate-500">
            <div className="col-span-3">Протокол / Актив</div>
            <div className="col-span-2">Сеть</div>
            <div className="col-span-2">APY</div>
            <div className="col-span-2">TVL</div>
            <div className="col-span-2">Риск</div>
            <div className="col-span-1 text-right">Ссылка</div>
          </div>
          <div className="divide-y">
            {filtered.map((p) => (
              <div key={p.id} className="grid grid-cols-12 items-center px-4 py-4 hover:bg-slate-50">
                <div className="col-span-3">
                  <div className="font-medium">{p.protocol} <span className="text-slate-400">/ {p.asset}</span></div>
                  <div className="text-xs text-slate-500">Идентификатор: {p.id}</div>
                </div>
                <div className="col-span-2 text-sm">{p.chain}</div>
                <div className="col-span-2 font-semibold">{p.apy.toFixed(2)}%</div>
                <div className="col-span-2">{formatUSD(p.tvl)}</div>
                <div className="col-span-2">
                  <span className={`px-2 py-1 rounded-xl text-xs ${
                    p.risk === 'Низкий' ? 'bg-emerald-50 text-emerald-700'
                    : p.risk === 'Средний' ? 'bg-amber-50 text-amber-700'
                    : 'bg-rose-50 text-rose-700'
                  }`}>{p.risk}</span>
                </div>
                <div className="col-span-1 text-right">
                  <a className="inline-flex items-center gap-1 text-sm text-slate-700 hover:text-slate-900" href={p.link}>
                    Открыть <ExternalLink className="h-4 w-4"/>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="risks" className="mx-auto max-w-7xl px-4 pb-8">
        <div className="rounded-2xl border bg-white p-5 shadow-sm">
          <div className="flex items-start gap-3">
            <AlertTriangle className="h-5 w-5 mt-0.5"/>
            <div>
              <h3 className="font-semibold">Дисклеймер по рискам</h3>
              <p className="text-sm text-slate-600 mt-1">
                Это демо-интерфейс. Не копируй брендинг/контент третьих лиц. Проверяй лицензии на данные и правила API. Любые инвестиции — на твой риск.
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="mx-auto max-w-7xl px-4 pb-10 text-xs text-slate-500">
        © {new Date().getFullYear()} DeFi Yield Scout · Шаблон для кастомизации.
      </footer>
    </div>
  );
}

function StatCard({ icon, title, value }) {
  return (
    <div className="rounded-2xl border bg-white p-4 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="h-9 w-9 rounded-2xl border grid place-items-center">
          {icon}
        </div>
        <div>
          <div className="text-xs text-slate-500">{title}</div>
          <div className="text-lg font-semibold">{value}</div>
        </div>
      </div>
    </div>
  );
}

function Menu({ value, setValue, items, icon }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <button onClick={()=>setOpen(!open)} className="px-3 py-2 rounded-xl border bg-white text-sm flex items-center gap-2">
        {icon}{value}
      </button>
      {open && (
        <div className="absolute right-0 mt-2 w-48 rounded-xl border bg-white shadow-lg overflow-hidden z-10">
          {items.map((item) => (
            <button key={item} onClick={()=>{ setValue(item); setOpen(false); }} className="w-full text-left px-3 py-2 text-sm hover:bg-slate-50">
              {item}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;

