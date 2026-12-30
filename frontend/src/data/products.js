import Papa from "papaparse";

const fallbackProducts = [
 {id:"1",name:"DOMS Zylone Pen",category:"Pens",price:10,emoji:"🖊️"},
 {id:"2",name:"DOMS Ball Pen",category:"Pens",price:10,emoji:"🖊️"},
 {id:"3",name:"Win Pen",category:"Pens",price:10,emoji:"✒️"},
 {id:"4",name:"Shape Notebook",category:"Copies",price:30,emoji:"📓"},
 {id:"5",name:"Vijayshree Notebook",category:"Copies",price:40,emoji:"📒"},
 {id:"6",name:"School Register",category:"Registers",price:80,emoji:"📚"},
 {id:"7",name:"Bound Register",category:"Registers",price:100,emoji:"📔"},
 {id:"8",name:"Reflection A4 Paper",category:"Paper",price:2100,emoji:"📄"},
 {id:"9",name:"Drawing Book",category:"Art",price:40,emoji:"🎨"},
 {id:"10",name:"Colour Pencil Set",category:"Art",price:50,emoji:"🖍️"},
 {id:"11",name:"Sticky Notes",category:"Office",price:30,emoji:"🗒️"},
 {id:"12",name:"Adhesive Tape",category:"Office",price:20,emoji:"📦"}
];

export async function fetchProducts() {
 const url = import.meta.env.VITE_GOOGLE_SHEET_CSV_URL;
 if (!url) return {products:fallbackProducts, source:"sample"};
 const response = await fetch(url);
 if (!response.ok) throw new Error("Could not load products from Google Sheets.");
 const csv = await response.text();
 const parsed = Papa.parse(csv,{header:true,skipEmptyLines:true});
 const products = parsed.data.map((row,index)=>({
   id:String(row.id || index+1),
   name:String(row.name || "").trim(),
   category:String(row.category || "").trim(),
   price:Number(String(row.price || "0").replace(/[₹,]/g,"")),
   emoji:String(row.emoji || "🛍️").trim(),
   image:String(row.image || "").trim()
 })).filter(p=>p.name && p.category && Number.isFinite(p.price));
 if (!products.length) throw new Error("No valid products found. Check the sheet column names.");
 return {products,source:"google"};
}
