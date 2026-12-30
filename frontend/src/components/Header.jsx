import { Search, ShoppingCart } from "lucide-react";
export default function Header({search,setSearch,count,onCart}) {
 return <><header className="bg-[#172337] text-white"><div className="mx-auto flex max-w-7xl flex-wrap items-center gap-4 px-4 py-4 sm:px-6 lg:px-8">
  <a href="#home" className="shrink-0 text-xl font-extrabold tracking-wide text-[#ffca45] sm:text-2xl">RAJ GENERAL STORE</a>
  <form className="order-3 flex min-w-0 flex-1 basis-full sm:order-none sm:basis-0" onSubmit={e=>e.preventDefault()}>
   <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search pens, copies, registers..." className="min-w-0 flex-1 rounded-l-md bg-white px-3 py-3 text-sm text-slate-900 outline-none"/>
   <button aria-label="Search" className="rounded-r-md bg-[#ffca45] px-4 text-slate-900"><Search size={19}/></button>
  </form>
  <button onClick={onCart} className="ml-auto inline-flex items-center gap-2 rounded-md bg-[#ffca45] px-4 py-3 text-sm font-bold text-[#172337]"><ShoppingCart size={18}/> Cart ({count})</button>
 </div></header><nav className="overflow-x-auto bg-[#263650]"><div className="mx-auto flex max-w-7xl min-w-max gap-7 px-5 py-3 text-sm text-white sm:px-6 lg:px-8">{[["Home","#home"],["Categories","#categories"],["Products","#products"],["Wholesale","#wholesale"],["Contact","#contact"]].map(([label,href])=><a key={label} className="hover:text-[#ffca45]" href={href}>{label}</a>)}</div></nav></>;
}
