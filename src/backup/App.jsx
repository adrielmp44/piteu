import React from 'react';
import { motion } from 'framer-motion';
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, 
  AreaChart, Area, CartesianGrid, PieChart, Pie, Legend
} from 'recharts';
import { 
  Tag, TrendingUp, ArrowDown, Package, Activity, Activity as ActivityIcon,
  Zap, Calendar
} from 'lucide-react';
import './App.css';

const App = () => {

  // --- DADOS (MANTIDOS IGUAIS) ---
  const dadosPrevisao = [
    { name: 'Meta Mínima', valor: 2100, color: '#C66B3D' },
    { name: 'Custo Operacional', valor: 1155, color: '#264653' },
  ];

  const precosPlanejados = [
    { modelo: 'T-Shirt Standard', preco: 32.90 },
    { modelo: 'Oversized Street', preco: 37.90 },
  ];

  const KPI_LOTE_1 = {
    vendas: 25,
    faturamento: 877.50,
    lucro: 232.60,
    ticketMedio: 35.10,
    margem: 26.5,
    corPrincipal: '#C66B3D' 
  };

  const KPI_LOTE_2 = {
    vendas: 29, 
    faturamento: 1117.00,
    lucro: 320.00,
    ticketMedio: 38.51,
    margem: 28.6,
    corPrincipal: '#4A7C59' 
  };

  const dadosComparativos = [
    { name: 'Faturamento', Lote1: 877.50, Lote2: 1117.00 },
    { name: 'Vol. Vendas', Lote1: 250, Lote2: 290 }, 
    { name: 'Lucro Líquido', Lote1: 232.60, Lote2: 320.00 },
  ];

  const timelineVendas = [
    { data: '05/12', qtd: 5, fase: 'Lote 1' },
    { data: '06/12', qtd: 1, fase: 'Lote 1' },
    { data: '08/12', qtd: 5, fase: 'Lote 1' },
    { data: '09/12', qtd: 3, fase: 'Lote 1' },
    { data: '10/12', qtd: 11, fase: 'Lote 1 (Pico)' },
    { data: '12/12', qtd: 20, fase: 'Lote 2 (Início)' },
    { data: '16/12', qtd: 8, fase: 'Lote 2' },
  ];

  const distLote1 = [
    { name: 'Street', value: 11, fill: '#264653' },
    { name: 'Retro', value: 14, fill: '#C66B3D' },
  ];

  const distLote2 = [
    { name: 'Street', value: 13, fill: '#264653' },
    { name: 'Retro', value: 3, fill: '#C66B3D' },
    { name: 'Cyberpunk', value: 13, fill: '#4A7C59' },
  ];

  const detalheRetro = [
    { modelo: 'La Belle', qtd: 9, fill: '#C66B3D' },
    { modelo: 'Favo Doce', qtd: 4, fill: '#E9C46A' },
    { modelo: 'Belchior', qtd: 4, fill: '#264653' },
  ];

  const detalheStreet = [
    { modelo: 'Pitéuzinho', qtd: 5, fill: '#264653' },
    { modelo: 'Seu Olhar', qtd: 4, fill: '#2A9D8F' },
    { modelo: 'Tengo Lengo', qtd: 2, fill: '#E9C46A' },
    { modelo: 'Lote 2 (Mix)', qtd: 13, fill: '#888' },
  ];

  const detalheCyber = [
    { modelo: 'Lançamento (12/12)', qtd: 5, fill: '#4A7C59' },
    { modelo: 'Restock (16/12)', qtd: 8, fill: '#2A9D8F' },
  ];

  // --- CONFIGURAÇÃO DE ANIMAÇÕES (SIMPLIFICADA) ---
  // Aqui definimos os "passos de dança" que os elementos vão seguir
  const anim = {
    // O container (pai) orquestra os filhos
    container: {
      hidden: { opacity: 0 },
      show: {
        opacity: 1,
        transition: {
          staggerChildren: 0.2, // Atraso de 0.2s entre cada filho aparecendo
          delayChildren: 0.1
        }
      }
    },
    // O item (filho) só sabe aparecer vindo de baixo
    item: {
      hidden: { opacity: 0, y: 30 },
      show: { 
        opacity: 1, 
        y: 0,
        transition: { type: "spring", stiffness: 50 } // Movimento elástico suave
      }
    },
    // Animação para textos grandes (Títulos)
    title: {
      hidden: { opacity: 0, x: -20 },
      show: { opacity: 1, x: 0, transition: { duration: 0.8 } }
    }
  };

  // Componente Reutilizável com Animação Embutida
  const SlideAnaliseLote = ({ titulo, kpis, dadosPizza, badgeColor, loteNome }) => (
    <section className="slide">
      <motion.div 
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }} // once: true = anima só na primeira vez
        variants={anim.container}
        style={{ width: '100%', maxWidth: '1000px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
      >
        <motion.div variants={anim.item} style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <span className="badge" style={{ background: badgeColor, color: 'white' }}>{loteNome}</span>
          <h2>{titulo}</h2>
        </motion.div>

        <div className="grid-bento">
          {/* Coluna Esquerda: KPIs */}
          <motion.div className="card" variants={anim.item} whileHover={{ scale: 1.02 }}>
            <h3 className="card-header-title">KPIs Financeiros</h3>
            <div className="stats-grid">
              <div className="stat-box">
                <span className="label-mini">Vendas Totais</span>
                <div className="stat-value">{kpis.vendas} <small>un</small></div>
              </div>
              <div className="stat-box">
                <span className="label-mini">Faturamento</span>
                <div className="stat-value" style={{ color: kpis.corPrincipal }}>R$ {kpis.faturamento.toFixed(2)}</div>
              </div>
              <div className="stat-box">
                <span className="label-mini">Lucro Líquido</span>
                <div className="stat-value txt-verde">R$ {kpis.lucro.toFixed(2)}</div>
              </div>
              <div className="stat-box">
                <span className="label-mini">Ticket Médio</span>
                <div className="stat-value">R$ {kpis.ticketMedio.toFixed(2)}</div>
              </div>
            </div>
            <div className="margin-bar-container">
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '5px' }}>
                <span>Margem de Lucro Real</span>
                <strong>{kpis.margem}%</strong>
              </div>
              <div className="progress-bg">
                <motion.div 
                  className="progress-fill" 
                  initial={{ width: 0 }}
                  whileInView={{ width: `${kpis.margem}%` }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  style={{ background: kpis.corPrincipal }}
                />
              </div>
            </div>
          </motion.div>

          {/* Coluna Direita: Mix de Produtos */}
          <motion.div className="card" variants={anim.item} whileHover={{ scale: 1.02 }}>
            <h3 className="card-header-title">Mix de Coleções</h3>
            <div style={{ height: '220px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={dadosPizza} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                    {dadosPizza.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.fill} />)}
                  </Pie>
                  <Tooltip />
                  <Legend verticalAlign="bottom" height={36}/>
                </PieChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );

  return (
    <div className="presentation-container">
      
      {/* SLIDE 1: CAPA */}
      <section className="slide">
        <motion.div 
          initial="hidden" 
          whileInView="show" 
          variants={anim.container}
          style={{ textAlign: 'center' }}
        >
          <motion.span variants={anim.item} className="badge">Transparência Radical • Doc #001</motion.span>
          <motion.h1 variants={anim.title}>O Início da <br/><span className="txt-terra">Pitéu.</span></motion.h1>
          <motion.p variants={anim.item} className="subtitle mx-auto">Do planejamento estratégico aos números reais de produção e vendas.</motion.p>
        </motion.div>
        <motion.div 
          animate={{ y: [0, 10, 0] }} 
          transition={{ repeat: Infinity, duration: 2 }}
          style={{ position: 'absolute', bottom: '40px', opacity: 0.4 }}
        >
          <ArrowDown size={32} color="#C66B3D" />
        </motion.div>
      </section>

      {/* SLIDE 2: PLANEJAMENTO */}
      <section className="slide">
        <motion.div 
          initial="hidden" 
          whileInView="show" 
          variants={anim.container} 
          viewport={{ once: true }}
          style={{ width: '100%', maxWidth: '1000px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
        >
          <motion.div variants={anim.item} style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <span className="badge">Fase 1: Concepção</span>
            <h2>Planejamento Acadêmico</h2>
            <p className="subtitle mx-auto">
              O projeto nasceu na cadeira de <strong>Concepção de Produto</strong>. 
              O objetivo inicial era validar a viabilidade comercial com um MVP enxuto.
            </p>
          </motion.div>

          <div className="grid-bento">
            <motion.div className="card" variants={anim.item} whileHover={{ scale: 1.02 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-azul)' }}>
                <Activity size={20} />
                <span className="card-label">Estimativa Financeira</span>
              </div>
              <div className="big-number">R$ 2.100<small>,00</small></div>
              <p style={{ fontSize: '0.9rem', color: '#666', marginBottom: '1rem' }}>
                Faturamento projetado para validação total do estoque inicial.
              </p>
              <div style={{ height: '140px' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={dadosPrevisao} layout="vertical">
                    <XAxis type="number" hide />
                    <YAxis dataKey="name" type="category" width={100} tick={{fontSize: 12}} />
                    <Tooltip cursor={{fill: 'transparent'}} />
                    <Bar dataKey="valor" barSize={20} radius={[0, 4, 4, 0]}>
                      {dadosPrevisao.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

            <motion.div className="card" variants={anim.item} whileHover={{ scale: 1.02 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-terra)', marginBottom: '1.5rem' }}>
                <Tag size={20} />
                <span className="card-label">Precificação Base</span>
              </div>
              <div className="pricing-list">
                {precosPlanejados.map((item, idx) => (
                  <motion.div 
                    key={idx} 
                    className="price-item"
                    whileHover={{ x: 10, backgroundColor: "#FFF" }} // Pequeno movimento ao passar o mouse na lista
                  >
                    <span className="model-name">{item.modelo}</span>
                    <div className="price-tag">R$ {item.preco.toFixed(2)}</div>
                  </motion.div>
                ))}
              </div>
              <div style={{ marginTop: 'auto', padding: '1rem', background: '#FFFaf0', borderRadius: '8px', fontSize: '0.85rem', color: '#888' }}>
                *Preços calculados considerando custos de produção locais.
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* SLIDE 3: CRONOGRAMA */}
      <section className="slide" style={{ background: '#f8f9fa' }}>
        <motion.div 
           initial="hidden" 
           whileInView="show" 
           variants={anim.container}
           viewport={{ once: true }}
           style={{ width: '100%', maxWidth: '1000px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
        >
          <motion.div variants={anim.item} style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <span className="badge" style={{background: '#333', color: 'white'}}>Execução</span>
            <h2>Cronograma de Vendas</h2>
          </motion.div>

          <motion.div className="card" variants={anim.item} style={{ width: '100%', maxWidth: '1000px', height: '450px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={timelineVendas} margin={{ top: 20, right: 30, left: 10, bottom: 0 }}>
                <defs>
                  <linearGradient id="splitColor" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="60%" stopColor="#C66B3D" stopOpacity={0.8}/>
                    <stop offset="60%" stopColor="#4A7C59" stopOpacity={0.8}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="data" />
                <YAxis />
                <Tooltip contentStyle={{ borderRadius: '10px' }} />
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <Area 
                  type="monotone" 
                  dataKey="qtd" 
                  stroke="#555" 
                  fill="url(#splitColor)" 
                  fillOpacity={1} 
                  animationDuration={2000} // Animação do gráfico mais lenta
                />
                <Legend payload={[
                  { value: 'Lote 01 (Início)', type: 'square', color: '#C66B3D' },
                  { value: 'Lote 02 (Expansão)', type: 'square', color: '#4A7C59' }
                ]}/>
              </AreaChart>
            </ResponsiveContainer>
            <div style={{ display: 'flex', justifyContent: 'space-around', marginTop: '1rem', fontSize: '0.9rem' }}>
              <div style={{color: '#C66B3D'}}><strong>05/12 a 10/12:</strong> Validação Lote 1</div>
              <div style={{color: '#4A7C59'}}><strong>12/12 a 16/12:</strong> Escala Lote 2</div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* SLIDE 4 & 5: ANÁLISE LOTES (Reutilizam o componente animado acima) */}
      <SlideAnaliseLote 
        titulo="Performance: Lote 01" 
        badgeColor="#C66B3D"
        loteNome="Lote 01"
        kpis={KPI_LOTE_1}
        dadosPizza={distLote1}
      />

      <SlideAnaliseLote 
        titulo="Performance: Lote 02" 
        badgeColor="#4A7C59"
        loteNome="Lote 02"
        kpis={KPI_LOTE_2}
        dadosPizza={distLote2}
      />

      {/* SLIDE 6: COMPARAÇÃO */}
      <section className="slide" style={{ background: '#222', color: '#fff' }}>
        <motion.div 
           initial="hidden" 
           whileInView="show" 
           variants={anim.container}
           viewport={{ once: true }}
           style={{ width: '100%', maxWidth: '1000px' }}
        >
          <motion.div variants={anim.item} style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={{ color: '#fff' }}>Lote 01 <span style={{color:'#666'}}>vs</span> Lote 02</h2>
            <p className="subtitle" style={{color: '#999'}}>Comparativo direto de eficiência comercial.</p>
          </motion.div>

          <div className="grid-bento">
            <motion.div className="card" variants={anim.item} style={{ background: '#333', borderColor: '#444' }}>
              <h3 style={{color: '#fff', fontSize: '1.2rem'}}>Evolução de Métricas</h3>
              <div style={{ height: '300px', marginTop: '1rem' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={dadosComparativos}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#444" vertical={false} />
                    <XAxis dataKey="name" tick={{fill: '#ccc'}} axisLine={false} />
                    <YAxis tick={{fill: '#ccc'}} axisLine={false} />
                    <Tooltip contentStyle={{ backgroundColor: '#222', borderColor: '#444', color: '#fff' }} />
                    <Legend />
                    <Bar dataKey="Lote1" name="Lote 01" fill="#C66B3D" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="Lote2" name="Lote 02" fill="#4A7C59" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

            <motion.div variants={anim.item} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', justifyContent: 'center' }}>
               <div className="comparison-row">
                  <span className="comp-label">Crescimento de Vendas</span>
                  <motion.span 
                    className="comp-value txt-verde" 
                    initial={{ scale: 0 }} 
                    whileInView={{ scale: 1 }} 
                    transition={{ type: "spring", stiffness: 200, delay: 0.5 }}
                  >+16%</motion.span>
               </div>
               <div className="comparison-row">
                  <span className="comp-label">Aumento de Faturamento</span>
                  <motion.span 
                    className="comp-value txt-verde"
                    initial={{ scale: 0 }} 
                    whileInView={{ scale: 1 }} 
                    transition={{ type: "spring", stiffness: 200, delay: 0.7 }}
                  >+27%</motion.span>
               </div>
               <div className="comparison-row">
                  <span className="comp-label">Variação Ticket Médio</span>
                  <motion.span 
                    className="comp-value txt-terra"
                    initial={{ scale: 0 }} 
                    whileInView={{ scale: 1 }} 
                    transition={{ type: "spring", stiffness: 200, delay: 0.9 }}
                  >+R$ 3,40</motion.span>
               </div>
               <div style={{ marginTop: '2rem', padding: '1.5rem', border: '1px dashed #555', borderRadius: '12px' }}>
                  <p style={{ fontSize: '0.9rem', color: '#ccc', lineHeight: '1.6' }}>
                    O <strong>Lote 2</strong> demonstrou maior eficiência, impulsionado pela introdução da coleção 
                    <span style={{color: '#4A7C59'}}> Cyberpunk</span>.
                  </p>
               </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* SLIDE 7: COLEÇÃO RETRO */}
      <section className="slide" style={{ background: '#FFFaf0' }}>
        <motion.div 
          initial="hidden" 
          whileInView="show" 
          variants={anim.container}
          style={{ width: '100%', maxWidth: '1000px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
        >
          <motion.h2 variants={anim.title} style={{ color: '#C66B3D' }}>Coleção Retro</motion.h2>
          <motion.p variants={anim.item} className="subtitle">Clássicas e atemporais. A base sólida do Lote 01.</motion.p>
          
          <div className="grid-bento" style={{ marginTop: '2rem' }}>
             <motion.div variants={anim.item} style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <div className="big-number" style={{ color: '#C66B3D' }}>17 un</div>
                <p>Total de peças vendidas combinando os dois ciclos.</p>
                <ul className="feature-list">
                  <li>• Design Nostálgico</li>
                  <li>• Campeã de Vendas no Início</li>
                  <li>• Ticket: R$ 32,90</li>
                </ul>
             </motion.div>
             <motion.div className="card" variants={anim.item} whileHover={{ y: -5 }}>
               <h4 style={{marginBottom: '1rem'}}>Preferência por Estampa</h4>
               <ResponsiveContainer width="100%" height={250}>
                 <BarChart data={detalheRetro} layout="vertical" margin={{left: 20}}>
                    <XAxis type="number" hide />
                    <YAxis dataKey="modelo" type="category" width={80} tick={{fontSize: 12}} />
                    <Tooltip />
                    <Bar dataKey="qtd" fill="#C66B3D" radius={[0, 4, 4, 0]} barSize={30}>
                      {detalheRetro.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.fill} />)}
                    </Bar>
                 </BarChart>
               </ResponsiveContainer>
             </motion.div>
          </div>
        </motion.div>
      </section>

      {/* SLIDE 8: COLEÇÃO STREET */}
      <section className="slide" style={{ background: '#F0F4F8' }}>
        <motion.div 
          initial="hidden" 
          whileInView="show" 
          variants={anim.container}
          style={{ width: '100%', maxWidth: '1000px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
        >
          <motion.h2 variants={anim.title} style={{ color: '#264653' }}>Coleção Street</motion.h2>
          <motion.p variants={anim.item} className="subtitle">Oversized com atitude. O motor do crescimento.</motion.p>
          
          <div className="grid-bento" style={{ marginTop: '2rem' }}>
             <motion.div className="card" variants={anim.item} whileHover={{ y: -5 }}>
               <h4 style={{marginBottom: '1rem'}}>Distribuição de Vendas</h4>
               <ResponsiveContainer width="100%" height={250}>
                 <BarChart data={detalheStreet}>
                    <XAxis dataKey="modelo" tick={{fontSize: 10}} interval={0} />
                    <YAxis hide />
                    <Tooltip />
                    <Bar dataKey="qtd" fill="#264653" radius={[4, 4, 0, 0]}>
                      {detalheStreet.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.fill} />)}
                    </Bar>
                 </BarChart>
               </ResponsiveContainer>
             </motion.div>
             <motion.div variants={anim.item} style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', textAlign: 'right' }}>
                <div className="big-number" style={{ color: '#264653' }}>24 un</div>
                <p>Performance consistente em ambos os lotes.</p>
                <ul className="feature-list" style={{ alignSelf: 'flex-end', textAlign: 'right' }}>
                  <li>Modelagem Oversized •</li>
                  <li>Alta aceitação (Pitéuzinho) •</li>
                  <li>Ticket: R$ 37,90 •</li>
                </ul>
             </motion.div>
          </div>
        </motion.div>
      </section>

      {/* SLIDE 9: COLEÇÃO CYBERPUNK */}
      <section className="slide" style={{ background: '#F0FFF4' }}>
        <motion.div 
          initial="hidden" 
          whileInView="show" 
          variants={anim.container}
          style={{ width: '100%', maxWidth: '1000px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
        >
          <motion.h2 variants={anim.title} style={{ color: '#4A7C59' }}>Coleção Cyberpunk</motion.h2>
          <motion.p variants={anim.item} className="subtitle">A inovação do Lote 02. Aceitação imediata.</motion.p>
          
          <div className="grid-bento" style={{ marginTop: '2rem' }}>
             <motion.div variants={anim.item} style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <div className="big-number" style={{ color: '#4A7C59' }}>13 un</div>
                <p>Vendidas exclusivamente no segundo ciclo.</p>
                <ul className="feature-list">
                  <li>• Estética Futurista</li>
                  <li>• Venda Rápida (Estoque Flash)</li>
                  <li>• Ticket: R$ 37,90</li>
                </ul>
             </motion.div>
             <motion.div className="card" variants={anim.item} whileHover={{ y: -5 }}>
               <h4 style={{marginBottom: '1rem'}}>Velocidade de Venda</h4>
               <ResponsiveContainer width="100%" height={250}>
                  <AreaChart data={detalheCyber}>
                    <XAxis dataKey="modelo" />
                    <Tooltip />
                    <Area type="step" dataKey="qtd" stroke="#4A7C59" fill="#E6F4EA" strokeWidth={3} />
                  </AreaChart>
               </ResponsiveContainer>
               <p style={{fontSize: '0.8rem', textAlign: 'center', marginTop: '10px', color: '#666'}}>
                  Pico de saída no lançamento e reposição.
               </p>
             </motion.div>
          </div>
        </motion.div>
      </section>

    </div>
  );
};

export default App;