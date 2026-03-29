import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const SALE_VALUE = 1500;

export default function App() {
  const [sales, setSales] = useState(0);
  const [history, setHistory] = useState([]);

  const total = sales * SALE_VALUE;

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("tracker"));
    if (saved) {
      setSales(saved.sales || 0);
      setHistory(saved.history || []);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("tracker", JSON.stringify({ sales, history }));
  }, [sales, history]);

  const addSale = (amount) => {
    const newSales = Math.max(0, sales + amount);
    setSales(newSales);

    if (amount > 0) {
      setHistory([...history, { date: new Date().toISOString(), sales: amount }]);
    }
  };

  return (
    <div style={{minHeight:"100vh",display:"flex",justifyContent:"center",alignItems:"center",background:"black"}}>
      <div style={{width:390,height:844,background:"#f5f5f7",borderRadius:40,padding:16}}>
        <h2>Hej Mads 👋</h2>
        <p>📦 Salg: {sales}</p>
        <p>💵 Provision: {total} kr.</p>

        <button onClick={()=>addSale(1)}>➕ 1</button>
        <button onClick={()=>addSale(-1)}>➖ 1</button>

        <div style={{marginTop:20}}>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={[0,1,2].map(i=>{
              const d=new Date(); d.setMonth(d.getMonth()-(2-i));
              const salesInMonth=history.filter(h=>{
                const dd=new Date(h.date);
                return dd.getMonth()===d.getMonth() && dd.getFullYear()===d.getFullYear();
              }).reduce((s,h)=>s+h.sales,0);
              return {name:d.toLocaleString("da-DK",{month:"short"}),sales:salesInMonth};
            })}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="sales" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
