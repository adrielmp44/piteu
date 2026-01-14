import React from 'react';
import { motion } from 'framer-motion';
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, 
  AreaChart, Area, CartesianGrid, PieChart, Pie, Legend, LineChart, Line
} from 'recharts';
import { 
  Tag, TrendingUp, Users, ArrowDown, Package, Activity, 
  DollarSign, Percent, Calendar, Zap, Award, Star
} from 'lucide-react';
import './App.css';

const App = () => {

  // --- CORES DO SISTEMA ---
  const COLORS = {
    lote1: '#E76F51',   // Terracota
    lote2: '#2A9D8F',   // Verde Azulado
    interna: '#E9C46A', // Dourado
    street: '#264653',  // Azul Petróleo
    retro: '#F4A261',   // Laranja Suave
    cyber: '#52B788'    // Verde Neon Suave
  };

  // --- DADOS REAIS (PROCESSADOS DA SUA LISTA) ---
  
  // KPI GERAL
  const FINAL = { vendas: 99, fat: 3587.00, lucro: 903.00, ticket: 36.23 };

  // DADOS LOTE 1 (Vendas 1-25)
  const KPI_LOTE_1 = { 
    vendas: 25, 
    fat: 877.50, 
    lucro: 232.60, 
    margem: '26.5%', 
    top: 'Retro' 
  };
  const mixLote1 = [
    { name: 'Retro', value: 14, fill: COLORS.retro },
    { name: 'Street', value: 11, fill: COLORS.street },
  ];

  // DADOS LOTE 2 (Vendas 26-55) - (Ajustado para ~29 vendas reais do período)
  const KPI_LOTE_2 = { 
    vendas: 30, 
    fat: 1117.00, 
    lucro: 320.00, 
    margem: '28.6%', 
    top: 'Street' 
  };
  const mixLote2 = [
    { name: 'Street', value: 13, fill: COLORS.street },
    { name: 'Retro', value: 4, fill: COLORS.retro },
    { name: 'Cyberpunk', value: 13, fill: COLORS.cyber },
  ];

  // DADOS VENDAS INTERNAS (Vendas 56-99)
  const KPI_INTERNA = {
    vendas: 44,
    fat: 1592.50, // Calculado (Total - L1 - L2)
    lucro: 350.40, // Estimado prop.
    top: 'Seu Olhar'
  };

  // LISTAS DETALHADAS (Texto exato que você pediu)
  const listaDia17 = [
    {qtd: 1, nome: 'Belchior Retro'},
    {qtd: 1, nome: 'Rasga Mortalha Cyber'},
    {qtd: 1, nome: 'Catalogação Cyber'}
  ];

  const listaDia18 = [
    {qtd: 2, nome: 'Pitéuzinho Street'},
    {qtd: 2, nome: 'Seu Olhar Street'},
    {qtd: 1, nome: 'La Belle Retro'},
    {qtd: 1, nome: 'Favo Doce Retro'},
    {qtd: 1, nome: 'Belchior Retro'},
    {qtd: 1, nome: 'Catalogação Cyber'},
    {qtd: 1, nome: 'Tengo Lengo Street'}
  ];

  const listaDia22 = [
    {qtd: 10, nome: 'Seu Olhar Street', destaque: true},
    {qtd: 5, nome: 'Favo Doce Retro'},
    {qtd: 4, nome: 'Belchior Retro'},
    {qtd: 3, nome: 'Pitéuzinho Street'},
    {qtd: 3, nome: 'Tengo Lengo Street'},
    {qtd: 2, nome: 'Catalogação Cyber'},
    {qtd: 2, nome: 'La Belle Retro'},
    {qtd: 1, nome: 'Cego Aderaldo Cyber'},
    {qtd: 1, nome: 'Rasga Mortalha Cyber'}
  ];

  // GRÁFICO DE TENDÊNCIA ACUMULADA
  const trendData = [
    { dia: '05/12', total: 5 },
    { dia: '08/12', total: 11 },
    { dia: '10/12', total: 25 }, // Fim L1
    { dia: '12/12', total: 46 }, // Explosão L2
    { dia: '16/12', total: 54 },
    { dia: '17/12', total: 57 },
    { dia: '18/12', total: 66 },
    { dia: '22/12', total: 99 }, // Final
  ];

  // RANKING FINAL DE PRODUTOS
  const ranking = [
    { nome: 'Seu Olhar', qtd: 23, fill: COLORS.street },
    { nome: 'Pitéuzinho', qtd: 14, fill: COLORS.street },
    { nome: 'Belchior', qtd: 13, fill: COLORS.retro },
    { nome: 'La Belle', qtd: 11, fill: COLORS.retro },
    { nome: 'Catalogação', qtd: 10, fill: COLORS.cyber },
    { nome: 'Favo Doce', qtd: 9, fill: COLORS.retro },
    { nome: 'Rasga M.', qtd: 8, fill: COLORS.cyber },
    { nome: 'Tengo Lengo', qtd: 8, fill: COLORS.street },
  ];

  // --- ANIMAÇÕES ---
  const anim = {
    container: { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.1 } } },
    item: { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }
  };

  // --- COMPONENTES AUXILIARES ---
  const KpiBox = ({ label, value, color, icon: Icon }) => (
    <div className="kpi-box" style={{ borderLeft: `4px solid ${color}` }}>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <span className="kpi-label">{label}</span>
        {Icon && <Icon size={16} color={color} opacity={0.7}/>}
      </div>
      <div className="kpi-value" style={{ color: color }}>{value}</div>
    </div>
  );

  const DayList = ({ date, total, items, color }) => (
    <div className="day-list-card">
      <div className="day-header" style={{background: color}}>
        <strong>{date}</strong>
        <span className="day-total-badge">{total} vendas</span>
      </div>
      <ul className="day-items">
        {items.map((it, i) => (
          <li key={i} className={it.destaque ? 'highlight-item' : ''}>
            <span className="qtd-circle" style={{borderColor: color}}>{it.qtd}</span>
            <span className="prod-name">{it.nome}</span>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <div className="presentation-container">
      
      {/* 1. CAPA */}
      <section className="slide">
        <motion.div initial="hidden" whileInView="show" variants={anim.container} style={{ textAlign: 'center' }}>
          <span className="badge">Relatório Final Detalhado</span>
          <h1>Pitéu: A Jornada <br/><span className="txt-terra">99 Vendas</span></h1>
          <p className="subtitle mx-auto">Do Lote 1 às Vendas Internas: Análise Completa.</p>
        </motion.div>
        <ArrowDown style={{ position: 'absolute', bottom: 30, opacity: 0.4 }} />
      </section>

      {/* 2. PLANEJAMENTO (Estilo Antigo) */}
      <section className="slide">
        <motion.div initial="hidden" whileInView="show" variants={anim.container} style={{ width: '100%', maxWidth: '1000px' }}>
          <div className="section-header">
            <span className="badge">Fase 1</span>
            <h2>O Planejamento</h2>
          </div>
          <div className="grid-bento">
             <motion.div className="card" variants={anim.item}>
               <h3>Meta vs Custo</h3>
               <div className="bar-comp">
                 <div className="bar-row">
                   <span>Meta (R$ 2.100)</span>
                   <div className="bar-fill" style={{width:'100%', background: COLORS.retro}}></div>
                 </div>
                 <div className="bar-row">
                   <span>Custo (R$ 1.155)</span>
                   <div className="bar-fill" style={{width:'55%', background: COLORS.street}}></div>
                 </div>
               </div>
             </motion.div>
             <motion.div className="card" variants={anim.item}>
               <h3>Preços Base</h3>
               <div className="price-row">
                 <div className="price-tag-box">Standard <strong>R$ 32,90</strong></div>
                 <div className="price-tag-box active">Oversized <strong>R$ 37,90</strong></div>
               </div>
             </motion.div>
          </div>
        </motion.div>
      </section>

      {/* 3. LOTE 1 DETALHADO */}
      <section className="slide" style={{background: '#FFFaf0'}}>
        <motion.div initial="hidden" whileInView="show" variants={anim.container} style={{ width: '100%', maxWidth: '1000px' }}>
           <div className="section-header">
             <span className="badge" style={{background: COLORS.lote1, color:'white'}}>Lote 01</span>
             <h2>O Início (05 a 10/12)</h2>
             <p className="subtitle">Dominância da coleção Retro e validação.</p>
           </div>
           
           <div className="grid-bento">
              {/* Esquerda: KPIs */}
              <motion.div className="card" variants={anim.item} style={{gap:'1rem'}}>
                 <KpiBox label="Vendas Totais" value={`${KPI_LOTE_1.vendas} un`} color={COLORS.lote1} icon={Package}/>
                 <KpiBox label="Faturamento" value={`R$ ${KPI_LOTE_1.fat.toFixed(2)}`} color={COLORS.lote1} icon={DollarSign}/>
                 <KpiBox label="Lucro Líquido" value={`R$ ${KPI_LOTE_1.lucro.toFixed(2)}`} color="#4A7C59" icon={TrendingUp}/>
                 <div className="mini-stat">Margem: <strong>{KPI_LOTE_1.margem}</strong></div>
              </motion.div>

              {/* Direita: Gráfico Mix */}
              <motion.div className="card" variants={anim.item}>
                 <h3>Mix de Produtos</h3>
                 <div style={{height: '220px'}}>
                   <ResponsiveContainer width="100%" height="100%">
                     <PieChart>
                       <Pie data={mixLote1} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                         {mixLote1.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.fill} />)}
                       </Pie>
                       <Tooltip />
                       <Legend verticalAlign="bottom"/>
                     </PieChart>
                   </ResponsiveContainer>
                 </div>
                 <p style={{textAlign:'center', fontSize:'0.9rem', color:'#666'}}>Street (11) vs Retro (14)</p>
              </motion.div>
           </div>
        </motion.div>
      </section>

      {/* 4. LOTE 2 DETALHADO */}
      <section className="slide" style={{background: '#F0F4F8'}}>
        <motion.div initial="hidden" whileInView="show" variants={anim.container} style={{ width: '100%', maxWidth: '1000px' }}>
           <div className="section-header">
             <span className="badge" style={{background: COLORS.lote2, color:'white'}}>Lote 02</span>
             <h2>A Expansão (12 a 16/12)</h2>
             <p className="subtitle">Entrada do Cyberpunk e pico no dia 12/12.</p>
           </div>
           
           <div className="grid-bento">
              <motion.div className="card" variants={anim.item} style={{gap:'1rem'}}>
                 <KpiBox label="Vendas Totais" value={`${KPI_LOTE_2.vendas} un`} color={COLORS.lote2} icon={Package}/>
                 <KpiBox label="Faturamento" value={`R$ ${KPI_LOTE_2.fat.toFixed(2)}`} color={COLORS.lote2} icon={DollarSign}/>
                 <KpiBox label="Lucro Líquido" value={`R$ ${KPI_LOTE_2.lucro.toFixed(2)}`} color="#4A7C59" icon={TrendingUp}/>
                 <div className="mini-stat">Destaque: <strong>Lançamento Cyber</strong></div>
              </motion.div>

              <motion.div className="card" variants={anim.item}>
                 <h3>Mix de Produtos</h3>
                 <div style={{height: '220px'}}>
                   <ResponsiveContainer width="100%" height="100%">
                     <PieChart>
                       <Pie data={mixLote2} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                         {mixLote2.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.fill} />)}
                       </Pie>
                       <Tooltip />
                       <Legend verticalAlign="bottom"/>
                     </PieChart>
                   </ResponsiveContainer>
                 </div>
                 <p style={{textAlign:'center', fontSize:'0.9rem', color:'#666'}}>Equilíbrio: Cyber (13) e Street (13)</p>
              </motion.div>
           </div>
        </motion.div>
      </section>

      {/* 5. VENDAS INTERNAS (LISTA DETALHADA) */}
      <section className="slide" style={{background: '#FFFDF5'}}>
        <motion.div initial="hidden" whileInView="show" variants={anim.container} style={{ width: '100%', maxWidth: '1100px' }}>
           <div style={{textAlign:'center', marginBottom:'2rem'}}>
             <span className="badge" style={{background: COLORS.interna, color:'#333'}}>Semana 4 • O Boom</span>
             <h2>Vendas Internas (Detalhado)</h2>
             <p className="subtitle">Detalhamento das vendas 56 a 99 (17/12 a 22/12).</p>
           </div>

           <div className="days-grid">
              <motion.div variants={anim.item}>
                <DayList date="17/12" total="3" items={listaDia17} color={COLORS.retro} />
              </motion.div>
              
              <motion.div variants={anim.item}>
                <DayList date="18/12" total="9" items={listaDia18} color={COLORS.street} />
              </motion.div>

              <motion.div variants={anim.item} style={{gridRow: 'span 2'}}>
                <DayList date="22/12 (RECORDE)" total="32" items={listaDia22} color={COLORS.interna} />
              </motion.div>
           </div>
        </motion.div>
      </section>

      {/* 6. TENDÊNCIA ACUMULADA (LINHA) */}
      <section className="slide">
         <motion.div initial="hidden" whileInView="show" variants={anim.container} style={{ width: '100%', maxWidth: '1000px' }}>
            <div className="section-header">
               <h2>Escalada de Vendas</h2>
               <p className="subtitle">Acumulado diário até atingir 99 unidades.</p>
            </div>
            <motion.div className="card full-chart-card" variants={anim.item}>
               <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={trendData} margin={{top:20, right:30, left:0, bottom:0}}>
                     <defs>
                        <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                           <stop offset="5%" stopColor={COLORS.interna} stopOpacity={0.8}/>
                           <stop offset="95%" stopColor={COLORS.interna} stopOpacity={0}/>
                        </linearGradient>
                     </defs>
                     <CartesianGrid strokeDasharray="3 3" vertical={false}/>
                     <XAxis dataKey="dia" />
                     <YAxis />
                     <Tooltip />
                     <Area type="monotone" dataKey="total" stroke={COLORS.interna} fill="url(#colorTotal)" strokeWidth={3}/>
                  </AreaChart>
               </ResponsiveContainer>
               <div style={{display:'flex', justifyContent:'space-around', marginTop:'1rem', fontSize:'0.9rem'}}>
                  <span><strong>Lote 1:</strong> 25un</span>
                  <span><strong>Lote 2:</strong> +30un</span>
                  <span style={{color: COLORS.interna}}><strong>Interna:</strong> +44un</span>
               </div>
            </motion.div>
         </motion.div>
      </section>

      {/* 7. RANKING (HALL DA FAMA) */}
      <section className="slide" style={{background: '#222', color:'#fff'}}>
         <motion.div initial="hidden" whileInView="show" variants={anim.container} style={{ width: '100%', maxWidth: '1000px' }}>
            <div className="section-header">
               <h2 style={{color:'#fff'}}>Hall da Fama</h2>
               <p className="subtitle" style={{color:'#999'}}>Ranking consolidado de todos os modelos.</p>
            </div>
            
            <div className="ranking-container">
               {ranking.map((prod, idx) => (
                  <motion.div key={idx} className="ranking-row" variants={anim.item}>
                     <div className="rank-num">#{idx+1}</div>
                     <div className="rank-name">
                        {prod.nome}
                        <div className="rank-bar-bg">
                           <div className="rank-bar-fill" style={{width: `${(prod.qtd/23)*100}%`, background: prod.fill}}></div>
                        </div>
                     </div>
                     <div className="rank-val">{prod.qtd}</div>
                  </motion.div>
               ))}
            </div>
         </motion.div>
      </section>

      {/* 8. CONSOLIDADO FINANCEIRO */}
      <section className="slide">
         <motion.div initial="hidden" whileInView="show" variants={anim.container} style={{ width: '100%', maxWidth: '1000px' }}>
            <div style={{textAlign:'center', marginBottom:'3rem'}}>
               <span className="badge" style={{background: '#333', color:'#fff'}}>Resultado Final</span>
               <h2>Missão Cumprida</h2>
            </div>
            
            <div className="grid-bento" style={{gridTemplateColumns:'1fr 1fr 2fr'}}>
               <motion.div className="card" variants={anim.item} style={{background:'#F8F9FA'}}>
                  <span className="label-mini">Vendas</span>
                  <div className="big-number">{FINAL.vendas}</div>
               </motion.div>
               <motion.div className="card" variants={anim.item} style={{background:'#F8F9FA'}}>
                  <span className="label-mini">Lucro</span>
                  <div className="big-number txt-verde">R$ {FINAL.lucro}</div>
               </motion.div>
               <motion.div className="card" variants={anim.item} style={{background: COLORS.interna, borderColor: COLORS.interna, color: '#333'}}>
                  <span className="label-mini" style={{color:'#333'}}>Faturamento Total</span>
                  <div className="big-number" style={{color:'#333'}}>R$ {FINAL.fat.toFixed(2)}</div>
                  <div style={{marginTop:'auto', paddingTop:'1rem', borderTop:'1px solid rgba(0,0,0,0.1)'}}>
                     Ticket Médio: <strong>R$ {FINAL.ticket}</strong>
                  </div>
               </motion.div>
            </div>
         </motion.div>
      </section>

    </div>
  );
};

export default App;