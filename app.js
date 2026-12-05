/* =====================================================================
   DON WATT · Simulador y cotizador fotovoltaico
   TE1020 Análisis de Circuitos Eléctricos · Tec de Monterrey, Campus Sinaloa
   Autor: Ricardo Roiz Ibarra (A01744522) · Grupo 302
   Aplicación autocontenida: todos los cálculos corren en el navegador.
   ===================================================================== */
"use strict";

/* ---------------------------------------------------------------------
   1. CATÁLOGO COMERCIAL (fecha de consulta: 04/12/2026)
   --------------------------------------------------------------------- */
const FECHA_CONSULTA = "04/12/2026";
const IVA_PUBLICADO = 0.16; // para convertir precios publicados "con IVA" a "sin IVA"

const PANELES = [
  { id:"LR760HVHL540M", marca:"LONGi", modelo:"Hi-MO X10 Light Design LR7-60HVHL-540M", tec:"Monocristalino HPBC 2.0 (BC), 120 celdas",
    pmax:540, voc:44.88, isc:15.25, vmp:37.11, imp:14.55, eff:23.9, bVoc:-0.200, bPmax:-0.260, coefNota:"ficha LONGi",
    dims:"Ver ficha técnica", garantia:"15 años producto / 30 años potencia", pallet:36, sku:"LR760HVHL540M/36PALLET",
    precio:{cuenta:89929.33, especial:150122.41, lista:167806.08},
    url:"https://www.syscom.mx/products/255488",
    ficha:"https://couleenergy.com/wp-content/uploads/2025/09/Hi-MO-X10-Guardian-535-560W-Light-Design-LR7-60HVHL.pdf" },
  { id:"LP182210M66QNB660W", marca:"Leapton", modelo:"L-TOPCon LP182*210-M-66Q-NB 660 W", tec:"TOPCon tipo N bifacial, doble vidrio, 132 celdas",
    pmax:660, voc:51.12, isc:16.10, vmp:42.86, imp:15.40, eff:24.43, bVoc:-0.25, bPmax:-0.30, coefNota:"valor típico serie Leapton NB",
    dims:"2382 × 1134 × 30 mm", garantia:"25 años producto", pallet:37, sku:"LP182*210M66QNB660W/37PALLET",
    precio:{cuenta:88186.89, especial:147213.70, lista:161038.79},
    url:"https://www.syscom.mx/products/261272",
    ficha:"https://www.syscom.mx/productosinfo/254512" },
  { id:"LR772HVH645M", marca:"LONGi", modelo:"Hi-MO X10 Explorer LR7-72HVH-645M", tec:"Monocristalino HPBC 2.0 (BC), 144 celdas",
    pmax:645, voc:53.80, isc:15.21, vmp:44.46, imp:14.51, eff:23.9, bVoc:-0.200, bPmax:-0.260, coefNota:"ficha LONGi",
    dims:"2382 × 1134 × 30 mm", garantia:"15 años producto / 30 años potencia", pallet:36, sku:"LR772HVH645M/36PALLET",
    precio:{cuenta:82489.05, especial:137702.07, lista:156012.47},
    url:"https://www.syscom.mx/products/255479",
    ficha:"https://xlstore.exelsolar.com/Multimedia/FichaTecnica/LR7-72HVH-645M_FichaTecnica.pdf" },
  { id:"LP210210M66NB730W", marca:"Leapton", modelo:"LP210*210-M-66-NB 730 W", tec:"TOPCon tipo N bifacial, doble vidrio, 132 celdas",
    pmax:730, voc:49.4, isc:18.74, vmp:41.4, imp:17.63, eff:23.5, bVoc:-0.25, bPmax:-0.30, coefNota:"valor típico serie Leapton NB",
    dims:"2384 × 1303 × 33 mm", garantia:"25 años producto", pallet:34, sku:"LP210210M66NB730W/34PALLET",
    precio:{cuenta:80148.23, especial:133794.46, lista:155301.12},
    url:"https://www.syscom.mx/products/261478",
    ficha:"https://www.syscom.mx/productosinfo/247256" },
  { id:"LR772HVHF645M", marca:"LONGi", modelo:"Hi-MO X10 Anti-dust LR7-72HVHF-645M", tec:"Monocristalino HPBC 2.0, marco antipolvo, 144 celdas",
    pmax:645, voc:53.80, isc:15.21, vmp:44.46, imp:14.51, eff:23.9, bVoc:-0.200, bPmax:-0.260, coefNota:"ficha LONGi",
    dims:"2382 × 1134 × 30 mm", garantia:"15 años producto / 30 años potencia", pallet:35, sku:"LR772HVHF645M/35PALLET",
    precio:{cuenta:80119.18, especial:133745.97, lista:168386.40},
    url:"https://www.syscom.mx/products/255487",
    ficha:"https://cdn.enfsolar.com/z/pp/2024/11/vg16v57rf66fej/lr-7-72-hvhf-640-670-m-30-30-and-15-guardian-bgv-02-20241118.pdf" },
  { id:"LP182210M66NB620WBLK", marca:"Leapton", modelo:"LP182*210-M-66-NB 620 W Full Black", tec:"TOPCon tipo N bifacial, doble vidrio, 132 celdas",
    pmax:620, voc:49.75, isc:15.93, vmp:41.06, imp:15.10, eff:22.95, bVoc:-0.25, bPmax:-0.30, coefNota:"ficha Leapton NB",
    dims:"2382 × 1134 × 30 mm", garantia:"25 años producto", pallet:37, sku:"LP182*210M66NB620WBLK/37PALLET",
    precio:{cuenta:75834.75, especial:126593.81, lista:148605.91},
    url:"https://www.syscom.mx/products/261271",
    ficha:"https://www.syscom.mx/productosinfo/254579" }
];

const INVERSORES = [
  { id:"HYS6", marca:"Hoymiles", modelo:"HYS-6.0LV-USG1", tipo:"Híbrido interconectado (on-grid / off-grid / UPS)",
    pac:6000, pdcMax:9000, vdcMax:550, vmpptMin:125, vmpptMax:500, vStart:150, nMppt:2, strPorMppt:1, iMaxMppt:16, iscMaxMppt:20,
    vBatMin:40, vBatMax:60, iBat:100, pOffPico:9600, eff:0.97, vac:"220/240 Vca", garantia:"3 años (SYSCOM)",
    precioPub:42299.00, ivaIncl:false, fuente:"CompuExpress Tijuana",
    url:"https://compuexpresstijuana.com.mx/producto/inversor-hibrido-interactivo-para-interconexion-a-la-red-electrica-de-cfe-de-6-kw-con-salida-de-220-vca-hoymiles-hys6-0lvusg1/",
    alt:"E-Tech $55,507.50 c/IVA", syscom:"https://www.syscom.mx/products/242247",
    ficha:"https://hoymiles-oss.yongsy.com/uploads/2025/04/HYS-(3.8-11.5)LV-USG1-Series_Datasheet_EN_V1.8.pdf",
    notaPrecio:"La tienda no indica si incluye IVA; se le suma IVA (supuesto conservador)." },
  { id:"HYS96", marca:"Hoymiles", modelo:"HYS-9.6LV-USG1", tipo:"Híbrido interconectado (on-grid / off-grid / UPS)",
    pac:9600, pdcMax:14400, vdcMax:550, vmpptMin:125, vmpptMax:500, vStart:150, nMppt:2, strPorMppt:2, iMaxMppt:32, iscMaxMppt:40,
    vBatMin:40, vBatMax:60, iBat:200, pOffPico:19200, eff:0.97, vac:"220/240 Vca", garantia:"3 años (SYSCOM)",
    precioPub:80228.91, ivaIncl:true, fuente:"E-Tech",
    url:"https://etech.mx/producto/hys9-6lvusg1/",
    alt:"", syscom:"https://www.syscom.mx/products/221662",
    ficha:"https://hoymiles-oss.yongsy.com/uploads/2025/04/HYS-(3.8-11.5)LV-USG1-Series_Datasheet_EN_V1.8.pdf",
    notaPrecio:"Precio publicado con IVA incluido." }
];

const BATERIAS = [
  { id:"V5", marca:"Pytes", modelo:"V5° (V5BATTERY)", quimica:"LiFePO4 (litio ferrofosfato)",
    v:51.2, ah:100, kwh:5.12, dod:0.90, iCont:100, vMin:44.8, vMax:57.6, maxPar:3, ciclos:"6,000 ciclos al 90% DoD", garantia:"10 años",
    precioPub:25363.42, ivaIncl:true, fuente:"Grupo Reysa", url:"https://gruporeysa.com.mx/producto/pytes-v5battery/",
    alt:"Wireless Shop $26,074.68 c/IVA · Protecno $26,969.50 c/IVA", syscom:"https://www.syscom.mx/products/230485",
    notaPar:"hasta 3 en paralelo sin barras colectoras; más unidades requieren barra colectora (BUSBAR)", disponible:true },
  { id:"EBOX", marca:"Pytes", modelo:"E-BOX 48100R (rack 2.6U)", quimica:"LiFePO4 (litio ferrofosfato)",
    v:51.2, ah:100, kwh:5.12, dod:0.90, iCont:100, vMin:47.5, vMax:57.6, maxPar:16, ciclos:"6,000 ciclos", garantia:"10 años",
    precioPub:27808.65, ivaIncl:true, fuente:"Protecno (agotado al consultar)", url:"https://protecno.mx/videovigilancia/246079-ebox48100r-batera-de-litio-hierro-fosfato-de-512-kwh-512-vcc-100ah-ebox48100r.html",
    alt:"Cyberpuerta: agotado", syscom:"https://www.syscom.mx/products/230476",
    notaPar:"hasta 16 en paralelo", disponible:false }
];

/* Factores estacionales de HSP para Culiacán (NASA POWER vía ProfileSolar):
   invierno 5.24, primavera 8.07, verano 7.07, otoño 5.87 kWh/kWp·día */
const ESTACION = { inv:5.24, pri:8.07, ver:7.07, oto:5.87 };
const MESES = ["Ene","Feb","Mar","Abr","May","Jun","Jul","Ago","Sep","Oct","Nov","Dic"];
const DIAS_MES = [31,28,31,30,31,30,31,31,30,31,30,31];
const EST_MES = ["inv","inv","pri","pri","pri","ver","ver","ver","oto","oto","oto","inv"];

/* ---------------------------------------------------------------------
   2. CASO DE ESTUDIO (estado por defecto)
   --------------------------------------------------------------------- */
const DEFAULT = () => ({
  v: 4,
  proyecto: "Sistema fotovoltaico híbrido para aula escolar",
  cliente: "Tecnológico de Monterrey, Campus Sinaloa",
  ubicacion: "Culiacán, Sinaloa, México",
  alumno: "Ricardo Roiz Ibarra",
  matricula: "A01744522",
  grupo: "302",
  folio: "DW-2026-302",
  fecha: "2026-12-05",
  firma: "Don Watt",
  diasMes: 22, mesesAnio: 10,
  equipos: [
    { n:"Minisplit tipo cassette 3 TR (36,000 BTU/h)", q:1, w:3500, h:6, r:false },
    { n:"Luminaria LED industrial", q:7, w:50, h:6, r:true },
    { n:"Proyector", q:1, w:300, h:5, r:true },
    { n:"Contactos en uso: laptops y celulares (8 de 18)", q:8, w:65, h:6, r:true }
  ],
  panelId: "LR772HVH645M", hsp: 5.8, pr: 0.78, metodo: "diario", cobertura: 100, excedentes: "campus",
  arregloModo: "auto", nsManual: 5, npManual: 2, tMin: 5, tCellMax: 70,
  inversorId: "HYS6",
  bateriaId: "V5", autonomia: 4,
  nivelPrecio: "cuenta",
  precios: {},           // precios publicados editados por el usuario {id: valor}
  tarifa: 2.80, bos: 25, iva: 16, incTarifa: 4, degradacion: 0.4
});

/* ---------------------------------------------------------------------
   3. UTILIDADES
   --------------------------------------------------------------------- */
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const num = v => { const x = parseFloat(v); return isFinite(x) ? x : 0; };
const fmt = (n, d = 0) => (isFinite(n) ? n : 0).toLocaleString("es-MX", { minimumFractionDigits: d, maximumFractionDigits: d });
const mxn = (n, d = 0) => "$" + fmt(n, d);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
const byId = (arr, id) => arr.find(x => x.id === id) || arr[0];
const KEY = "donwatt_v4";
let S = DEFAULT();

function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
function load() {
  try {
    const d = JSON.parse(localStorage.getItem(KEY) || "null");
    if (d && d.v === DEFAULT().v) S = Object.assign(DEFAULT(), d);
  } catch (e) {}
}
function precioPub(item) { return S.precios[item.id] !== undefined ? num(S.precios[item.id]) : item.precioPub; }
function sinIva(item) { const p = precioPub(item); return item.ivaIncl ? p / (1 + IVA_PUBLICADO) : p; }
function precioPanel(p) { return p.precio[S.nivelPrecio] / p.pallet; }

/* ---------------------------------------------------------------------
   4. MOTOR DE CÁLCULO
   --------------------------------------------------------------------- */
function compute() {
  const R = {};
  const pan = byId(PANELES, S.panelId), inv = byId(INVERSORES, S.inversorId), bat = byId(BATERIAS, S.bateriaId);
  R.pan = pan; R.inv = inv; R.bat = bat;

  /* ---- 4.1 Consumo ---- */
  R.eq = S.equipos.map(e => ({ ...e, pT: e.q * e.w, wh: e.q * e.w * e.h }));
  R.pInst = R.eq.reduce((s, e) => s + e.pT, 0) / 1000;            // kW
  R.eDia = R.eq.reduce((s, e) => s + e.wh, 0) / 1000;             // kWh/día
  R.eMes = R.eDia * S.diasMes;                                     // kWh/mes
  R.eAnio = R.eMes * S.mesesAnio;                                  // kWh/año
  R.hProm = R.pInst > 0 ? R.eDia / R.pInst : 0;                   // h equivalentes a plena carga
  R.pResp = R.eq.filter(e => e.r).reduce((s, e) => s + e.pT, 0) / 1000; // kW respaldados
  R.eRespDia = R.eq.filter(e => e.r).reduce((s, e) => s + e.wh, 0) / 1000;

  /* ---- 4.2 Paneles ---- */
  const cob = S.cobertura / 100;
  R.yieldKwp = S.hsp * S.pr * 365;                                 // kWh/kWp·año
  R.kwpReq = S.metodo === "anual"
    ? (R.eAnio * cob) / R.yieldKwp
    : (R.eDia * cob) / (S.hsp * S.pr);
  R.nReq = Math.max(1, Math.ceil(R.kwpReq * 1000 / pan.pmax - 1e-9));
  R.kwpAlt = S.metodo === "anual" ? (R.eDia * cob) / (S.hsp * S.pr) : (R.eAnio * cob) / R.yieldKwp;
  R.nAlt = Math.max(1, Math.ceil(R.kwpAlt * 1000 / pan.pmax - 1e-9));

  // factores de temperatura
  R.fVocFrio = 1 + pan.bVoc / 100 * (S.tMin - 25);
  R.fVmpCal = 1 + pan.bPmax / 100 * (S.tCellMax - 25);
  const maxStr = inv.nMppt * inv.strPorMppt;
  const evalCfg = (ns, np) => {
    const spm = Math.ceil(np / inv.nMppt);
    const c = {
      ns, np, n: ns * np, spm,
      vocStc: ns * pan.voc, vmpStc: ns * pan.vmp,
      vocFrio: ns * pan.voc * R.fVocFrio,
      vmpCal: ns * pan.vmp * R.fVmpCal,
      vmpFrio: ns * pan.vmp * R.fVocFrio,
      iImpArr: np * pan.imp, iIscArr: np * pan.isc,
      iImpMppt: spm * pan.imp, iIscMppt: spm * pan.isc,
      pArr: ns * np * pan.pmax
    };
    c.okV = c.vocFrio <= inv.vdcMax && c.vmpCal >= inv.vmpptMin && c.vmpFrio <= inv.vmpptMax;
    c.okI = c.iIscMppt <= inv.iscMaxMppt && np <= maxStr;
    return c;
  };
  let cfg = null;
  if (S.arregloModo === "manual") {
    cfg = evalCfg(Math.max(1, Math.round(S.nsManual)), Math.max(1, Math.round(S.npManual)));
  } else {
    for (let np = 1; np <= maxStr; np++) {
      const c = evalCfg(Math.ceil(R.nReq / np), np);
      if (c.okV && c.okI) { cfg = c; break; }
    }
    if (!cfg) { // ninguna configuración cumple: se elige la de menor voltaje en frío que no exceda cadenas
      let best = null;
      for (let np = 1; np <= maxStr; np++) {
        const c = evalCfg(Math.ceil(R.nReq / np), np);
        if (!best || (c.vocFrio <= inv.vdcMax && best.vocFrio > inv.vdcMax)) best = c;
      }
      cfg = best;
    }
  }
  R.cfg = cfg;
  R.n = cfg.n; R.kwp = cfg.pArr / 1000;
  R.eGenAnio = R.kwp * R.yieldKwp;
  R.eGenDia = R.kwp * S.hsp * S.pr;
  const sumF = MESES.reduce((s, m, i) => s + ESTACION[EST_MES[i]] * DIAS_MES[i], 0);
  R.genMes = MESES.map((m, i) => R.eGenAnio * ESTACION[EST_MES[i]] * DIAS_MES[i] / sumF);
  R.consMes = MESES.map(() => R.eAnio / 12);

  /* ---- 4.3 Verificación del inversor ---- */
  const ck = [];
  const add = (nombre, valor, limite, est, nota) => ck.push({ nombre, valor, limite, est, nota });
  add("Voltaje máx. de circuito abierto (Voc corregido a " + S.tMin + " °C)", fmt(cfg.vocFrio, 1) + " V", "≤ " + inv.vdcMax + " V",
      cfg.vocFrio <= inv.vdcMax ? "ok" : "bad", "Si se excede, el inversor se puede dañar en una mañana fría.");
  add("Voltaje de operación mínimo (Vmp a " + S.tCellMax + " °C de celda)", fmt(cfg.vmpCal, 1) + " V", "≥ " + inv.vmpptMin + " V (MPPT)",
      cfg.vmpCal >= inv.vmpptMin ? "ok" : "bad", "Con calor el voltaje baja; debe seguir dentro del rango MPPT.");
  add("Voltaje de operación máximo (Vmp a " + S.tMin + " °C)", fmt(cfg.vmpFrio, 1) + " V", "≤ " + inv.vmpptMax + " V (MPPT)",
      cfg.vmpFrio <= inv.vmpptMax ? "ok" : "warn", "Arriba del rango MPPT el inversor no extrae la máxima potencia.");
  add("Voltaje de arranque (Voc a 25 °C)", fmt(cfg.vocStc, 1) + " V", "≥ " + inv.vStart + " V",
      cfg.vocStc >= inv.vStart ? "ok" : "warn", "Voltaje para que el inversor encienda en la mañana.");
  add("Cadenas por MPPT", cfg.spm + " (de " + cfg.np + " cadena" + (cfg.np > 1 ? "s" : "") + " en " + Math.min(cfg.np, inv.nMppt) + " MPPT)", "≤ " + inv.strPorMppt + " por MPPT · " + inv.nMppt + " MPPT",
      (cfg.spm <= inv.strPorMppt && cfg.np <= maxStr) ? "ok" : "bad", "Número de entradas físicas del inversor.");
  add("Corriente de operación por MPPT (Imp)", fmt(cfg.iImpMppt, 2) + " A", "≤ " + inv.iMaxMppt + " A",
      cfg.iImpMppt <= inv.iMaxMppt ? "ok" : "warn", "Si se excede, el inversor limita (recorta) la potencia; no se daña.");
  add("Corriente de cortocircuito por MPPT (Isc)", fmt(cfg.iIscMppt, 2) + " A", "≤ " + inv.iscMaxMppt + " A",
      cfg.iIscMppt <= inv.iscMaxMppt ? "ok" : "bad", "Límite de seguridad de la entrada de CD.");
  add("Potencia del arreglo FV", fmt(cfg.pArr) + " W", "≤ " + fmt(inv.pdcMax) + " W (máx. FV recomendada)",
      cfg.pArr <= inv.pdcMax ? "ok" : "bad", "Potencia de paneles que acepta el inversor.");
  R.dcac = cfg.pArr / inv.pac;
  add("Relación CD/CA (Parreglo / Pinversor)", fmt(R.dcac, 2), "0.80 – 1.30 recomendado",
      (R.dcac >= 0.8 && R.dcac <= 1.3) ? "ok" : (R.dcac < 0.8 ? "info" : "warn"), R.dcac < 0.8 ? "Inversor con margen: permite crecer el arreglo después." : "Aprovechamiento del inversor.");
  add("Voltaje del banco de baterías", fmt(bat.v, 1) + " V nominal (" + bat.vMin + "–" + bat.vMax + " V)", inv.vBatMin + "–" + inv.vBatMax + " V",
      (bat.vMin >= inv.vBatMin && bat.vMax <= inv.vBatMax) ? "ok" : "bad", "Bus de baterías de 48 V del inversor.");
  add("Potencia de las cargas respaldadas", fmt(R.pResp * 1000) + " W", "≤ " + fmt(inv.pac) + " W (salida off-grid continua)",
      R.pResp * 1000 <= inv.pac ? "ok" : "bad", "Lo que el inversor puede alimentar desde baterías en un apagón.");
  add("Demanda total del aula", fmt(R.pInst * 1000) + " W", "Red CFE + inversor " + fmt(inv.pac) + " W",
      R.pInst * 1000 <= inv.pac ? "ok" : "info", "Conectado a CFE, la red cubre lo que falte; el minisplit no se respalda.");
  R.checks = ck;
  R.estado = ck.some(c => c.est === "bad") ? "bad" : ck.some(c => c.est === "warn") ? "warn" : "ok";

  /* ---- 4.4 Baterías ---- */
  const etaB = 0.95; // eficiencia de ida y vuelta LiFePO4 (≥95% ficha Pytes)
  R.etaB = etaB;
  R.eResp = R.pResp * S.autonomia;                                  // kWh que deben entregar las baterías
  R.eBatNomReq = R.eResp / (bat.dod * etaB * inv.eff);              // kWh nominales requeridos
  R.nb = Math.max(1, Math.ceil(R.eBatNomReq / bat.kwh - 1e-9));
  R.bankV = bat.v; R.bankAh = R.nb * bat.ah; R.bankKwh = R.nb * bat.kwh; R.bankUtil = R.bankKwh * bat.dod;
  R.autResp = R.pResp > 0 ? R.bankUtil * etaB * inv.eff / R.pResp : 0;    // h
  R.autAula = R.pInst > 0 ? R.bankUtil * etaB * inv.eff / R.pInst : 0;    // h a demanda plena
  R.iDescarga = R.pResp * 1000 / (bat.v * inv.eff);                // A en CD
  R.iBancoMax = R.nb * bat.iCont;
  R.horasCarga = R.kwp > 0 ? R.bankKwh / (R.kwp * S.pr) : 0;        // h de sol pico para recargar
  const bc = [];
  bc.push({ nombre:"Corriente de descarga en apagón", valor:fmt(R.iDescarga, 1) + " A", limite:"≤ " + fmt(Math.min(inv.iBat, R.iBancoMax)) + " A (inversor " + inv.iBat + " A · banco " + R.iBancoMax + " A)",
    est: R.iDescarga <= Math.min(inv.iBat, R.iBancoMax) ? "ok" : "bad" });
  bc.push({ nombre:"Baterías en paralelo", valor:R.nb + " unidades", limite:"≤ " + bat.maxPar + " (" + bat.notaPar + ")",
    est: R.nb <= bat.maxPar ? "ok" : "warn" });
  bc.push({ nombre:"Voltaje del banco", valor:fmt(R.bankV, 1) + " V", limite:"Bus de " + inv.vBatMin + "–" + inv.vBatMax + " V", est:"ok" });
  bc.push({ nombre:"Disponibilidad comercial", valor:bat.disponible ? "En existencia" : "Agotado al consultar", limite:"—", est: bat.disponible ? "ok" : "warn" });
  R.batChecks = bc;

  /* ---- 4.5 Economía ---- */
  R.pu = precioPanel(pan);
  const it = [];
  it.push({ c:"Módulos fotovoltaicos", d:pan.marca + " " + pan.modelo, q:R.n, u:R.pu, f:"SYSCOM (pallet ÷ " + pan.pallet + " pzas)" });
  it.push({ c:"Inversor híbrido", d:inv.marca + " " + inv.modelo, q:1, u:sinIva(inv), f:inv.fuente });
  it.push({ c:"Baterías LiFePO4", d:bat.marca + " " + bat.modelo, q:R.nb, u:sinIva(bat), f:bat.fuente });
  it.forEach(x => x.t = x.q * x.u);
  R.equipo = it.reduce((s, x) => s + x.t, 0);
  R.bosCost = R.equipo * S.bos / 100;
  it.push({ c:"Balance del sistema", d:"Estructura, cableado CD/CA, protecciones, tierra física, monitoreo y mano de obra (" + S.bos + "% del equipo)", q:1, u:R.bosCost, t:R.bosCost, f:"Estimación" });
  R.items = it;
  R.subtotal = R.equipo + R.bosCost;
  R.ivaCost = R.subtotal * S.iva / 100;
  R.total = R.subtotal + R.ivaCost;
  R.costoWp = R.kwp > 0 ? R.total / (R.kwp * 1000) : 0;
  const aprov = g => S.excedentes === "campus" ? g : Math.min(g, R.eAnio);
  R.eAprov = aprov(R.eGenAnio);
  R.excedente = Math.max(0, R.eGenAnio - R.eAnio);
  R.coberturaReal = R.eAnio > 0 ? R.eAprov / R.eAnio : 0;
  R.ahorroAnio = R.eAprov * S.tarifa;
  R.ahorroMes = R.ahorroAnio / 12;
  R.gastoActual = R.eAnio * S.tarifa;
  R.payback = R.ahorroAnio > 0 ? R.total / R.ahorroAnio : Infinity;
  // flujo a 25 años con incremento de tarifa y degradación
  let acum = -R.total, pb2 = null; R.flujo = [{ y:0, a:0, acum }];
  let ah25 = 0;
  for (let y = 1; y <= 25; y++) {
    const gen = R.eGenAnio * Math.pow(1 - S.degradacion / 100, y - 1);
    const a = aprov(gen) * S.tarifa * Math.pow(1 + S.incTarifa / 100, y - 1);
    const prev = acum; acum += a; ah25 += a;
    if (pb2 === null && acum >= 0) pb2 = (y - 1) + (-prev) / a;
    R.flujo.push({ y, a, acum });
  }
  R.payback2 = pb2; R.ahorro25 = ah25; R.beneficio25 = acum;
  return R;
}

/* ---------------------------------------------------------------------
   5. GRÁFICAS SVG (sin librerías externas: funcionan en pantalla y PDF)
   --------------------------------------------------------------------- */
const TH = {
  dark:  { txt:"#E8EDF7", mut:"#8B97B3", grid:"#243050", a:"#FFB81C", b:"#3DDC97", c:"#7AA2FF", neg:"#FF6B6B", bg:"#0B1220" },
  light: { txt:"#0B1B33", mut:"#5E6B85", grid:"#E3E8F0", a:"#FFB81C", b:"#12946A", c:"#2D5BD8", neg:"#D23C3C", bg:"#FFFFFF" }
};
function niceStep(v) { if (v <= 0) return 1; const p = Math.pow(10, Math.floor(Math.log10(v))); const n = v / p; return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10) * p; }
function niceScale(v, n = 4) { const st = niceStep(Math.max(v, 1e-9) / n); return { step: st, max: Math.ceil(Math.max(v, 1e-9) / st - 1e-9) * st, k: Math.ceil(Math.max(v, 1e-9) / st - 1e-9) }; }
function hbars(items, { theme = "light", unit = "", w = 640, dec = 1 } = {}) {
  const t = TH[theme], rowH = 30, left = 230, top = 10, h = top + items.length * rowH + 26;
  const sc = niceScale(Math.max(...items.map(i => i.v), 0.001)), max = sc.max, sx = (w - left - 90) / max;
  let s = `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" font-family="Archivo,Arial,sans-serif">`;
  for (let k = 0; k <= sc.k; k++) { const x = left + sx * sc.step * k; s += `<line x1="${x}" y1="${top}" x2="${x}" y2="${h - 22}" stroke="${t.grid}"/><text x="${x}" y="${h - 8}" fill="${t.mut}" font-size="11" text-anchor="middle">${fmt(sc.step * k, sc.step < 1 ? 1 : 0)}</text>`; }
  items.forEach((it, i) => {
    const y = top + i * rowH + 5, bw = Math.max(1, it.v * sx), lab = it.l.length > 34 ? it.l.slice(0, 33) + "…" : it.l;
    s += `<text x="${left - 8}" y="${y + 14}" fill="${t.txt}" font-size="12" text-anchor="end">${esc(lab)}</text>`;
    s += `<rect x="${left}" y="${y}" width="${bw}" height="19" rx="4" fill="${it.c || t.a}"/>`;
    s += `<text x="${left + bw + 6}" y="${y + 14}" fill="${t.txt}" font-size="11.5" font-weight="600">${fmt(it.v, dec)} ${unit}</text>`;
  });
  return s + `</svg>`;
}
function groupBars(labels, series, { theme = "light", unit = "", w = 640, h = 270 } = {}) {
  const t = TH[theme], L = 52, R = 12, T = 30, B = 26, pw = w - L - R, ph = h - T - B;
  const sc = niceScale(Math.max(...series.flatMap(s => s.v), 0.001)), max = sc.max, gw = pw / labels.length, bw = (gw * 0.72) / series.length;
  let s = `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" font-family="Archivo,Arial,sans-serif">`;
  for (let k = 0; k <= sc.k; k++) { const y = T + ph - ph * k / sc.k; s += `<line x1="${L}" y1="${y}" x2="${w - R}" y2="${y}" stroke="${t.grid}"/><text x="${L - 6}" y="${y + 4}" fill="${t.mut}" font-size="10.5" text-anchor="end">${fmt(sc.step * k)}</text>`; }
  s += `<text x="${L}" y="12" fill="${t.mut}" font-size="10.5">${esc(unit)}</text>`;
  labels.forEach((lb, i) => {
    series.forEach((se, j) => { const v = se.v[i], bh = ph * v / max, x = L + i * gw + gw * 0.14 + j * bw; s += `<rect x="${x}" y="${T + ph - bh}" width="${bw - 1}" height="${bh}" rx="2" fill="${se.c}"/>`; });
    s += `<text x="${L + i * gw + gw / 2}" y="${h - 8}" fill="${t.mut}" font-size="10.5" text-anchor="middle">${lb}</text>`;
  });
  let lx = w - R - 10; series.slice().reverse().forEach(se => { const tw = se.n.length * 6.2 + 22; lx -= tw; s += `<rect x="${lx}" y="3" width="11" height="11" rx="2" fill="${se.c}"/><text x="${lx + 15}" y="13" fill="${t.txt}" font-size="11">${esc(se.n)}</text>`; });
  return s + `</svg>`;
}
function cashChart(flujo, { theme = "light", w = 640, h = 270, payback = null } = {}) {
  const t = TH[theme], L = 62, R = 12, T = 18, B = 26, pw = w - L - R, ph = h - T - B;
  const vals = flujo.map(f => f.acum), mx = Math.max(...vals, 1), mn = Math.min(...vals, 0);
  const st = niceStep((mx - mn) / 5), top = Math.ceil(mx / st) * st, bot = Math.floor(mn / st) * st, rng = (top - bot) || 1, Y = v => T + ph * (top - v) / rng, bw = pw / flujo.length;
  let s = `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" font-family="Archivo,Arial,sans-serif">`;
  for (let v = bot; v <= top + 1e-6; v += st) { const y = Y(v); s += `<line x1="${L}" y1="${y}" x2="${w - R}" y2="${y}" stroke="${t.grid}"/><text x="${L - 6}" y="${y + 4}" fill="${t.mut}" font-size="10" text-anchor="end">${fmt(v / 1000)}k</text>`; }
  flujo.forEach((f, i) => { const y0 = Y(0), y1 = Y(f.acum), x = L + i * bw + 1.5; s += `<rect x="${x}" y="${Math.min(y0, y1)}" width="${bw - 3}" height="${Math.max(1, Math.abs(y1 - y0))}" rx="2" fill="${f.acum < 0 ? t.neg : t.b}" opacity="0.9"/>`; if (i % 5 === 0) s += `<text x="${x + bw / 2}" y="${h - 8}" fill="${t.mut}" font-size="10.5" text-anchor="middle">${f.y}</text>`; });
  s += `<line x1="${L}" y1="${Y(0)}" x2="${w - R}" y2="${Y(0)}" stroke="${t.txt}" stroke-width="1.2"/>`;
  if (payback !== null && payback <= 25) { const x = L + (payback + 0.5) * bw; s += `<line x1="${x}" y1="${T}" x2="${x}" y2="${T + ph}" stroke="${t.a}" stroke-dasharray="4 3" stroke-width="1.6"/><text x="${x + 5}" y="${T + 12}" fill="${t.a}" font-size="11" font-weight="700">Recuperación ≈ ${fmt(payback, 1)} años</text>`; }
  s += `<text x="${w - R}" y="${T - 6}" fill="${t.mut}" font-size="10" text-anchor="end">MXN acumulados · eje x: años</text>`;
  return s + `</svg>`;
}
function donut(parts, { theme = "light", w = 320, h = 200 } = {}) {
  const t = TH[theme], cx = 95, cy = h / 2, r = 72, ri = 44, tot = parts.reduce((s, p) => s + p.v, 0) || 1;
  let a0 = -Math.PI / 2, s = `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" font-family="Archivo,Arial,sans-serif">`;
  parts.forEach((p, i) => {
    const a1 = a0 + 2 * Math.PI * p.v / tot, lg = a1 - a0 > Math.PI ? 1 : 0;
    const P = (a, rr) => `${cx + rr * Math.cos(a)},${cy + rr * Math.sin(a)}`;
    s += `<path d="M${P(a0, r)} A${r},${r} 0 ${lg} 1 ${P(a1, r)} L${P(a1, ri)} A${ri},${ri} 0 ${lg} 0 ${P(a0, ri)}Z" fill="${p.c}"/>`;
    s += `<rect x="190" y="${28 + i * 36}" width="12" height="12" rx="3" fill="${p.c}"/><text x="208" y="${38 + i * 36}" fill="${t.txt}" font-size="11.5">${esc(p.l)}</text><text x="208" y="${52 + i * 36}" fill="${t.mut}" font-size="10.5">${fmt(100 * p.v / tot, 1)}%</text>`;
    a0 = a1;
  });
  return s + `</svg>`;
}
function stringSvg(cfg, pan, inv, { theme = "light", w = 460 } = {}) {
  const t = TH[theme], ns = cfg.ns, np = cfg.np, cw = Math.min(34, (w - 150) / ns - 6), chh = cw * 1.5, rowH = chh + 26, h = 30 + np * rowH + 10;
  let s = `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" font-family="Archivo,Arial,sans-serif">`;
  s += `<text x="0" y="14" fill="${t.mut}" font-size="11">${np} cadena${np > 1 ? "s" : ""} × ${ns} paneles en serie = ${ns * np} paneles</text>`;
  const ix = w - 92, iy = 30, ih = np * rowH - 16;
  s += `<rect x="${ix}" y="${iy}" width="88" height="${ih}" rx="8" fill="none" stroke="${t.a}" stroke-width="2"/><text x="${ix + 44}" y="${iy + ih / 2 - 4}" fill="${t.txt}" font-size="11" text-anchor="middle" font-weight="700">Inversor</text><text x="${ix + 44}" y="${iy + ih / 2 + 11}" fill="${t.mut}" font-size="10" text-anchor="middle">${esc(inv.modelo)}</text>`;
  for (let j = 0; j < np; j++) {
    const y = 30 + j * rowH;
    for (let i = 0; i < ns; i++) {
      const x = 4 + i * (cw + 6);
      s += `<rect x="${x}" y="${y}" width="${cw}" height="${chh}" rx="3" fill="${theme === "dark" ? "#16213b" : "#F4F7FB"}" stroke="${t.a}" stroke-width="1.4"/>`;
      s += `<line x1="${x + cw / 2}" y1="${y + 3}" x2="${x + cw / 2}" y2="${y + chh - 3}" stroke="${t.a}" stroke-width=".6" opacity=".6"/><line x1="${x + 3}" y1="${y + chh / 2}" x2="${x + cw - 3}" y2="${y + chh / 2}" stroke="${t.a}" stroke-width=".6" opacity=".6"/>`;
      if (i < ns - 1) s += `<line x1="${x + cw}" y1="${y + chh / 2}" x2="${x + cw + 6}" y2="${y + chh / 2}" stroke="${t.txt}" stroke-width="1.4"/>`;
    }
    const xe = 4 + ns * (cw + 6) - 6;
    s += `<path d="M${xe} ${y + chh / 2} H${ix}" stroke="${t.txt}" stroke-width="1.4" fill="none"/>`;
    s += `<text x="4" y="${y + chh + 14}" fill="${t.mut}" font-size="10">Cadena ${j + 1}: ${fmt(ns * pan.vmp, 0)} V · ${fmt(pan.imp, 1)} A (MPPT ${Math.floor(j / Math.ceil(np / inv.nMppt)) + 1})</text>`;
  }
  return s + `</svg>`;
}
function bankSvg(nb, bat, { theme = "light", w = 420 } = {}) {
  const t = TH[theme], n = Math.min(nb, 8), bw = 46, gap = 14, h = 150;
  let s = `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" font-family="Archivo,Arial,sans-serif">`;
  s += `<line x1="10" y1="22" x2="${10 + n * (bw + gap)}" y2="22" stroke="${t.neg}" stroke-width="2"/><text x="${14 + n * (bw + gap)}" y="26" fill="${t.neg}" font-size="11">+ ${bat.v} V</text>`;
  s += `<line x1="10" y1="128" x2="${10 + n * (bw + gap)}" y2="128" stroke="${t.txt}" stroke-width="2"/><text x="${14 + n * (bw + gap)}" y="132" fill="${t.txt}" font-size="11">−</text>`;
  for (let i = 0; i < n; i++) {
    const x = 16 + i * (bw + gap);
    s += `<line x1="${x + bw / 2}" y1="22" x2="${x + bw / 2}" y2="40" stroke="${t.neg}" stroke-width="1.6"/><line x1="${x + bw / 2}" y1="110" x2="${x + bw / 2}" y2="128" stroke="${t.txt}" stroke-width="1.6"/>`;
    s += `<rect x="${x}" y="40" width="${bw}" height="70" rx="6" fill="${theme === "dark" ? "#16213b" : "#F4F7FB"}" stroke="${t.a}" stroke-width="1.6"/><text x="${x + bw / 2}" y="72" fill="${t.txt}" font-size="10.5" text-anchor="middle" font-weight="700">${bat.kwh}</text><text x="${x + bw / 2}" y="86" fill="${t.mut}" font-size="9" text-anchor="middle">kWh</text>`;
  }
  if (nb > n) s += `<text x="${16 + n * (bw + gap)}" y="80" fill="${t.mut}" font-size="11">+${nb - n}</text>`;
  s += `<text x="10" y="146" fill="${t.mut}" font-size="10.5">${nb} en paralelo (1S${nb}P): ${bat.v} V · ${nb * bat.ah} Ah · ${fmt(nb * bat.kwh, 2)} kWh</text>`;
  return s + `</svg>`;
}
function sistemaSvg(R, { theme = "light", w = 680 } = {}) {
  const t = TH[theme], h = 200, box = (x, y, bw, bh, a, b, c) => `<rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="10" fill="${theme === "dark" ? "#16213b" : "#FFF8E6"}" stroke="${c || t.a}" stroke-width="2"/><text x="${x + bw / 2}" y="${y + bh / 2 - 3}" fill="${t.txt}" font-size="12.5" font-weight="700" text-anchor="middle">${esc(a)}</text><text x="${x + bw / 2}" y="${y + bh / 2 + 13}" fill="${t.mut}" font-size="10.5" text-anchor="middle">${esc(b)}</text>`;
  const ar = (x1, y1, x2, y2, lab) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${t.txt}" stroke-width="1.6" marker-end="url(#ah)"/>${lab ? `<text x="${(x1 + x2) / 2}" y="${(y1 + y2) / 2 - 6}" fill="${t.mut}" font-size="10" text-anchor="middle">${lab}</text>` : ""}`;
  let s = `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" font-family="Archivo,Arial,sans-serif"><defs><marker id="ah" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="${t.txt}"/></marker></defs>`;
  s += box(10, 70, 170, 60, `Arreglo FV ${fmt(R.kwp, 2)} kWp`, `${R.n} × ${R.pan.pmax} W (${R.cfg.ns}S × ${R.cfg.np}P)`);
  s += box(255, 70, 170, 60, "Inversor híbrido", `${R.inv.modelo} · ${fmt(R.inv.pac / 1000, 1)} kW`);
  s += box(500, 10, 170, 52, "Aula (cargas CA)", `${fmt(R.pInst, 2)} kW · 220 V`);
  s += box(500, 138, 170, 52, "Red CFE", "Medición neta (bidireccional)", t.c);
  s += box(255, 150, 170, 44, `Baterías ${fmt(R.bankKwh, 2)} kWh`, `${R.nb} × ${R.bat.modelo.split(" ")[0]} · ${R.bat.v} V`, t.b);
  s += ar(180, 100, 252, 100, "CD"); s += ar(425, 90, 497, 45, "CA"); s += ar(425, 112, 497, 160, "CA ⇄");
  s += `<line x1="340" y1="130" x2="340" y2="148" stroke="${t.txt}" stroke-width="1.6"/><text x="350" y="143" fill="${t.mut}" font-size="10">CD 48 V ⇅</text>`;
  return s + `</svg>`;
}

/* ---------------------------------------------------------------------
   6. INTERFAZ
   --------------------------------------------------------------------- */
const TABS = [["proyecto","rayo","Proyecto"],["consumo","consumo","Consumo"],["paneles","paneles","Paneles"],["inversor","inversor","Inversor"],["baterias","baterias","Baterías"],["catalogo","catalogo","Catálogo"],["economia","economia","Economía"],["reporte","reporte","Reporte PDF"]];
function buildNav() {
  const nav = $("#nav");
  TABS.forEach(([id, ic, tx]) => { const b = document.createElement("button"); b.dataset.id = id; b.innerHTML = `<img src="./${ic}.png" alt=""> ${tx}`; b.onclick = () => show(id); nav.appendChild(b); });
}
function show(id) {
  if (!TABS.some(t => t[0] === id)) id = "proyecto";
  $$("main>section").forEach(s => s.classList.toggle("on", s.id === id));
  $$("#nav button").forEach(b => b.classList.toggle("on", b.dataset.id === id));
  try { history.replaceState(null, "", "#" + id); } catch (e) {}
}
function fillSelects() {
  $("#selPanel").innerHTML = PANELES.map(p => `<option value="${p.id}">${p.marca} ${p.pmax} W · ${p.modelo}</option>`).join("");
  $("#selInv").innerHTML = INVERSORES.map(i => `<option value="${i.id}">${i.marca} ${i.modelo} (${fmt(i.pac / 1000, 1)} kW)</option>`).join("");
  $("#selBat").innerHTML = BATERIAS.map(b => `<option value="${b.id}">${b.marca} ${b.modelo} · ${b.kwh} kWh${b.disponible ? "" : " (agotado)"}</option>`).join("");
}
function bindInputs() {
  $$("[data-k]").forEach(el => {
    const k = el.dataset.k;
    el.value = S[k];
    el.addEventListener(el.tagName === "SELECT" ? "change" : "input", () => {
      S[k] = (el.type === "number") ? num(el.value) : el.value;
      update();
    });
  });
}
function renderEquipos() {
  $("#tbEq").innerHTML = S.equipos.map((e, i) => `<tr>
    <td><input value="${esc(e.n)}" data-i="${i}" data-f="n"></td>
    <td><input type="number" min="0" step="1" value="${e.q}" data-i="${i}" data-f="q"></td>
    <td><input type="number" min="0" step="1" value="${e.w}" data-i="${i}" data-f="w"></td>
    <td><input type="number" min="0" max="24" step="0.5" value="${e.h}" data-i="${i}" data-f="h"></td>
    <td style="text-align:center"><input type="checkbox" ${e.r ? "checked" : ""} data-i="${i}" data-f="r" title="Respaldar con baterías"></td>
    <td class="r" id="pt${i}"></td><td class="r" id="wh${i}"></td>
    <td><button class="del" data-del="${i}" title="Eliminar">✕</button></td></tr>`).join("");
}
function kpi(l, v, sub = "", cls = "") { return `<div class="kpi ${cls}"><small>${l}</small><b>${v}</b>${sub ? `<span>${sub}</span>` : ""}</div>`; }
function pill(e) { const t = { ok:"✓ Cumple", warn:"⚠ Revisar", bad:"✕ No cumple", info:"ℹ Nota" }[e]; return `<span class="pill ${e}">${t}</span>`; }

function update() {
  const R = compute();
  save();
  // barra superior
  const est = { ok:["okc","✓ compatible"], warn:["warnc","⚠ revisar"], bad:["badc","✕ incompatible"] }[R.estado];
  $("#kbar").innerHTML = `
    <div><small>Consumo</small><b>${fmt(R.eDia, 2)} kWh/día</b></div>
    <div><small>Sistema FV</small><b>${fmt(R.kwp, 2)} kWp · ${R.n} paneles</b> <small class="${est[0]}">${est[1]}</small></div>
    <div><small>Baterías</small><b>${fmt(R.bankKwh, 2)} kWh</b></div>
    <div><small>Inversión total</small><b>${mxn(R.total)}</b></div>
    <div><small>Ahorro anual</small><b>${mxn(R.ahorroAnio)}</b></div>
    <div><small>Recuperación</small><b>${isFinite(R.payback) ? fmt(R.payback, 1) + " años" : "—"}</b></div>`;
  $("#ftFirma").textContent = S.firma || "Don Watt";

  /* Consumo */
  R.eq.forEach((e, i) => { const a = $("#pt" + i), b = $("#wh" + i); if (a) a.textContent = fmt(e.pT); if (b) b.textContent = fmt(e.wh); });
  $("#kpiConsumo").innerHTML = kpi("Demanda instalada", fmt(R.pInst, 2) + " kW", "si todo encendiera a la vez") + kpi("Energía diaria", fmt(R.eDia, 2) + " kWh/día") + kpi("Energía mensual", fmt(R.eMes, 1) + " kWh/mes", S.diasMes + " días de uso") + kpi("Energía anual", fmt(R.eAnio, 0) + " kWh/año", S.mesesAnio + " meses de uso") + kpi("Cargas respaldadas", fmt(R.pResp, 2) + " kW", "marcadas en Respaldo");
  $("#chConsumo").innerHTML = hbars(R.eq.map(e => ({ l: e.n, v: e.wh / 1000 })), { unit:"kWh/día", dec:2 });
  $("#eqNotes").innerHTML = `<b>Supuestos del caso:</b> minisplit cassette de 3 TR = 36,000 BTU/h; con una eficiencia típica (EER ≈ 10.3 BTU/Wh) consume ≈ 3.5 kW. Luminaria LED industrial ≈ 50 W. Proyector ≈ 300 W. De los 18 contactos (9 dobles) se usan en promedio 8, con cargadores de laptop/celular ≈ 65 W. El aula opera de lunes a viernes de 7:00 a 19:00, pero está ocupada aproximadamente la mitad del tiempo (≈ 6 h/día efectivas).`;

  /* Paneles */
  $$(".man").forEach(m => m.classList.toggle("on", S.arregloModo === "manual"));
  const p = R.pan, c = R.cfg;
  $("#kpiPaneles").innerHTML = kpi("Potencia requerida", fmt(R.kwpReq, 2) + " kWp") + kpi("Paneles mínimos", R.nReq + " paneles", fmt(R.kwpReq * 1000 / p.pmax, 2) + " → se redondea hacia arriba · con el otro método: " + R.nAlt) + kpi("Arreglo instalado", `${c.ns}S × ${c.np}P = ${R.n}`, fmt(R.kwp, 2) + " kWp") + kpi("Generación estimada", fmt(R.eGenAnio, 0) + " kWh/año", fmt(R.eGenDia, 1) + " kWh/día promedio", "good");
  $("#tblArreglo").innerHTML = `<table><thead><tr><th>Parámetro</th><th class="r">Panel (STC)</th><th class="r">Arreglo</th></tr></thead><tbody>
    <tr><td>Potencia máxima</td><td class="r">${p.pmax} W</td><td class="r">${fmt(c.pArr)} W</td></tr>
    <tr><td>Voltaje de circuito abierto Voc</td><td class="r">${p.voc} V</td><td class="r">${fmt(c.vocStc, 1)} V <small>(× ${c.ns} serie)</small></td></tr>
    <tr><td>Voltaje de máxima potencia Vmp</td><td class="r">${p.vmp} V</td><td class="r">${fmt(c.vmpStc, 1)} V</td></tr>
    <tr><td>Corriente de cortocircuito Isc</td><td class="r">${p.isc} A</td><td class="r">${fmt(c.iIscArr, 2)} A <small>(× ${c.np} paralelo)</small></td></tr>
    <tr><td>Corriente de máxima potencia Imp</td><td class="r">${p.imp} A</td><td class="r">${fmt(c.iImpArr, 2)} A</td></tr>
    <tr><td>Voc corregido a ${S.tMin} °C</td><td class="r">${fmt(p.voc * R.fVocFrio, 2)} V</td><td class="r">${fmt(c.vocFrio, 1)} V</td></tr>
    <tr><td>Vmp corregido a ${S.tCellMax} °C</td><td class="r">${fmt(p.vmp * R.fVmpCal, 2)} V</td><td class="r">${fmt(c.vmpCal, 1)} V</td></tr>
    </tbody></table>`;
  $("#svgArreglo").innerHTML = stringSvg(c, p, R.inv);
  const metTxt = S.metodo === "anual"
    ? `<code>P<sub>req</sub> = E<sub>año</sub> × cobertura / (HSP × PR × 365) = ${fmt(R.eAnio, 0)} × ${fmt(S.cobertura / 100, 2)} / (${S.hsp} × ${S.pr} × 365) = ${fmt(R.kwpReq, 3)} kWp</code>`
    : `<code>P<sub>req</sub> = E<sub>día</sub> × cobertura / (HSP × PR) = ${fmt(R.eDia, 2)} × ${fmt(S.cobertura / 100, 2)} / (${S.hsp} × ${S.pr}) = ${fmt(R.kwpReq, 3)} kWp</code>`;
  $("#pasoPaneles").innerHTML = `<b>Procedimiento</b><ol>
    <li>${metTxt}</li>
    <li><code>N = ⌈P<sub>req</sub> / P<sub>panel</sub>⌉ = ⌈${fmt(R.kwpReq * 1000, 0)} / ${p.pmax}⌉ = ${R.nReq}</code> paneles.</li>
    <li>Serie suma voltajes, paralelo suma corrientes: <code>V = Ns × V<sub>panel</sub></code>, <code>I = Np × I<sub>panel</sub></code>, <code>P = V × I = Ns × Np × P<sub>panel</sub></code>.</li>
    <li>Corrección por temperatura (β<sub>Voc</sub> = ${p.bVoc} %/°C, β<sub>Pmax</sub> = ${p.bPmax} %/°C, ${p.coefNota}): <code>Voc(T) = Voc × [1 + β<sub>Voc</sub>(T − 25)]</code> → factor ${fmt(R.fVocFrio, 4)} a ${S.tMin} °C; Vmp a ${S.tCellMax} °C usa β<sub>Pmax</sub> (conservador) → factor ${fmt(R.fVmpCal, 4)}.</li>
    <li>${S.arregloModo === "auto" ? `Arreglo automático: se busca la menor cantidad de cadenas que cumpla los límites de voltaje y corriente del inversor → <b>${c.ns}S × ${c.np}P</b>${R.n > R.nReq ? ` (se instalan ${R.n}, ${R.n - R.nReq} más que el mínimo, para que las cadenas sean iguales)` : ""}.` : `Arreglo manual: ${c.ns}S × ${c.np}P = ${R.n} paneles.`}</li>
    <li>Generación: <code>E = ${fmt(R.kwp, 2)} kWp × ${S.hsp} h × ${S.pr} × 365 = ${fmt(R.eGenAnio, 0)} kWh/año</code>.</li></ol>`;

  /* Inversor */
  const iv = R.inv;
  $("#tblInv").innerHTML = `<table><tbody>
    <tr><td>Potencia nominal CA</td><td class="r">${fmt(iv.pac)} W</td></tr>
    <tr><td>Potencia FV máx. recomendada</td><td class="r">${fmt(iv.pdcMax)} W</td></tr>
    <tr><td>Voltaje CD máximo</td><td class="r">${iv.vdcMax} V</td></tr>
    <tr><td>Rango MPPT</td><td class="r">${iv.vmpptMin} – ${iv.vmpptMax} V</td></tr>
    <tr><td>Voltaje de arranque</td><td class="r">${iv.vStart} V</td></tr>
    <tr><td>MPPT / cadenas por MPPT</td><td class="r">${iv.nMppt} / ${iv.strPorMppt}</td></tr>
    <tr><td>Corriente máx. por MPPT (Imp / Isc)</td><td class="r">${iv.iMaxMppt} A / ${iv.iscMaxMppt} A</td></tr>
    <tr><td>Batería (rango / corriente máx.)</td><td class="r">${iv.vBatMin}–${iv.vBatMax} V / ${iv.iBat} A</td></tr>
    <tr><td>Salida</td><td class="r">${iv.vac} · η CEC ${fmt(iv.eff * 100, 1)}%</td></tr></tbody></table>`;
  $("#dcac").innerHTML = `<div class="kpis">${kpi("Relación CD/CA", fmt(R.dcac, 2), fmt(R.kwp, 2) + " kWp / " + fmt(iv.pac / 1000, 1) + " kW")}${kpi("Estado general", { ok:"Compatible", warn:"Con observaciones", bad:"Incompatible" }[R.estado], "", R.estado === "ok" ? "good" : "")}</div>
    ${R.estado === "bad" ? `<div class="alert bad"><b>Hay límites que no se cumplen.</b> Prueba cambiar el arreglo (Ns/Np), otro panel, o el inversor de 9.6 kW.</div>` : R.estado === "warn" ? `<div class="alert warn">El sistema funciona, pero hay puntos a revisar (por ejemplo, recorte de corriente).</div>` : `<div class="alert ok">Todos los voltajes, corrientes y potencias están dentro de los límites del inversor.</div>`}
    <p class="note">Compatibilidad batería–inversor validada por el distribuidor: la guía de SYSCOM lista las baterías Pytes V5° y E-BOX 48100R como compatibles con la serie Hoymiles HYS-LV.</p>`;
  $("#tblChecks").innerHTML = `<div class="tablewrap"><table><thead><tr><th>Verificación</th><th class="r">Sistema</th><th class="r">Límite</th><th>Resultado</th><th>¿Qué significa?</th></tr></thead><tbody>${R.checks.map(k => `<tr><td>${k.nombre}</td><td class="r">${k.valor}</td><td class="r">${k.limite}</td><td>${pill(k.est)}</td><td class="note">${k.nota}</td></tr>`).join("")}</tbody></table></div>`;

  /* Baterías */
  const bt = R.bat;
  $("#kpiBat").innerHTML = kpi("Energía a respaldar", fmt(R.eResp, 2) + " kWh", fmt(R.pResp, 2) + " kW × " + S.autonomia + " h") + kpi("Baterías", R.nb + " × " + bt.kwh + " kWh", "en paralelo") + kpi("Banco", fmt(R.bankKwh, 2) + " kWh", fmt(R.bankV, 1) + " V · " + R.bankAh + " Ah") + kpi("Autonomía real", fmt(R.autResp, 1) + " h", "cargas respaldadas", "good") + kpi("Autonomía aula completa", fmt(R.autAula, 1) + " h", "a demanda plena (" + fmt(R.pInst, 2) + " kW)");
  $("#tblBat").innerHTML = `<table><thead><tr><th>Verificación</th><th class="r">Valor</th><th class="r">Límite</th><th></th></tr></thead><tbody>${R.batChecks.map(k => `<tr><td>${k.nombre}</td><td class="r">${k.valor}</td><td class="r">${k.limite}</td><td>${pill(k.est)}</td></tr>`).join("")}</tbody></table>`;
  $("#svgBat").innerHTML = bankSvg(R.nb, bt);
  $("#pasoBat").innerHTML = `<b>Procedimiento</b><ol>
    <li>Energía a entregar: <code>E = P<sub>resp</sub> × t = ${fmt(R.pResp * 1000)} W × ${S.autonomia} h = ${fmt(R.eResp, 2)} kWh</code></li>
    <li>Capacidad nominal: <code>E<sub>nom</sub> = E / (DoD × η<sub>bat</sub> × η<sub>inv</sub>) = ${fmt(R.eResp, 2)} / (${bt.dod} × ${R.etaB} × ${iv.eff}) = ${fmt(R.eBatNomReq, 2)} kWh</code></li>
    <li>Número de baterías: <code>⌈${fmt(R.eBatNomReq, 2)} / ${bt.kwh}⌉ = ${R.nb}</code>. Se conectan en <b>paralelo</b> (mismo voltaje ${bt.v} V, se suman los Ah): <code>${R.nb} × ${bt.ah} Ah = ${R.bankAh} Ah</code>.</li>
    <li>Autonomía real: <code>t = E<sub>nom</sub> × DoD × η / P = ${fmt(R.bankKwh, 2)} × ${bt.dod} × ${R.etaB} × ${iv.eff} / ${fmt(R.pResp, 3)} = ${fmt(R.autResp, 2)} h</code></li>
    <li>Corriente de descarga: <code>I = P / (V × η) = ${fmt(R.pResp * 1000)} / (${bt.v} × ${iv.eff}) = ${fmt(R.iDescarga, 1)} A</code>. Recarga completa con ≈ ${fmt(R.horasCarga, 1)} h de sol pico.</li></ol>`;

  /* Catálogo */
  const nivelTx = { cuenta:"cuenta", especial:"especial", lista:"lista" }[S.nivelPrecio];
  $("#catPaneles").innerHTML = `<table><thead><tr><th>Marca / modelo</th><th class="r">Pmax</th><th class="r">Voc / Isc</th><th class="r">Vmp / Imp</th><th class="r">Ef.</th><th class="r">Pallet (sin IVA)</th><th class="r">Por panel</th><th class="r">MXN/W</th><th>Proveedor / liga</th></tr></thead><tbody>${PANELES.map(x => `<tr class="${x.id === S.panelId ? "sel" : ""}"><td><b>${x.marca}</b> ${x.modelo}<br><small class="note">${x.tec} · ${x.sku}</small></td><td class="r">${x.pmax} W</td><td class="r">${x.voc} V / ${x.isc} A</td><td class="r">${x.vmp} V / ${x.imp} A</td><td class="r">${x.eff}%</td><td class="r">${mxn(x.precio[S.nivelPrecio], 2)}<br><small class="note">${x.pallet} pzas · ${nivelTx}</small></td><td class="r">${mxn(precioPanel(x), 2)}</td><td class="r">${fmt(precioPanel(x) / x.pmax, 2)}</td><td><a href="${x.url}" target="_blank" rel="noopener">SYSCOM</a> · <a href="${x.ficha}" target="_blank" rel="noopener">ficha</a><br><small class="note">${FECHA_CONSULTA}</small></td></tr>`).join("")}</tbody></table>`;
  const rowPrecio = x => `<input class="price-in" type="number" step="0.01" min="0" value="${precioPub(x)}" data-precio="${x.id}"><br><small class="note">${x.ivaIncl ? "con IVA" : "+ IVA"} → ${mxn(sinIva(x), 2)} sin IVA</small>`;
  $("#catInv").innerHTML = `<table><thead><tr><th>Marca / modelo</th><th>Especificaciones clave</th><th class="r">Precio publicado (MXN)</th><th>Proveedor / liga</th></tr></thead><tbody>${INVERSORES.map(x => `<tr class="${x.id === S.inversorId ? "sel" : ""}"><td><b>${x.marca}</b> ${x.modelo}<br><small class="note">${x.tipo}</small></td><td class="note">${fmt(x.pac / 1000, 1)} kW CA · FV ${fmt(x.pdcMax)} W · ${x.vdcMax} V máx · MPPT ${x.vmpptMin}–${x.vmpptMax} V · ${x.nMppt} MPPT × ${x.strPorMppt} · ${x.iMaxMppt}/${x.iscMaxMppt} A · batería ${x.vBatMin}–${x.vBatMax} V</td><td class="r">${rowPrecio(x)}</td><td><a href="${x.url}" target="_blank" rel="noopener">${esc(x.fuente)}</a> · <a href="${x.syscom}" target="_blank" rel="noopener">SYSCOM</a> · <a href="${x.ficha}" target="_blank" rel="noopener">ficha</a><br><small class="note">${FECHA_CONSULTA}${x.alt ? " · otra opción: " + x.alt : ""}</small></td></tr>`).join("")}</tbody></table>`;
  $("#catBat").innerHTML = `<table><thead><tr><th>Marca / modelo</th><th>Especificaciones clave</th><th class="r">Precio publicado (MXN)</th><th>Proveedor / liga</th></tr></thead><tbody>${BATERIAS.map(x => `<tr class="${x.id === S.bateriaId ? "sel" : ""}"><td><b>${x.marca}</b> ${x.modelo}<br><small class="note">${x.quimica}${x.disponible ? "" : " · agotado"}</small></td><td class="note">${x.v} V · ${x.ah} Ah · ${x.kwh} kWh · DoD ${x.dod * 100}% · ${x.iCont} A cont. · ${x.ciclos} · ${x.notaPar}</td><td class="r">${rowPrecio(x)}</td><td><a href="${x.url}" target="_blank" rel="noopener">${esc(x.fuente)}</a> · <a href="${x.syscom}" target="_blank" rel="noopener">SYSCOM</a><br><small class="note">${FECHA_CONSULTA}${x.alt ? " · " + x.alt : ""}</small></td></tr>`).join("")}</tbody></table>`;
  $("#catNota").innerHTML = `Precios de paneles: capturas de la cuenta SYSCOM del profesor (precio sin IVA por pallet; precio por panel = pallet ÷ piezas). Precios de inversor y baterías: mejor precio público encontrado en tiendas mexicanas el ${FECHA_CONSULTA}. ${INVERSORES[0].notaPrecio}`;

  /* Economía */
  $("#kpiEco").innerHTML = kpi("Inversión total (IVA incl.)", mxn(R.total), mxn(R.costoWp, 2) + " por W instalado") + kpi("Energía solar aprovechada", fmt(R.eAprov, 0) + " kWh/año", "equivale al " + fmt(R.coberturaReal * 100, 0) + "% del consumo del aula", "good") + kpi("Ahorro anual", mxn(R.ahorroAnio), mxn(R.ahorroMes) + " al mes en promedio", "good") + kpi("Recuperación simple", isFinite(R.payback) ? fmt(R.payback, 1) + " años" : "—", "inversión ÷ ahorro del año 1") + kpi("Recuperación con aumento de tarifa", R.payback2 ? fmt(R.payback2, 1) + " años" : "> 25 años", "+" + S.incTarifa + "%/año, −" + S.degradacion + "%/año paneles") + kpi("Beneficio neto a 25 años", mxn(R.beneficio25), "ahorro acumulado − inversión");
  $("#tblPresupuesto").innerHTML = budgetTable(R);
  $("#chMensual").innerHTML = groupBars(MESES, [{ n:"Generación FV", v:R.genMes, c:"#FFB81C" }, { n:"Consumo prom.", v:R.consMes, c:"#2D5BD8" }], { unit:"kWh/mes" });
  $("#chFlujo").innerHTML = cashChart(R.flujo, { payback: R.payback2 });
  $("#pasoEco").innerHTML = `<b>Procedimiento</b><ol>
    <li>${S.excedentes === "campus" ? `Energía aprovechada: toda la generación, <code>${fmt(R.eAprov, 0)} kWh/año</code>. El aula comparte medidor con el campus, así que lo que el aula no usa (tardes, fines de semana, vacaciones: ${fmt(R.excedente, 0)} kWh/año) lo consumen otros edificios y también se deja de comprar a CFE.` : `Energía aprovechada (medidor propio, los excedentes no se pagan): <code>min(E<sub>gen</sub>, E<sub>consumo</sub>) = min(${fmt(R.eGenAnio, 0)}, ${fmt(R.eAnio, 0)}) = ${fmt(R.eAprov, 0)} kWh/año</code>${R.excedente > 0 ? ` · se pierden ${fmt(R.excedente, 0)} kWh/año` : ""}.`}</li>
    <li>Ahorro: <code>${fmt(R.eAprov, 0)} kWh × $${fmt(S.tarifa, 2)}/kWh = ${mxn(R.ahorroAnio)}</code> al año.</li>
    <li>Recuperación simple: <code>${mxn(R.total)} / ${mxn(R.ahorroAnio)} = ${isFinite(R.payback) ? fmt(R.payback, 2) : "—"} años</code>.</li></ol>`;
}
function budgetTable(R, print = false) {
  return `<table><thead><tr><th>Partida</th><th>Descripción</th><th class="r">Cant.</th><th class="r">Precio unitario</th><th class="r">Importe</th>${print ? "" : "<th>Fuente</th>"}</tr></thead><tbody>
    ${R.items.map(x => `<tr><td><b>${x.c}</b></td><td>${esc(x.d)}</td><td class="r">${x.q}</td><td class="r">${mxn(x.u, 2)}</td><td class="r">${mxn(x.t, 2)}</td>${print ? "" : `<td class="note">${esc(x.f)}</td>`}</tr>`).join("")}
    <tr><td colspan="4" class="r">Subtotal</td><td class="r">${mxn(R.subtotal, 2)}</td>${print ? "" : "<td></td>"}</tr>
    <tr><td colspan="4" class="r">IVA (${S.iva}%)</td><td class="r">${mxn(R.ivaCost, 2)}</td>${print ? "" : "<td></td>"}</tr>
    <tr class="tot"><td colspan="4" class="r">Total de la inversión</td><td class="r">${mxn(R.total, 2)}</td>${print ? "" : "<td></td>"}</tr></tbody></table>`;
}

/* ---------------------------------------------------------------------
   7. REPORTE TÉCNICO-COMERCIAL (se arma con los resultados actuales)
   --------------------------------------------------------------------- */
function fechaLarga(iso) {
  const d = new Date((iso || "2026-12-05") + "T12:00:00");
  return isNaN(d) ? iso : d.toLocaleDateString("es-MX", { day:"numeric", month:"long", year:"numeric" });
}
function buildReport() {
  const R = compute(), p = R.pan, iv = R.inv, bt = R.bat;
  const head = (tit) => `<div class="rh"><div class="rb"><img src="./logo.svg" alt="">Don Watt</div><small>${esc(S.proyecto)} · Folio ${esc(S.folio)}</small></div>`;
  const foot = (n) => `<div class="rf"><span>Don Watt · Ingeniería y consultoría solar · ${esc(S.alumno)} (${esc(S.matricula)})</span><span>Propuesta preliminar · ${fechaLarga(S.fecha)} · Sección ${n}</span></div>`;
  const estTx = { ok:"todos los límites eléctricos se cumplen", warn:"el sistema funciona con observaciones menores", bad:"hay límites eléctricos que no se cumplen y deben corregirse" }[R.estado];
  const chk = e => `<span class="${e}">${{ ok:"✓ Cumple", warn:"⚠ Revisar", bad:"✕ No cumple", info:"ℹ Nota" }[e]}</span>`;

  let h = "";
  /* Portada */
  h += `<div class="pg"><div class="cover"><div class="sunglow"></div>
    <div class="logo"><img src="./logo.svg" alt="Logo Don Watt"><div>Don Watt<small>Ingeniería y consultoría solar</small></div></div>
    <div><div class="tag">Propuesta técnico-comercial</div>
      <h1>${esc(S.proyecto)}<br><span>${fmt(R.kwp, 2)} kWp + ${fmt(R.bankKwh, 2)} kWh de respaldo</span></h1>
      <div class="bar"></div>
      <div class="meta">
        <div><small>Cliente</small><b>${esc(S.cliente)}</b></div>
        <div><small>Ubicación</small><b>${esc(S.ubicacion)}</b></div>
        <div><small>Preparado por</small><b>${esc(S.alumno)}</b></div>
        <div><small>Matrícula · Grupo</small><b>${esc(S.matricula)} · Grupo ${esc(S.grupo)}</b></div>
        <div><small>Folio</small><b>${esc(S.folio)}</b></div>
        <div><small>Fecha</small><b>${fechaLarga(S.fecha)}</b></div>
      </div></div>
    <div class="disc">TE1020 Análisis de Circuitos Eléctricos · Tecnológico de Monterrey, Campus Sinaloa. Documento generado automáticamente por el simulador Don Watt. Dimensionamiento y cotización preliminar; no es un proyecto ejecutivo autorizado para construcción.</div>
  </div></div>`;

  /* 1. Resumen ejecutivo */
  h += `<div class="pg">${head()}<h2><span class="num">1</span>Resumen ejecutivo</h2>
    <p class="lead">Don Watt propone instalar en el aula un <b>sistema solar híbrido de ${fmt(R.kwp, 2)} kWp</b>: ${R.n} paneles ${p.marca} de ${p.pmax} W, un inversor ${iv.marca} ${iv.modelo} de ${fmt(iv.pac / 1000, 1)} kW conectado a la red de CFE y un banco de ${R.nb} baterías ${bt.marca} de litio (${fmt(R.bankKwh, 2)} kWh) para mantener encendidas las luces, el proyector y los contactos durante un apagón.</p>
    <div class="kp">
      <div><small>Consumo del aula</small><b>${fmt(R.eDia, 1)} kWh/día</b></div>
      <div><small>Generación solar</small><b>${fmt(R.eGenAnio, 0)} kWh/año</b></div>
      <div><small>Inversión total</small><b>${mxn(R.total)}</b></div>
      <div class="g"><small>Ahorro anual</small><b>${mxn(R.ahorroAnio)}</b></div>
      <div><small>Paneles</small><b>${R.n} × ${p.pmax} W</b></div>
      <div><small>Respaldo en apagón</small><b>${fmt(R.autResp, 1)} h</b></div>
      <div class="g"><small>Recuperación</small><b>${isFinite(R.payback) ? fmt(R.payback, 1) + " años" : "—"}</b></div>
      <div class="g"><small>Beneficio a 25 años</small><b>${mxn(R.beneficio25)}</b></div>
    </div>
    <h3>¿Qué significa para el cliente?</h3>
    <ul>
      <li><b>Menos pago a CFE:</b> ${R.coberturaReal >= 1 ? `los paneles generarán <b>${fmt(R.eGenAnio, 0)} kWh al año</b>, más que los ${fmt(R.eAnio, 0)} kWh que usa el aula${S.excedentes === "campus" ? "; el sobrante lo aprovecha el resto del campus" : ""}` : `el sol cubrirá cerca del <b>${fmt(R.coberturaReal * 100, 0)}%</b> de la electricidad que usa el aula en un año`}. Ahorro aproximado: <b>${mxn(R.ahorroMes)} al mes</b> con una tarifa de $${fmt(S.tarifa, 2)} por kWh.</li>
      <li><b>La inversión se paga sola</b> en unos <b>${isFinite(R.payback) ? fmt(R.payback, 1) : "—"} años</b>; después, el ahorro es ganancia. Los paneles tienen garantía de potencia de 25 a 30 años.</li>
      <li><b>Clases sin interrupciones:</b> si se va la luz, las baterías mantienen ${fmt(R.pResp * 1000)} W de luces, proyector y contactos por unas <b>${fmt(R.autResp, 1)} horas</b>. El minisplit sigue funcionando con la red y los paneles, pero no se respalda con baterías porque requeriría un banco mucho más grande.</li>
      <li><b>Componentes reales y compatibles:</b> todo el equipo se vende en México; se verificó que ${estTx}.</li>
    </ul>
    <div class="fig">${sistemaSvg(R)}<div class="cap">Figura 1. Esquema del sistema propuesto: los paneles generan en corriente directa (CD), el inversor híbrido la convierte a corriente alterna (CA) para el aula, carga las baterías y se interconecta con CFE.</div></div>
    ${foot(1)}</div>`;

  /* 2. Consumo */
  h += `<div class="pg">${head()}<h2><span class="num">2</span>Análisis del consumo eléctrico del aula</h2>
    <p>Se levantó el inventario de equipos del aula del Grupo ${esc(S.grupo)}. La <b>potencia</b> (W) indica cuánta electricidad usa un equipo en un instante; la <b>energía</b> (kWh) es esa potencia multiplicada por las horas de uso, y es lo que cobra CFE.</p>
    <table><thead><tr><th>Equipo</th><th class="r">Cant.</th><th class="r">Potencia (W)</th><th class="r">Horas/día</th><th class="r">Potencia total (W)</th><th class="r">Energía (kWh/día)</th><th class="r">% del consumo</th><th>Respaldo</th></tr></thead><tbody>
    ${R.eq.map(e => `<tr><td>${esc(e.n)}</td><td class="r">${e.q}</td><td class="r">${fmt(e.w)}</td><td class="r">${fmt(e.h, 1)}</td><td class="r">${fmt(e.pT)}</td><td class="r">${fmt(e.wh / 1000, 2)}</td><td class="r">${fmt(R.eDia > 0 ? 100 * e.wh / 1000 / R.eDia : 0, 1)}%</td><td>${e.r ? "Sí" : "No"}</td></tr>`).join("")}
    <tr class="tot"><td>Total</td><td></td><td></td><td></td><td class="r">${fmt(R.pInst * 1000)} W</td><td class="r">${fmt(R.eDia, 2)}</td><td class="r">100%</td><td>${fmt(R.pResp * 1000)} W</td></tr></tbody></table>
    <div class="kp"><div><small>Demanda instalada</small><b>${fmt(R.pInst, 2)} kW</b></div><div><small>Energía diaria</small><b>${fmt(R.eDia, 2)} kWh</b></div><div><small>Energía mensual (${S.diasMes} días)</small><b>${fmt(R.eMes, 0)} kWh</b></div><div><small>Energía anual (${S.mesesAnio} meses)</small><b>${fmt(R.eAnio, 0)} kWh</b></div></div>
    <div class="fig">${hbars(R.eq.map(e => ({ l:e.n, v:e.wh / 1000 })), { theme:"light", unit:"kWh/día", dec:2, w:680 })}<div class="cap">Figura 2. Energía diaria por equipo. El aire acondicionado representa la mayor parte del consumo del aula.</div></div>
    <div class="box am"><b>Lectura rápida:</b> el aula gasta alrededor de ${fmt(R.eDia, 1)} kWh en un día de clases, lo que equivale a pagar unos ${mxn(R.eDia * S.tarifa)} diarios a CFE (${mxn(R.gastoActual)} al año).</div>
    ${foot(2)}</div>`;

  /* 3. Sistema FV */
  h += `<div class="pg">${head()}<h2><span class="num">3</span>Sistema fotovoltaico recomendado</h2>
    <p>En Culiacán se consideran <b>${S.hsp} horas solares pico</b> (HSP) al día y un rendimiento global del sistema (PR) de <b>${S.pr}</b>, que descuenta pérdidas por temperatura, polvo, cableado e inversor. Método: ${S.metodo === "anual" ? "balance anual con medición neta" : "cubrir el consumo de un día típico de clases"} (${S.cobertura}% de cobertura).</p>
    <div class="two"><div>
      <table><thead><tr><th>Cálculo</th><th class="r">Resultado</th></tr></thead><tbody>
        <tr><td>Potencia requerida</td><td class="r">${fmt(R.kwpReq, 3)} kWp</td></tr>
        <tr><td>Paneles mínimos (⌈${fmt(R.kwpReq * 1000, 0)} / ${p.pmax}⌉)</td><td class="r">${R.nReq}</td></tr>
        <tr><td>Arreglo instalado (serie × paralelo)</td><td class="r">${R.cfg.ns}S × ${R.cfg.np}P = ${R.n}</td></tr>
        <tr><td>Potencia instalada</td><td class="r">${fmt(R.kwp, 2)} kWp</td></tr>
        <tr><td>Generación promedio</td><td class="r">${fmt(R.eGenDia, 1)} kWh/día</td></tr>
        <tr><td>Generación anual</td><td class="r">${fmt(R.eGenAnio, 0)} kWh/año</td></tr></tbody></table>
    </div><div class="fig">${stringSvg(R.cfg, p, iv, { theme:"light", w:420 })}<div class="cap">Figura 3. Arreglo: en serie se suman los voltajes; en paralelo, las corrientes.</div></div></div>
    <h3>Voltaje, corriente y potencia del arreglo</h3>
    <table><thead><tr><th>Parámetro</th><th class="r">Por panel (STC)</th><th class="r">Arreglo (STC)</th><th class="r">Corregido por temperatura</th></tr></thead><tbody>
      <tr><td>Voltaje de circuito abierto (Voc)</td><td class="r">${p.voc} V</td><td class="r">${fmt(R.cfg.vocStc, 1)} V</td><td class="r">${fmt(R.cfg.vocFrio, 1)} V a ${S.tMin} °C</td></tr>
      <tr><td>Voltaje de máxima potencia (Vmp)</td><td class="r">${p.vmp} V</td><td class="r">${fmt(R.cfg.vmpStc, 1)} V</td><td class="r">${fmt(R.cfg.vmpCal, 1)} V a ${S.tCellMax} °C</td></tr>
      <tr><td>Corriente de cortocircuito (Isc)</td><td class="r">${p.isc} A</td><td class="r">${fmt(R.cfg.iIscArr, 2)} A</td><td class="r">—</td></tr>
      <tr><td>Corriente de máxima potencia (Imp)</td><td class="r">${p.imp} A</td><td class="r">${fmt(R.cfg.iImpArr, 2)} A</td><td class="r">—</td></tr>
      <tr><td>Potencia (P = V × I)</td><td class="r">${p.pmax} W</td><td class="r">${fmt(R.cfg.pArr)} W</td><td class="r">—</td></tr></tbody></table>
    <h3>Banco de baterías</h3>
    <p>Respaldo de ${fmt(R.pResp * 1000)} W durante ${S.autonomia} h → ${fmt(R.eResp, 2)} kWh útiles → ${fmt(R.eBatNomReq, 2)} kWh nominales (DoD ${bt.dod * 100}%, η batería ${R.etaB * 100}%, η inversor ${fmt(iv.eff * 100, 0)}%) → <b>${R.nb} baterías de ${bt.kwh} kWh en paralelo</b>: ${bt.v} V, ${R.bankAh} Ah, ${fmt(R.bankKwh, 2)} kWh. Autonomía real: <b>${fmt(R.autResp, 1)} h</b> con las cargas respaldadas (${fmt(R.autAula, 1)} h si se conectara toda el aula). Corriente de descarga ${fmt(R.iDescarga, 1)} A (límite ${Math.min(iv.iBat, R.iBancoMax)} A).</p>
    <div class="fig" style="max-width:340px">${bankSvg(R.nb, bt, { theme:"light", w:520 })}<div class="cap">Figura 4. Banco de baterías: en paralelo se conserva el voltaje y se suman los amperes-hora.</div></div>
    ${foot(3)}</div>
    <div class="pg">${head()}<h2><span class="num">3</span>Verificación de compatibilidad eléctrica</h2>
    <p>Se compara cada valor del arreglo fotovoltaico, corregido por temperatura, contra los límites de la hoja de datos del inversor ${iv.marca} ${iv.modelo}. Resultado general: <b>${estTx}</b>.</p>
    <table class="compact"><thead><tr><th>Verificación</th><th class="r">Sistema</th><th class="r">Límite</th><th>Resultado</th></tr></thead><tbody>${R.checks.map(k => `<tr><td>${k.nombre}</td><td class="r">${k.valor}</td><td class="r">${k.limite}</td><td class="nw">${chk(k.est)}</td></tr>`).join("")}</tbody></table>
    <h3>Baterías</h3>
    <table class="compact"><thead><tr><th>Verificación</th><th class="r">Valor</th><th class="r">Límite</th><th>Resultado</th></tr></thead><tbody>${R.batChecks.map(k => `<tr><td>${k.nombre}</td><td class="r">${k.valor}</td><td class="r">${k.limite}</td><td class="nw">${chk(k.est)}</td></tr>`).join("")}</tbody></table>
    <div class="box am"><b>En palabras sencillas:</b> el voltaje de los paneles en una mañana fría no rebasa lo que soporta el inversor, en un día caluroso sigue siendo suficiente para que el inversor trabaje, y las corrientes quedan dentro de sus entradas. Las baterías de 51.2 V coinciden con el bus de 48 V del inversor.</div>
    ${foot(3)}</div>`;

  /* 4. Especificaciones */
  h += `<div class="pg">${head()}<h2><span class="num">4</span>Especificaciones técnicas de los componentes</h2>
    <h3>Módulo fotovoltaico · ${p.marca} ${p.modelo}</h3>
    <table><tbody>
      <tr><td>Tecnología</td><td>${p.tec}</td><td>Eficiencia</td><td>${p.eff}%</td></tr>
      <tr><td>Potencia máxima (STC)</td><td>${p.pmax} W</td><td>Voc / Isc</td><td>${p.voc} V / ${p.isc} A</td></tr>
      <tr><td>Vmp / Imp</td><td>${p.vmp} V / ${p.imp} A</td><td>Coef. temp. Voc / Pmax</td><td>${p.bVoc} / ${p.bPmax} %/°C</td></tr>
      <tr><td>Dimensiones</td><td>${p.dims}</td><td>Garantía</td><td>${p.garantia}</td></tr>
      <tr><td>Presentación</td><td>${p.sku}</td><td>Proveedor</td><td>SYSCOM</td></tr></tbody></table>
    <h3>Inversor híbrido · ${iv.marca} ${iv.modelo}</h3>
    <table><tbody>
      <tr><td>Tipo</td><td>${iv.tipo}</td><td>Potencia CA nominal</td><td>${fmt(iv.pac)} W</td></tr>
      <tr><td>FV máx. recomendada</td><td>${fmt(iv.pdcMax)} W</td><td>Voltaje CD máx.</td><td>${iv.vdcMax} V</td></tr>
      <tr><td>Rango MPPT / arranque</td><td>${iv.vmpptMin}–${iv.vmpptMax} V / ${iv.vStart} V</td><td>MPPT × cadenas</td><td>${iv.nMppt} × ${iv.strPorMppt}</td></tr>
      <tr><td>Corriente por MPPT (Imp / Isc)</td><td>${iv.iMaxMppt} A / ${iv.iscMaxMppt} A</td><td>Batería</td><td>${iv.vBatMin}–${iv.vBatMax} V, ${iv.iBat} A</td></tr>
      <tr><td>Salida</td><td>${iv.vac}</td><td>Eficiencia CEC</td><td>${fmt(iv.eff * 100, 1)}%</td></tr></tbody></table>
    <h3>Batería · ${bt.marca} ${bt.modelo}</h3>
    <table><tbody>
      <tr><td>Química</td><td>${bt.quimica}</td><td>Voltaje nominal / rango</td><td>${bt.v} V / ${bt.vMin}–${bt.vMax} V</td></tr>
      <tr><td>Capacidad</td><td>${bt.ah} Ah · ${bt.kwh} kWh</td><td>Profundidad de descarga</td><td>${bt.dod * 100}%</td></tr>
      <tr><td>Corriente continua máx.</td><td>${bt.iCont} A</td><td>Vida útil</td><td>${bt.ciclos}</td></tr>
      <tr><td>Conexión en paralelo</td><td>${bt.notaPar}</td><td>Garantía</td><td>${bt.garantia}</td></tr></tbody></table>
    <div class="box">La compatibilidad batería–inversor está respaldada por la guía de compatibilidad del distribuidor SYSCOM, que lista las baterías Pytes V5° y E-BOX 48100R para la serie Hoymiles HYS-LV.</div>
    ${foot(4)}</div>`;

  /* 5. Presupuesto + 6. Ahorro */
  const parts = R.items.map((x, i) => ({ l:x.c, v:x.t, c:["#FFB81C","#0B1220","#1FA971","#8B97B3"][i] }));
  h += `<div class="pg">${head()}<h2><span class="num">5</span>Presupuesto</h2>
    ${budgetTable(R, true)}
    <div class="two"><div class="fig">${donut(parts, { theme:"light", h:170 })}<div class="cap">Figura 5. Distribución de la inversión antes de IVA.</div></div>
    <div class="box am"><b>Costo por watt instalado:</b> ${mxn(R.costoWp, 2)} MXN/W (incluye baterías e IVA).<br><b>Vigencia:</b> precios consultados el ${FECHA_CONSULTA}; pueden cambiar sin previo aviso. Precios de paneles con base en pallets SYSCOM (nivel “${S.nivelPrecio}”); inversor y baterías con el mejor precio público encontrado.</div></div>
    <h2 style="margin-top:10px"><span class="num">6</span>Ahorro energético y económico</h2>
    <table><thead><tr><th>Concepto</th><th class="r">Valor</th></tr></thead><tbody>
      <tr><td>Tarifa considerada</td><td class="r">$${fmt(S.tarifa, 2)} MXN/kWh</td></tr>
      <tr><td>Consumo anual del aula</td><td class="r">${fmt(R.eAnio, 0)} kWh</td></tr>
      <tr><td>Generación solar anual</td><td class="r">${fmt(R.eGenAnio, 0)} kWh</td></tr>
      <tr><td>Energía solar aprovechada${S.excedentes === "campus" ? " (aula + resto del campus, mismo medidor)" : " (solo el aula)"}</td><td class="r">${fmt(R.eAprov, 0)} kWh</td></tr>
      <tr><td>Gasto actual en electricidad del aula</td><td class="r">${mxn(R.gastoActual)} / año</td></tr>
      <tr class="tot"><td>Ahorro anual estimado</td><td class="r">${mxn(R.ahorroAnio)} (${mxn(R.ahorroMes)}/mes)</td></tr></tbody></table>
    ${foot(5)}</div>`;

  h += `<div class="pg">${head()}<h2><span class="num">7</span>Periodo de recuperación de la inversión</h2>
    <div class="kp"><div><small>Recuperación simple</small><b>${isFinite(R.payback) ? fmt(R.payback, 1) + " años" : "—"}</b></div><div><small>Con aumento de tarifa ${S.incTarifa}%/año</small><b>${R.payback2 ? fmt(R.payback2, 1) + " años" : "> 25 años"}</b></div><div class="g"><small>Ahorro acumulado 25 años</small><b>${mxn(R.ahorro25)}</b></div><div class="g"><small>Beneficio neto 25 años</small><b>${mxn(R.beneficio25)}</b></div></div>
    <p><b>Recuperación simple</b> = inversión total ÷ ahorro del primer año = ${mxn(R.total)} ÷ ${mxn(R.ahorroAnio)} = <b>${isFinite(R.payback) ? fmt(R.payback, 2) : "—"} años</b>. El segundo cálculo considera que la tarifa sube ${S.incTarifa}% al año y que los paneles pierden ${S.degradacion}% de potencia al año.</p>
    <div class="fig">${groupBars(MESES, [{ n:"Generación FV", v:R.genMes, c:"#FFB81C" }, { n:"Consumo promedio", v:R.consMes, c:"#3E63C9" }], { theme:"light", unit:"kWh/mes", w:680, h:250 })}<div class="cap">Figura 6. Generación solar mensual estimada (varía con la estación) contra el consumo mensual promedio del aula.</div></div>
    <div class="fig">${cashChart(R.flujo, { theme:"light", w:680, h:250, payback:R.payback2 })}<div class="cap">Figura 7. Flujo de efectivo acumulado: rojo mientras se recupera la inversión, verde cuando ya hay ganancia (miles de MXN).</div></div>
    ${foot(7)}</div>`;

  /* 8. Supuestos + 9. Anexos */
  h += `<div class="pg">${head()}<h2><span class="num">8</span>Supuestos y limitaciones del modelo</h2>
    <ul>
      <li>Es un <b>dimensionamiento y cotización preliminar</b>; no sustituye un proyecto ejecutivo, una visita técnica, ni el trámite de interconexión con CFE.</li>
      <li>Horario del aula: lunes a viernes de 7:00 a 19:00 con ocupación aproximada del 50% (≈ 6 h/día efectivas), ${S.diasMes} días al mes y ${S.mesesAnio} meses al año (calendario escolar).</li>
      <li>Potencias estimadas: minisplit cassette 3 TR ≈ 3.5 kW (EER ≈ 10.3 BTU/Wh), luminaria LED industrial ≈ 50 W, proyector ≈ 300 W, 8 de 18 contactos en uso con ≈ 65 W cada uno. Se recomienda medir con un analizador de redes.</li>
      <li>HSP = ${S.hsp} h/día como valor anual conservador para Culiacán (NASA POWER reporta de ≈ 5.2 en invierno a ≈ 8.1 en primavera). PR = ${S.pr}. No se consideran sombras.</li>
      <li>Corrección por temperatura con T<sub>mín</sub> = ${S.tMin} °C (Voc) y T<sub>celda</sub> = ${S.tCellMax} °C (Vmp, usando β<sub>Pmax</sub> como aproximación conservadora). Para Leapton se usan coeficientes típicos de su serie NB cuando la ficha no los indica.</li>
      <li>${S.excedentes === "campus" ? "El aula no tiene medidor propio: comparte la acometida del campus, por lo que la energía que el aula no usa (tardes, fines de semana y vacaciones) la consumen otros edificios y se valora a la misma tarifa." : "El aula tiene medidor propio con medición neta (CFE): los excedentes anuales no se pagan."} Tarifa uniforme de $${fmt(S.tarifa, 2)}/kWh; no se modelan cargos por demanda ni horarios de la tarifa comercial.</li>
      <li>Baterías: eficiencia de ida y vuelta ${R.etaB * 100}%, DoD ${bt.dod * 100}%. El minisplit no se respalda con baterías.</li>
      <li>Balance del sistema (estructura, cableado, protecciones, tierra física, monitoreo, gateway e instalación) estimado como ${S.bos}% del costo del equipo.</li>
      <li>Precios en MXN consultados el ${FECHA_CONSULTA}. ${iv.notaPrecio} Los precios de paneles son de cuenta SYSCOM (pallet ÷ piezas).</li>
      <li>No se incluyen costos de mantenimiento, reemplazo de equipos, seguros ni financiamiento.</li>
    </ul>
    ${foot(8)}</div>
    <div class="pg">${head()}<h2><span class="num">9</span>Anexos y referencias técnicas</h2>
    <h3>A. Fórmulas utilizadas</h3>
    <table class="mono"><tbody>
      <tr><td>Energía diaria</td><td>E<sub>día</sub> = Σ(cantidad × W × h) / 1000 = ${fmt(R.eDia, 3)} kWh</td></tr>
      <tr><td>Potencia FV requerida</td><td>${S.metodo === "anual" ? `P = E<sub>año</sub> × c / (HSP × PR × 365)` : `P = E<sub>día</sub> × c / (HSP × PR)`} = ${fmt(R.kwpReq, 3)} kWp</td></tr>
      <tr><td>Número de paneles</td><td>N = ⌈P / P<sub>panel</sub>⌉ = ${R.nReq} → arreglo ${R.cfg.ns}S × ${R.cfg.np}P</td></tr>
      <tr><td>Serie / paralelo</td><td>V = Ns·V<sub>panel</sub> ; I = Np·I<sub>panel</sub> ; P = V·I</td></tr>
      <tr><td>Corrección térmica</td><td>Voc(T) = Voc·[1 + β<sub>Voc</sub>(T − 25 °C)]</td></tr>
      <tr><td>Banco de baterías</td><td>E<sub>nom</sub> = P<sub>resp</sub>·t / (DoD·η<sub>bat</sub>·η<sub>inv</sub>) = ${fmt(R.eBatNomReq, 2)} kWh → ${R.nb} baterías</td></tr>
      <tr><td>Ahorro / recuperación</td><td>${S.excedentes === "campus" ? "A = E<sub>gen</sub>·tarifa (el campus usa el sobrante)" : "A = min(E<sub>gen</sub>, E<sub>cons</sub>)·tarifa"} = ${mxn(R.ahorroAnio)} ; PRI = Inversión / A = ${isFinite(R.payback) ? fmt(R.payback, 2) : "—"} años</td></tr></tbody></table>
    <h3>B. Fuentes y fechas de consulta (${FECHA_CONSULTA})</h3>
    <ol style="font-size:8.6pt">
      <li>SYSCOM, pallet ${p.sku}: <a href="${p.url}">${p.url}</a>; ficha técnica: <a href="${p.ficha}">${p.ficha}</a></li>
      <li>${iv.marca} ${iv.modelo}: tienda ${esc(iv.fuente)} <a href="${iv.url}">${iv.url}</a>; SYSCOM <a href="${iv.syscom}">${iv.syscom}</a>; hoja de datos Hoymiles HYS-LV-USG1 V1.8 <a href="${iv.ficha}">${iv.ficha}</a></li>
      <li>${bt.marca} ${bt.modelo}: tienda ${esc(bt.fuente)} <a href="${bt.url}">${bt.url}</a>; SYSCOM <a href="${bt.syscom}">${bt.syscom}</a></li>
      <li>SYSCOM, “Guía de compatibilidad de componentes para sistemas solares híbridos: Huawei, Growatt, Hoymiles y Sol-Ark”: <a href="https://www.syscom.mx/blog/guia-de-compatibilidad-de-componentes-para-sistemas-solares-hibridos-huawei-growatt-hoymiles-y-sol-ark">syscom.mx/blog/guia-de-compatibilidad…</a></li>
      <li>Recurso solar de Culiacán (NASA POWER), ProfileSolar: <a href="https://profilesolar.com/countries/MX/">https://profilesolar.com/countries/MX/</a></li>
      <li>NOM-001-SEDE-2012, Artículo 690: Sistemas solares fotovoltaicos (referencia normativa para la ingeniería de detalle).</li>
    </ol>
    ${foot(9)}</div>`;
  $("#report").innerHTML = h;
}
function imprimir() { buildReport(); setTimeout(() => window.print(), 250); }

/* ---------------------------------------------------------------------
   8. INICIO
   --------------------------------------------------------------------- */
function init() {
  load();
  buildNav(); fillSelects(); bindInputs(); renderEquipos();
  const tb = $("#tbEq");
  tb.addEventListener("input", ev => {
    const t = ev.target, i = t.dataset.i, f = t.dataset.f; if (i === undefined) return;
    S.equipos[i][f] = f === "n" ? t.value : f === "r" ? t.checked : Math.max(0, num(t.value));
    update();
  });
  tb.addEventListener("change", ev => { const t = ev.target; if (t.dataset.f === "r") { S.equipos[t.dataset.i].r = t.checked; update(); } });
  tb.addEventListener("click", ev => { const d = ev.target.dataset.del; if (d !== undefined) { S.equipos.splice(+d, 1); renderEquipos(); update(); } });
  $("#btnAdd").onclick = () => { S.equipos.push({ n:"Nuevo equipo", q:1, w:100, h:2, r:false }); renderEquipos(); update(); };
  document.addEventListener("input", ev => { const id = ev.target.dataset && ev.target.dataset.precio; if (id) { S.precios[id] = num(ev.target.value); updateKeepFocus(ev.target); } });
  $("#btnCaso").onclick = () => { if (confirmReset()) { S = DEFAULT(); save(); $$("[data-k]").forEach(el => el.value = S[el.dataset.k]); renderEquipos(); update(); } };
  $("#btnPDF").onclick = imprimir; $("#btnPDF2").onclick = imprimir;
  window.addEventListener("beforeprint", buildReport);
  show((location.hash || "#proyecto").slice(1));
  update();
}
function confirmReset() { return true; }
function updateKeepFocus(el) { const id = el.dataset.precio, pos = el.selectionStart; update(); const n = document.querySelector(`[data-precio="${id}"]`); if (n) { n.focus(); try { n.setSelectionRange(pos, pos); } catch (e) {} } }
document.addEventListener("DOMContentLoaded", init);
