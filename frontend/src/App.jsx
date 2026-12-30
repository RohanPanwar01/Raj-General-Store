import {useEffect,useMemo,useState} from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import Products from "./components/Products";
import Wholesale from "./components/Wholesale";
import CartDrawer from "./components/CartDrawer";
import Footer from "./components/Footer";
import {fetchProducts} from "./data/products";

const STORE_NUMBER="917489522034";
export default function App(){
 const [products,setProducts]=useState([]),[loading,setLoading]=useState(true),[error,setError]=useState(""),[source,setSource]=useState("sample");
 const [search,setSearch]=useState(""),[active,setActive]=useState("All"),[cart,setCart]=useState([]),[cartOpen,setCartOpen]=useState(false);
 const [details,setDetails]=useState({name:"",phone:"",address:""});
 useEffect(()=>{fetchProducts().then(r=>{setProducts(r.products);setSource(r.source)}).catch(e=>setError(e.message+" Add a valid published CSV URL to .env, then refresh.")).finally(()=>setLoading(false));},[]);
 const filtered=useMemo(()=>products.filter(p=>(active==="All"||p.category.toLowerCase()===active.toLowerCase())&&p.name.toLowerCase().includes(search.toLowerCase())),[products,active,search]);
 const count=cart.reduce((s,p)=>s+p.qty,0),total=cart.reduce((s,p)=>s+p.price*p.qty,0);
 function add(p){setCart(old=>{const found=old.find(x=>x.id===p.id);return found?old.map(x=>x.id===p.id?{...x,qty:x.qty+1}:x):[...old,{...p,qty:1}]});setCartOpen(true);}
 function changeQty(id,change){setCart(old=>old.map(p=>p.id===id?{...p,qty:p.qty+change}:p).filter(p=>p.qty>0));}
 function order(){if(!cart.length)return alert("Please add products to your cart first!");if(!details.name.trim()||!details.phone.trim()||!details.address.trim())return alert("Please fill in all customer details.");const lines=["🛍️ NEW ORDER - RAJ GENERAL STORE","",`Customer: ${details.name}`,`Mobile: ${details.phone}`,`Address: ${details.address}`,"","ORDER DETAILS:",...cart.map(p=>`${p.name} | Qty: ${p.qty} | ₹${p.price*p.qty}`),"",`TOTAL: ₹${total}`,"","Please confirm my order."];window.open(`https://wa.me/${STORE_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`,"_blank","noopener,noreferrer");}
 function wholesale(){window.open(`https://wa.me/${STORE_NUMBER}?text=${encodeURIComponent("Hello Raj General Store! I want to enquire about wholesale stationery rates and bulk orders.")}`,"_blank","noopener,noreferrer");}
 function selectCategory(c){setActive(c);setSearch("");document.getElementById("products")?.scrollIntoView({behavior:"smooth"});}
 return <div className="min-h-screen"><Header search={search} setSearch={setSearch} count={count} onCart={()=>setCartOpen(true)}/><main><Hero/><Categories active={active} onSelect={selectCategory}/><Products products={filtered} onAdd={add} loading={loading} error={error} source={source}/><Wholesale onClick={wholesale}/></main><Footer/><CartDrawer open={cartOpen} onClose={()=>setCartOpen(false)} cart={cart} onQty={changeQty} total={total} onOrder={order} details={details} onDetails={(key,value)=>setDetails(old=>({...old,[key]:value}))}/></div>;
}
