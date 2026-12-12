/* Sonecomx Supply Chain monitoring app */
{
const L = window.SCL;
const S = { loaded: new Set(), lang: 'en', data: { assign: {}, settings: null, staff: {}, agencies: {}, warehouses: {}, categories: {}, departments: {}, chains: {}, processes: {}, alerts: {}, kpiweeks: {}, bots: {}, botruns: {}, uploads: {}, outbox: {}, links: {}, manualchecks: {}, schedule: {}, orders: {}, plan: {}, followups: {}, days: {}, taskx: {} },
  edit: {}, tab: {}, uid: null, me: null, admin: false, canWrite: true, db: null, user: null, assets: null, ready: false, params: {}, kpiSel: {}, upl: null, alertFilter: 'open', logCache: {}, orgMode: 'people', uq: '', udep: '', uag: '' };
const SON_LISTS = { departments: ['Purchase Department', 'Warehouse Department', 'Inventory Control Department'],
  agencies: ['Activa', 'City', 'Ahala', 'Bassa FMCG', 'Bertoua', 'BNB Divers', 'BNB Electro', 'Bertoua Electro', 'Marche Central', 'Cosmos ELECT', 'DJEUGA', 'Hysacam', 'Ngaoundere', 'Village', 'EDEA', 'Hysacam FMCG', 'MC Pro', 'MESSASI', 'VILLAGE PRO'],
  categories: ['Metallurgie', 'Electromenager', 'Alimentaire', 'Quincaillerie'],
  extraAgencies: { 'Cosmos FMCG': true, 'Douche': false, 'Bassa Activa': false, 'Transitoire': false, 'Hysacam Usage': false },
  warehouses: [["AC1","SDV ACTIVA DOUALA","Activa","Showroom","Douala","ZONE DOUALA","Litoral"],["AC2","AGENCE CITY SPORT COSMOS","City","Depot","Douala","ZONE DOUALA","Litoral"],["ACH","ACTIVA HORS SITE","Activa","Hors site","Douala","DOUALA HORS SITE","Litoral"],["ACT","AGENCE DOUALA  AKWA  ACTIVA","Activa","Depot","Douala","ZONE DOUALA","Litoral"],["AH1","SDV AHALA","Ahala","Showroom","Yaounde","ZONE YAOUNDE","Central"],["AH2","DEPOT AHALA 2 (HANGAR)","Ahala","Depot","Yaounde","ZONE YAOUNDE","Central"],["AH3","DEPOT AHALA 3 SCI MM","Ahala","Depot","Yaounde","ZONE YAOUNDE","Central"],["AHA","DEPOT AHALA","Ahala","Depot","Yaounde","ZONE YAOUNDE","Central"],["ALH","AHALA HORS SITE","Ahala","Hors site","Yaounde","YAOUNDE HORS SITE","Central"],["BA2","DEPOT BASA FMCG COSMOS","Bassa FMCG","Depot","Douala","ZONE DOUALA","Litoral"],["BAH","DEPOT FMCG BASSA HORS SITE","Bassa FMCG","Hors site","Douala","ZONE DOUALA","Litoral"],["BN1","DEPOT SDV BONABERI DIVERS","BNB Divers","Showroom","Douala","ZONE DOUALA","Litoral"],["BNH","BONABERI HORS SITE","BNB Electro","Hors site","Douala","ZONE DOUALA","Litoral"],["BON","DEPOT AGENCE BONABERI","BNB Electro","Depot","Douala","ZONE DOUALA","Litoral"],["BR1","SDV BERTOUA","Bertoua","Showroom","Bertoua","ZONE BERTOUA","Central"],["BR2","DEPOT AGENCE BERTOUA","Bertoua","Depot","Bertoua","ZONE BERTOUA","Central"],["BR4","DEPOT BERTOUA BONIS","Bertoua","Depot","Bertoua","ZONE BERTOUA","Central"],["BRE","DEPOT BERTOUA ELECTROMENAGER","Bertoua Electro","Showroom","Bertoua","ZONE BERTOUA","Central"],["BRH","BERTOUA HORS SITE","Bertoua","Hors site","Bertoua","BERTOUA HORS SITE","Central"],["BRT","DEPOT PRINCIPAL BERTOUA","Bertoua","Depot","Bertoua","ZONE BERTOUA","Central"],["CI1","SDV CITY SPORT DOUALA","City","Showroom","Douala","ZONE DOUALA","Litoral"],["CIH","CITY SPORT HORS SITE","City","Hors site","Douala","DOUALA HORS SITE","Litoral"],["CS1","SDV FMCG COSMOS","Cosmos FMCG","Showroom","Douala","ZONE DOUALA","Litoral"],["CSH","FMCG COSMOS HORS SITE","Cosmos FMCG","Hors site","Douala","DOUALA HORS SITE","Litoral"],["DAC","DEFFECTUEUX (ACTIVA)","Activa","Deffectueux","Douala","ZONE DOUALA","Litoral"],["DAH","DEFFECTUEUX (AHALA)","Ahala","Deffectueux","Yaounde","ZONE YAOUNDE","Central"],["DBR","DEFFECTUEUX (BERTOUA)","Bertoua","Deffectueux","Bertoua","ZONE BERTOUA","Central"],["DCI","DEFFECTUEUX (CITY SPORT)","City","Deffectueux","Douala","ZONE DOUALA","Litoral"],["DDJ","DEPOT DEFFECTUEUX DJEUGA","DJEUGA","Deffectueux","Yaounde","ZONE YAOUNDE","Central"],["DEF","PRODUITS DEFFECTUEUX AGC FOUDA","Hysacam","Deffectueux","Yaounde","ZONE YAOUNDE","Central"],["DJ1","DEPOT SDV AGENCE DJEUGA","DJEUGA","Showroom","Yaounde","ZONE YAOUNDE","Central"],["DJ2","DEPOT DJEUGA ELECTRO (HYSACAM)","DJEUGA","Depot","Yaounde","ZONE YAOUNDE","Central"],["DJ3","DEPOT SDV MC ELECTRO","DJEUGA","Showroom","Yaounde","ZONE YAOUNDE","Central"],["DJE","DEPOT AGENCE DJEUGA","DJEUGA","Depot","Yaounde","ZONE YAOUNDE","Central"],["DVI","DEFFECTUEUX (VILLAGE)","Village","Deffectueux","Douala","ZONE DOUALA","Litoral"],["ED1","DEPOT SDV EDEA","EDEA","Showroom","Douala","ZONE DOUALA","Litoral"],["EDE","DEPOT AGENCE EDEA","EDEA","Depot","Douala","ZONE DOUALA","Litoral"],["FHS","FOUDA HORS SITE","Hysacam","Hors site","Yaounde","YAOUNDE HORS SITE","Central"],["FMH","DEPOT FMCG FOUDA HORS SITE","Hysacam FMCG","Hors site","Yaounde","YAOUNDE HORS SITE","Central"],["HY1","SHOW ROOM HYSACAM","Hysacam","Showroom","Yaounde","ZONE YAOUNDE","Central"],["HY4","DEPOT HYSACAM (FOUDA NOVIA)","Hysacam FMCG","Depot","Yaounde","ZONE YAOUNDE","Central"],["HY5","DEPOT SDV FMCG FOUDA","Hysacam FMCG","Showroom","Yaounde","ZONE YAOUNDE","Central"],["HYS","DEPOT HYSACAM","Hysacam","Depot","Yaounde","ZONE YAOUNDE","Central"],["MCH","MC PRO HORS SITE","MC Pro","Hors site","Yaounde","ZONE YAOUNDE","Central"],["MCP","DEPOT AGENCE MC PRO","MC Pro","Depot","Yaounde","ZONE YAOUNDE","Central"],["MES","AGENCE MESSASI","MESSASI","Depot","Yaounde","ZONE YAOUNDE","Central"],["MP1","DEPOT SDV AGENCE MC PRO","MC Pro","Showroom","Yaounde","ZONE YAOUNDE","Central"],["NG1","SDV NGAOUNDERE","Ngaoundere","Showroom","Ngaoundere","ZONE NGUAOUNDERE","Litoral"],["NG2","DEPOT AGC NGAOUNDERE","Ngaoundere","Depot","Ngaoundere","ZONE NGUAOUNDERE","Litoral"],["NGA","DEPOT PRINCIPALE AG NGAOUNDERE","Ngaoundere","Depot","Ngaoundere","ZONE NGUAOUNDERE","Litoral"],["NGH","NGAOUNDERE HORS SITE","Ngaoundere","Hors site","Ngaoundere","NGAOUNDERE HORS SITE","Litoral"],["PBR","PRODUCTION TOLE AGC BERTOUA","Bertoua","Production","Bertoua","ZONE BERTOUA","Central"],["PNG","PRODUCTION TOLE AGC NGAOUNDERE","Ngaoundere","Production","Ngaoundere","ZONE NGUAOUNDERE","Litoral"],["PRA","PRODUCTION TOLE AGC AHALA PRO","Ahala","Production","Yaounde","ZONE YAOUNDE","Central"],["PRD","PRODUCTION TOLE AGC FOUDA","Hysacam","Production","Yaounde","ZONE YAOUNDE","Central"],["RBD","RETRS/REMISE FOURN BONA DIVERS","BNB Divers","Remise","Douala","ZONE DOUALA","Litoral"],["RBN","RETOURS/REMISE FOURN BONABERI","BNB Electro","Remise","Douala","ZONE DOUALA","Litoral"],["RMA","DEPOT RIMEX AGENCE ACTIVA","Activa","Rimex Virtual","Douala","ZONE DOUALA","Litoral"],["RMB","DEPOT RIMEX AGENCE BERTOUA","Bertoua","Rimex Virtual","Bertoua","ZONE BERTOUA","Central"],["RMC","DEPOT RIMEX AGENCE CITY SPORT","City","Rimex Virtual","Douala","ZONE DOUALA","Litoral"],["RMH","DEPOT RIMEX AGENCE HYSACAM","Hysacam","Rimex Virtual","Yaounde","ZONE YAOUNDE","Central"],["RMN","DEPOT RIMEX AGENCE NGAOUNDERE","Ngaoundere","Rimex Virtual","Ngaoundere","ZONE NGUAOUNDERE","Litoral"],["RMV","DEPOT RIMEX AGENCE VILLAGE","Village","Rimex Virtual","Douala","ZONE DOUALA","Litoral"],["RTA","RETOURS/REMISE FOURN ACTIVA","Activa","Remise","Douala","ZONE DOUALA","Litoral"],["RTB","RETOURS/REMISE FOURN BERTOUA","Bertoua","Remise","Bertoua","ZONE BERTOUA","Central"],["RTC","RETOURS/REMISE FOURN CITY SPOR","City","Remise","Douala","ZONE DOUALA","Litoral"],["RTD","RETOURS/REMISE FOURN DOUCHE","Douche","Remise","Douala","ZONE DOUALA","Litoral"],["RTE","RETOURS/REMISE FOURN COS ELEC","Cosmos ELECT","Remise","Douala","ZONE DOUALA","Litoral"],["RTF","RETOURS/REMISE FOURN FOUDA","Hysacam","Remise","Yaounde","ZONE YAOUNDE","Central"],["RTG","RETRS/REMISE FOURN FMCG BASSA","Bassa Activa","Remise","Douala","ZONE DOUALA","Litoral"],["RTH","RETOURS/REMISE FOURN AHALA","Ahala","Remise","Yaounde","ZONE YAOUNDE","Central"],["RTK","RETOURS/REMISE FOURN FMCG BASS","Bassa FMCG","Remise","Douala","ZONE DOUALA","Litoral"],["RTM","RETOURS/REMISE FOURN MAR CEN","Marche Central","Remise","Yaounde","ZONE YAOUNDE","Central"],["RTN","RETOURS/REMISE FOURN NGAOUNDER","Ngaoundere","Remise","Ngaoundere","ZONE NGUAOUNDERE","Litoral"],["RTP","RETOURS/REMISE FOURN MC PRO","MC Pro","Remise","Yaounde","ZONE YAOUNDE","Central"],["RTS","RETOURS/REMISE FOURN FMCG COSM","Cosmos FMCG","Remise","Douala","ZONE DOUALA","Litoral"],["RTT","RETOURS/REMISE FOURN FMCG FOUD","Hysacam FMCG","Remise","Yaounde","ZONE YAOUNDE","Central"],["RTV","RETOURS/REMISE FOURN VILLAGE","Village","Remise","Douala","ZONE DOUALA","Litoral"],["RTX","RETOURS/REMISE FOURN EDEA","EDEA","Remise","Douala","ZONE DOUALA","Litoral"],["TBH","Transitory BERTOUA HORS SITE","Transitoire","Transitoire","Admin","BERTOUA HORS SITE","Admin"],["TCH","Transitory CITY SPORT HORS SIT","Transitoire","Transitoire","Admin","DOUALA HORS SITE","Admin"],["TDH","Transitory DOUALA HORS SITE","Transitoire","Transitoire","Admin","DOUALA HORS SITE","Admin"],["TNH","Transitory NGAOUNDERE HORS SIT","Transitoire","Transitoire","Admin","NGAOUNDERE HORS SITE","Admin"],["TRS","DEPOT TRANSITOIRE","Transitoire","Transitoire","Admin","ZONE YAOUNDE","Admin"],["TVH","Transitory VILLAGE HORS SITE","Transitoire","Transitoire","Admin","DOUALA HORS SITE","Admin"],["TYH","Transitory YAOUNDE HORS SITE","Transitoire","Transitoire","Admin","YAOUNDE HORS SITE","Admin"],["TZB","Transitory Zone Bertoua","Transitoire","Transitoire","Admin","ZONE BERTOUA","Admin"],["TZD","Transitory Zone Douala","Transitoire","Transitoire","Admin","ZONE DOUALA","Admin"],["TZN","Transitory Zone Nguaoundere","Transitoire","Transitoire","Admin","ZONE NGUAOUNDERE","Admin"],["TZY","Transitory Zone Yaounde","Transitoire","Transitoire","Admin","ZONE YAOUNDE","Admin"],["USA","DEPOT ARTICLES USAGE CNT","Hysacam Usage","USAGE","Admin","ZONE YAOUNDE","Admin"],["VA4","TOYOTA HIACE CE550LX (VAN4)YDE","Hysacam","Cash Van","Yaounde","ZONE YAOUNDE","Central"],["VA5","TOYOTA HIACE CE551LX (VAN5)YDE","Hysacam","Cash Van","Yaounde","ZONE YAOUNDE","Central"],["VA8","TOYOTA HIACE CH006852(VAN8)VIL","Village","Cash Van","Douala","ZONE DOUALA","Litoral"],["VA9","TOYOTA HIACE CH007076(VAN9)ACT","Activa","Cash Van","Douala","ZONE DOUALA","Litoral"],["VI1","SDV DOUALA VILLAGE","Village","Showroom","Douala","ZONE DOUALA","Litoral"],["VIH","VILLAGE HORS SITE","Village","Hors site","Douala","DOUALA HORS SITE","Litoral"],["VIL","DEPOT DOUALA  VILLAGE","Village","Depot","Douala","ZONE DOUALA","Litoral"],["VIP","DEPOT FOKOU VILLAGE PRO","VILLAGE PRO","Depot","Douala","ZONE DOUALA","Litoral"]] };
const AOR_STATUS_TPL = ['To be ordered', 'OOS', 'No truck available', 'Not priority'];
const PRC001_TPL = {
  'PRC001.R1': { rowKey: 'item', storage: 'exceptions', keepWhen: 'Status in To be ordered, OOS, No truck available', retention: 60, scope: { store: true, category: true }, approval: true,
    columns: [
      { key: 'supplier', name: 'Supplier', alts: ['Fournisseur'], fate: 'keep' },
      { key: 'item', name: 'Item Code', alts: ['Code', 'Code article'], required: true, fate: 'keep' },
      { key: 'desc', name: 'Description', alts: ['Desc', 'Désignation'], fate: 'keep' },
      { key: 'class', name: 'Class', alts: ['ABC', 'Classe'], first: true, fate: 'keep' },
      { key: 'cat', name: 'Category', alts: ['Catégorie'], fate: 'check' },
      { key: 'loc', name: 'Locations', alts: ['Location', 'Magasin'], map: 'store', fate: 'check' },
      { key: 'qty', name: 'Qnt to be ordered', alts: ['Qty to be ordered', 'Quantité à commander'], type: 'number', fate: 'keep' },
      { key: 'status', name: 'Status', alts: ['Statut'], required: true, values: AOR_STATUS_TPL, count: true, fate: 'keep', aliases: { 'to be order': 'To be ordered', 'a commander': 'To be ordered', 'oos': 'OOS', 'out of stock': 'OOS', 'rupture': 'OOS', 'no truck': 'No truck available', 'pas de camion': 'No truck available', 'not prio': 'Not priority', 'non prioritaire': 'Not priority' } },
      { key: 'load', name: 'Trucks', alts: ['Camions'], type: 'number', fate: 'keep' },
      { key: 'truck', name: 'Truck #', alts: ['Truck', 'Truck No', 'Camion'], fate: 'keep' },
      { key: 'wpc', name: 'Weight/PC', alts: ['Poids/PC'], type: 'number', fate: 'check' },
      { key: 'weight', name: 'Weight (kg)', calc: 'qty*wpc', fate: 'keep' },
      { key: 'pct', name: '% from Optimal', type: 'number', fate: 'keep' }],
    checks: [{ when: 'Status = To be ordered', need: 'truck', msg: 'To be ordered without Truck #' }] },
  'PRC001.R2': { rowKey: 'item', storage: 'lines', retention: 60, scope: { store: false, category: false }, approval: false,
    columns: [
      { key: 'item', name: 'Item Code', alts: ['Code', 'Item', 'Article'], required: true, fate: 'keep' },
      { key: 'store', name: 'Location', alts: ['Agency', 'Branch', 'Agence', 'Magasin', 'Site', 'Depot', 'Store'], fate: 'keep' },
      { key: 'qty', name: 'Quantity', alts: ['Qty', 'Quantité', 'Qte'], type: 'number', fate: 'keep' },
      { key: 'po', name: 'PO Number', alts: ['PO', 'N° BC', 'Order'], fate: 'keep' },
      { key: 'supplier', name: 'Supplier', alts: ['Fournisseur'], fate: 'keep' }] },
  'PRC001.R3': { rowKey: 'item', storage: 'results', retention: 60, scope: { store: false, category: true }, approval: false,
    columns: [
      { key: 'store', name: 'Agency', alts: ['Branch', 'Location', 'Agence'], required: true, fate: 'keep' },
      { key: 'item', name: 'Item Code', alts: ['Code'], required: true, fate: 'keep' },
      { key: 'desc', name: 'Description', alts: ['Desc'], fate: 'keep' },
      { key: 'cat', name: 'Category', alts: ['Catégorie'], fate: 'check' },
      { key: 'class', name: 'Class', alts: ['ABC'], first: true, fate: 'keep' },
      { key: 'stock', name: 'Stock', alts: ['Qty'], type: 'number', required: true, fate: 'keep' },
      { key: 'opt', name: 'Opt', alts: ['Optimal', 'Optimal Stock'], type: 'number', required: true, fate: 'keep' },
      { key: 'status', name: 'Status', alts: ['Statut', 'Comments'], values: ['Supplier OOS'], count: true, fate: 'keep', aliases: { 'suplier oos': 'Supplier OOS', 'supplier oos': 'Supplier OOS', 'oos': 'Supplier OOS', 'rupture': 'Supplier OOS', 'out of stock': 'Supplier OOS' } }] }
};
const PRC001_RULES = [
  { id: 'PRC001.RU1', reportId: 'PRC001.R1', when: 'Status = OOS; Class = A', action: 'alert', alertId: 'PRC001.A4', enabled: true },
  { id: 'PRC001.RU2', reportId: 'PRC001.R1', when: 'Status = No truck available', action: 'alert', alertId: 'PRC001.A6', enabled: true },
  { id: 'PRC001.RU3', reportId: 'PRC001.R1', when: 'Status = To be ordered; Truck # not empty', action: 'task', title: 'Enter the PO in Vdolphin', groupBy: 'truck, supplier', field: 'po', fieldLabel: 'PO number', assignKey: 'dataEntry', assignLabel: 'Data entry (PO in Vdolphin)', role: 'Data Entry Officer', dueKey: 'ordersBy', dueLabel: 'Orders passed by', sum: 'load, weight', approval: false, enabled: true },
  { id: 'PRC001.RU4', reportId: 'PRC001.R1', when: 'Status = To be ordered; Truck # not empty', action: 'task', title: 'Create the SO transport', groupBy: 'truck', field: 'so', fieldLabel: 'SO transport number', assignKey: 'soBy', assignLabel: 'SO transport by', role: 'Data Entry Officer', dueKey: 'ordersBy', dueLabel: 'Orders passed by', sum: 'load, weight', approval: false, enabled: true }];


const DEFAULTS = { lang: 'en', locations: ['Activa', 'Ahala', 'Bertoua', 'Hysacam', 'Ngaoundere', 'Village'], workdays: [1, 2, 3, 4, 5, 6], holidays: [], adminEmail: '', emailOn: true };
const PALETTE = ['#0a5cff', '#e6261f', '#00a05a', '#ffb400', '#7a3cff', '#00a3c4', '#ff6a00', '#c2185b', '#5d6b7a', '#2e7d32', '#8d6e63', '#283593'];
const IC = {
  home: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  chain: '<circle cx="5" cy="6" r="2"/><circle cx="19" cy="6" r="2"/><circle cx="12" cy="18" r="2"/><path d="M7 6h10M6 8l5 8M18 8l-5 8"/>',
  org: '<rect x="9" y="3" width="6" height="5" rx="1"/><rect x="3" y="16" width="6" height="5" rx="1"/><rect x="15" y="16" width="6" height="5" rx="1"/><path d="M12 8v4M6 16v-4h12v4"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5"/><circle cx="17.5" cy="9" r="2.5"/><path d="M17 14c2.4.2 4 1.8 4.5 4.5"/>',
  reports: '<path d="M6 2h9l5 5v15H6z"/><path d="M14 2v6h6M9 13h8M9 17h6"/>',
  kpi: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  alerts: '<path d="M12 3a6 6 0 0 0-6 6v4l-2 3h16l-2-3V9a6 6 0 0 0-6-6z"/><path d="M10 19a2 2 0 0 0 4 0"/>',
  bots: '<rect x="4" y="7" width="16" height="12" rx="3"/><path d="M12 3v4M9 12h.01M15 12h.01M9 16h6"/>',
  master: '<path d="M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3z"/><path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
  admin: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.9 1.2V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-2.9-1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.7 1.7 0 0 0 3 15.1H3a2 2 0 1 1 0-4h.1A1.7 1.7 0 0 0 4.6 9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 10.3 5V5a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 2.9 1.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0 1.2 2.9H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  raci: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18M15 3v18"/>',
  schedule: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M8 14h3M8 17h6"/>',
  orders: '<path d="M2 7h11v9H2zM13 10h4l4 4v2h-8z"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
  approvals: '<path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="9"/>',
  tasks: '<path d="M9 6h11M9 12h11M9 18h11"/><path d="M3 6l1.5 1.5L7 5M3 12l1.5 1.5L7 11M3 18l1.5 1.5L7 17"/>',
  plus: '<path d="M12 5v14M5 12h14"/>', edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/>', upload: '<path d="M12 16V4M7 9l5-5 5 5M4 20h16"/>', check: '<path d="M5 12l5 5L20 7"/>'
};
const ico = (k, s) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" ${s ? `width="${s}" height="${s}"` : ''}>${IC[k] || ''}</svg>`;
const NAV = [['Overview', [['home', 'Dashboard'], ['tasks', 'Tasks'], ['approvals', 'Approvals']]], ['Operations', [['schedule', 'Plan'], ['orders', 'Follow ups'], ['reports', 'Reports']]], ['Performance', [['kpi', 'KPIs'], ['alerts', 'Alerts'], ['bots', 'Auditor bots']]], ['Structure', [['chain', 'Value chain'], ['raci', 'RACI'], ['org', 'Organigram'], ['users', 'Users']]], ['Administration', [['master', 'Master data'], ['admin', 'Settings']]]];
const VIEWS = NAV.flatMap(g => g[1]);
const initials = n => String(n || '?').trim().split(/\s+/).slice(0, 2).map(w => w[0]).join('').toUpperCase();
const $ = s => document.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const t = s => (S.lang === 'fr' && window.I18N_FR && I18N_FR[s]) || s;
const pct = v => v == null ? '' : (v * 100).toFixed(1) + '%';
const clone = o => JSON.parse(JSON.stringify(o));
const slug = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^A-Za-z0-9]/g, '') || 'all';
const nowParts = () => L.localParts(new Date());
const today = () => nowParts().date;
const settings = () => { const st = Object.assign({}, DEFAULTS, S.data.settings || {}); const ag = agencyList(); if (ag.length) st.locations = ag; return st; };
const agencyList = () => Object.values(S.data.agencies || {}).filter(a => a.active !== false).sort((a, b) => (a.name || '').localeCompare(b.name || '')).map(a => a.name);
const categoryList = () => Object.values(S.data.categories || {}).map(c => c.name).filter(Boolean).sort();
const userCats = u => Array.isArray(u.categories) ? u.categories : (u.category ? [u.category] : []);
const roleCat = name => ((allRoles().find(r => r.name === name) || {}).category || 'D');
const departmentList = () => Object.values(S.data.departments || {}).map(d => d.name).sort();
const usersArr = () => Object.entries(S.data.staff).map(([id, s]) => ({ id, ...s })).sort((a, b) => (a.name || '').localeCompare(b.name || ''));
const procs = () => Object.values(S.data.processes).sort((a, b) => (a.chain + String(a.order).padStart(4, '0')).localeCompare(b.chain + String(b.order).padStart(4, '0')));
const pmode = p => p.status === 'Retired' ? 'retired' : (p.mode || (p.active === false ? 'inactive' : 'active'));
const activeProcs = () => procs().filter(p => ['active', 'test'].includes(pmode(p)));
const MODES = [['active', 'Active'], ['test', 'Under test'], ['inactive', 'Inactive']];
const modeChip = p => { const m = pmode(p); return `<span class="chip ${m === 'active' ? 'c-g' : m === 'test' ? 'c-a' : ''}">${esc(t({ active: 'Active', test: 'Under test', inactive: 'Inactive', retired: 'Retired' }[m]))}</span>`; };
const weekCat = w => w.category || 'Metallurgie';
const kpiCats = pid => [...new Set(Object.values(S.data.kpiweeks).filter(w => w.processId === pid && w.source !== 'history').map(weekCat))].sort();
const kpiCatSel = pid => { const cs = kpiCats(pid); return cs.includes(S.kpiSel.c) ? S.kpiSel.c : (cs.includes('Metallurgie') ? 'Metallurgie' : cs[0]); };
const realWeeks = (pid, cat) => { const c = cat === undefined ? kpiCatSel(pid) : cat; return Object.values(S.data.kpiweeks).filter(w => w.processId === pid && w.source !== 'history' && (!c || weekCat(w) === c)).sort((a, b) => a.key.localeCompare(b.key)); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
let renderTimer = null;
function scheduleRender() { clearTimeout(renderTimer); renderTimer = setTimeout(() => { if (!Object.values(S.edit).some(Boolean) && !S.upl?.busy) render(); }, 120); }
function toast(msg, ms) { const d = document.createElement('div'); d.className = 'toast'; d.textContent = msg; document.body.appendChild(d); setTimeout(() => d.remove(), ms || 3200); }
function fail(e) { console.error(e); const code = e && e.code; toast(code === 'invalid_argument' ? t('You do not have the right to change this.') : code === 'quota_exceeded' ? t('Storage is full. Ask the administrator to clean old data.') : t('Something went wrong: ') + (e && e.message || e), 5000); }

/* ---------- roles and people ---------- */
function allRoles() {
  const map = new Map();
  Object.values(S.data.chains).forEach(c => (c.roles || []).forEach(r => { if (!map.has(r.name)) map.set(r.name, r); }));
  return [...map.values()];
}
function roleNames() { const n = allRoles().map(r => r.name); procs().forEach(p => { if (p.owner && !n.includes(p.owner)) n.push(p.owner); }); return n; }
let colorMap = null;
function roleColor(name) {
  if (!colorMap) { colorMap = {}; const seen = []; procs().forEach(p => p.subs.forEach(s => { if (s.role && !seen.includes(s.role)) seen.push(s.role); })); allRoles().forEach(r => { if (!seen.includes(r.name)) seen.push(r.name); }); seen.forEach((r, i) => colorMap[r] = PALETTE[i % PALETTE.length]); }
  return colorMap[name] || '#5d6b7a';
}
const roleMatch = (staff, role) => { const r = allRoles().find(x => x.name === role || x.code === role); return staff.role === role || (r && (staff.role === r.name || staff.role === r.code)); };
function staffFor(role, location) {
  return Object.entries(S.data.staff).map(([id, s]) => ({ id, ...s })).filter(s => s.active !== false && roleMatch(s, role) && (!location || !s.locations || !s.locations.length || s.locations.map(L.norm).includes(L.norm(location))));
}
function emailsFor(roles, location) {
  const out = new Set(); (roles || []).filter(Boolean).forEach(r => staffFor(r, location).forEach(s => s.email && out.add(s.email)));
  if (!out.size && settings().adminEmail) out.add(settings().adminEmail);
  return [...out];
}
function myStaff() {
  if (S.viewAs && S.data.staff[S.viewAs]) return { id: S.viewAs, ...S.data.staff[S.viewAs] };
  const link = S.uid && S.data.links[S.uid]; if (link && !link.out && S.data.staff[link.staffId]) return { id: link.staffId, ...S.data.staff[link.staffId] };
  return null;
}
const reportsAll = () => { const m = {}; procs().forEach(p => p.reports.forEach(r => m[r.id] = { ...r, processId: p.id })); return m; };

/* ---------- db writes ---------- */
async function put(path, data) { await S.db.doc(path).set(data); }
async function logChange(processId, what, why) {
  try { await S.db.collection('changelog').add({ at: new Date().toISOString(), by: S.uid || '', byStaff: (myStaff() || {}).name || '', processId: processId || '', what, why: why || '' }); delete S.logCache[processId]; } catch (e) { fail(e); }
}
async function saveProcess(p, what, why) {
  colorMap = null;
  try { await put('processes/' + p.id, clone(p)); await logChange(p.id, what, why); toast(t('Saved')); } catch (e) { fail(e); }
}
async function outbox(key, roles, location, subject, body, meta) {
  let to = emailsFor(roles, location);
  if (meta && meta.test) { to = settings().adminEmail ? [settings().adminEmail] : []; subject = '[TEST] ' + subject; }
  try { await put('outbox/' + key.replace(/[^A-Za-z0-9_.:@+~-]/g, '_').slice(0, 180), { to, roles, location: location || '', subject, body, status: settings().emailOn ? 'pending' : 'off', createdAt: new Date().toISOString(), ...(meta || {}) }); } catch (e) { fail(e); }
}
async function raiseAlert(def, p, opts) {
  const at = new Date();
  const id = `${def.id}_${opts.date || today()}_${slug(opts.location)}${opts.suffix || ''}`;
  const cat0 = (opts.extra || {}).category || ''; const to = opts.to || asResolve('alert', def.id, opts.location || '', cat0).people; const escTo = opts.escTo || asResolve('esc', def.id, opts.location || '', cat0).people;
  const doc = { ...(opts.extra || {}), to, escTo, test: pmode(p) === 'test', alertId: def.id, processId: p.id, processName: p.name, date: opts.date || today(), at: at.toISOString(), text: def.trigger, details: opts.details || '', location: opts.location || '', severity: def.severity || 'Medium', notify: def.notify, escalateTo: def.escalateTo, escalateAt: def.escalateMinutes ? new Date(at.getTime() + def.escalateMinutes * 60000).toISOString() : '', escalated: false, status: 'open', raisedBy: S.uid || '' };
  try {
    await put('alerts/' + id, doc);
    if (to.length) await mailTo('alert_' + id, emailsForIds(to), `[${def.severity || 'Alert'}] ${p.id} ${def.trigger}${opts.location ? ' (' + opts.location + ')' : ''}`,
      `${def.trigger}\n${opts.details || def.threshold || ''}\n\n${t('Process')}: ${p.id} ${p.name}\n${t('Location')}: ${opts.location || ''}\n${t('Date')}: ${doc.date}`, { kind: 'alert', alertDoc: id, test: pmode(p) === 'test' });
  } catch (e) { fail(e); }
}

/* ---------- dialogs ---------- */
function openDlg(html) { $('#dlgBody').innerHTML = html; const d = $('#dlg'); if (!d.open) d.showModal(); return d; }
function closeDlg() { const d = $('#dlg'); if (d.open) d.close(); }
function ask(title, fields, okLabel) {
  return new Promise(res => {
    openDlg(`<h3>${esc(title)}</h3><form id="askf" class="grid">${fields.map(f => `<label class="f">${esc(f.label)}${f.type === 'select' ? `<select name="${f.name}">${f.options.map(o => `<option value="${esc(o[0] ?? o)}">${esc(o[1] ?? o)}</option>`).join('')}</select>` : f.type === 'textarea' ? `<textarea name="${f.name}" ${f.required ? 'required' : ''}>${esc(f.value || '')}</textarea>` : `<input name="${f.name}" type="${f.type || 'text'}" value="${esc(f.value || '')}" ${f.required ? 'required' : ''}>`}</label>`).join('')}
      <div class="row"><button class="btn blue" type="submit">${esc(okLabel || t('Confirm'))}</button><button class="btn alt" type="button" id="askc">${t('Cancel')}</button></div></form>`);
    $('#askf').onsubmit = e => { e.preventDefault(); const v = Object.fromEntries(new FormData(e.target)); closeDlg(); res(v); };
    $('#askc').onclick = () => { closeDlg(); res(null); };
  });
}
const askWhy = what => ask(what || t('Save the change'), [{ name: 'why', label: t('Why is this changed? (kept in the change log)'), type: 'textarea', required: true }], t('Save'));
const confirmDlg = (title, text) => new Promise(res => { openDlg(`<h3>${esc(title)}</h3><p>${esc(text)}</p><div class="row"><button class="btn blue" id="cy">${t('Confirm')}</button><button class="btn alt" id="cn">${t('Cancel')}</button></div>`); $('#cy').onclick = () => { closeDlg(); res(true); }; $('#cn').onclick = () => { closeDlg(); res(false); }; });

/* ---------- editable table ---------- */
function etable(key, rows, cols, opts) {
  opts = opts || {}; const on = S.edit[key]; if (on && S.edit[key + ':rows']) rows = S.edit[key + ':rows'];
  const cell = (c, v, i, r) => {
    if (!on || c.ro || (c.lock && r && r._id)) return c.type === 'bool' ? (v === false ? t('No') : t('Yes')) : c.fmt ? c.fmt(v) : esc(v ?? '');
    const a = `data-t="${key}" data-i="${i}" data-k="${c.k}"`;
    if (c.type === 'select') return `<select ${a}><option value=""></option>${(typeof c.opts === 'function' ? c.opts() : c.opts).map(o => { const [val, lab] = Array.isArray(o) ? o : [o, o]; return `<option value="${esc(val)}" ${String(val) === String(v ?? '') ? 'selected' : ''}>${esc(t(lab))}</option>`; }).join('')}</select>`;
    if (c.type === 'bool') return `<input type="checkbox" ${a} ${v === false ? '' : 'checked'}>`;
    if (c.type === 'long') return `<textarea ${a} style="min-width:220px">${esc(v ?? '')}</textarea>`;
    return `<input ${a} type="${c.type === 'num' ? 'number' : c.type === 'time' ? 'time' : 'text'}" step="any" value="${esc(v ?? '')}" style="width:${c.w || 140}px">`;
  };
  const can = S.admin && !opts.readonly;
  return `<div class="scroll tbl"><table data-et="${key}"><thead><tr>${cols.map(c => `<th class="${c.type === 'num' ? 'n' : ''}">${esc(t(c.l))}</th>`).join('')}${on ? '<th></th>' : ''}</tr></thead><tbody>
    ${rows.length ? rows.map((r, i) => `<tr>${cols.map(c => `<td class="${c.type === 'num' && !on ? 'n' : ''}">${cell(c, r[c.k], i, r)}</td>`).join('')}${on ? `<td>${opts.keep && r._id ? '' : `<button class="btn sm alt" data-act="etDel" data-key="${key}" data-i="${i}">${t('Remove')}</button>`}</td>` : ''}</tr>`).join('') : `<tr><td colspan="${cols.length + 1}" class="note">${t('Nothing yet.')}</td></tr>`}
    </tbody></table></div>
    ${can ? `<div class="row" style="margin-top:10px">${on ? `<button class="btn blue sm" data-act="etSave" data-key="${key}">${t('Save changes')}</button>${opts.add === false ? '' : `<button class="btn alt sm" data-act="etAdd" data-key="${key}">${t('Add a row')}</button>`}<button class="btn alt sm" data-act="etCancel" data-key="${key}">${t('Cancel')}</button>` : `<button class="btn alt sm" data-act="etEdit" data-key="${key}">${t('Edit')}</button>`}</div>` : ''}`;
}
const ET = {}; // key -> {get():rows, cols, save(rows)}
function etCollect(key) {
  const spec = ET[key]; const rows = clone(S.edit[key + ':rows'] || spec.get());
  document.querySelectorAll(`[data-t="${key}"]`).forEach(el => {
    const i = +el.dataset.i, k = el.dataset.k, c = spec.cols.find(x => x.k === k); if (!rows[i]) return;
    let v = el.type === 'checkbox' ? el.checked : el.value;
    if (c.type === 'num') v = v === '' ? null : +v;
    rows[i][k] = v;
  });
  return rows;
}

/* ---------- navigation ---------- */
function renderNav() {
  const v = (location.hash || '#home').slice(1).split('-')[0]; const cur = v === 'p' ? 'chain' : v === 'u' ? 'org' : v;
  const openAl = Object.values(S.data.alerts).filter(a => a.status === 'open' && (fullView() || (myStaff() && inScopeAlert(a)))).length; const nAp = S.ready ? approvalsFor(myStaff()).length : 0;
  const navG = NAV.map(([g, items]) => [g, items.filter(([k]) => canSee(k))]).filter(([, items]) => items.length);
  $('#nav').innerHTML = (S.viewAs ? `<div class="pvbar">${t('Preview as')} <b>${esc(staffName(S.viewAs))}</b><button class="btn sm" data-act="viewAsStop">${t('Stop')}</button></div>` : '') + navG.map(([g, items]) => `<div class="grp">${esc(t(g))}</div>` + items.map(([k, l]) => `<a href="#${k}" class="${cur === k ? 'on' : ''}">${ico(k)}<span>${esc(t(l))}</span>${k === 'alerts' && openAl ? `<span class="badge">${openAl}</span>` : ''}${k === 'approvals' && nAp ? `<span class="badge">${nAp}</span>` : ''}</a>`).join('')).join('');
  document.querySelectorAll('#lang button').forEach(b => b.classList.toggle('on', b.dataset.l === S.lang));
  const ms = myStaff(); const nm = ms ? ms.name : (S.me && S.me.name) || '';
  $('#me').innerHTML = nm ? `<span class="av">${esc(initials(nm))}</span><span><b style="color:var(--ink)">${esc(nm)}</b><br>${esc(ms ? ms.role : (S.admin ? t('Administrator') : ''))}${S.admin && !S.viewAs ? ' · ' + t('Manager') : ''}${!S.admin && !S.viewAs && ms ? ` · <a href="#" data-act="pwChange">${t('Password')}</a> · <a href="#" data-act="signOut">${t('Sign out')}</a>` : ''}</span>` : '';
  const lab = (VIEWS.find(x => x[0] === cur) || ['', ''])[1];
  $('#crumb').innerHTML = `${t('Sonecomx Supply Chain')} › <b>${esc(t(lab))}</b>`;
  $('#sideFoot').textContent = `${t('Cameroon time')} · ${nowParts().time}`;
  document.documentElement.lang = S.lang; $('#side').classList.remove('open');
}
function render() {
  renderNav(); colorMap = null;
  const h = (location.hash || '#home').slice(1); const [v, ...rest] = h.split('-');
  const el = $('#view');
  if (!S.ready) { el.innerHTML = `<div class="empty">${t('Connecting to the data store.')}</div>`; return; }
  try {
    const gate = accessGate(v, rest.join('-'));
    el.innerHTML = gate !== null ? gate : v === 'schedule' ? viewPlan() : v === 'orders' ? viewFollowups() : v === 'tasks' ? viewTasks() : v === 'approvals' ? viewApprovals() : v === 'chain' || v === 'p' ? viewChain(v === 'p' ? rest.join('-') : null) : v === 'org' ? viewOrg() : v === 'u' ? viewPerson(rest.join('-')) : v === 'users' ? viewUsers() : v === 'raci' ? viewRaci() : v === 'master' ? viewMaster() : v === 'reports' ? viewReports() : v === 'kpi' ? viewKpi() : v === 'alerts' ? viewAlerts() : v === 'bots' ? viewBots() : v === 'admin' ? viewAdmin() : viewHome();
    afterRender(v); if (S.admin && S.migrated === false && !migrating && Date.now() - (S.migTry || 0) > 60000) { S.migTry = Date.now(); runMigrations(); } if (['home', 'orders', 'schedule', 'tasks', 'approvals'].includes(v)) { checkLate(); ensureDay(today()); }
  } catch (e) { console.error(e); el.innerHTML = `<div class="empty">${t('This page could not be drawn.')} ${esc(e.message)}</div>`; }
}
window.addEventListener('hashchange', () => { S.edit = {}; render(); window.scrollTo(0, 0); });
document.addEventListener('click', e => {
  if (e.target.closest('#menuBtn')) { $('#side').classList.toggle('open'); return; }
  const lb = e.target.closest('#lang button'); if (lb) { S.lang = lb.dataset.l; try { localStorage.setItem('scl_lang', S.lang); } catch (x) {} render(); return; }
  const b = e.target.closest('[data-act]'); if (!b) return; const f = ACT[b.dataset.act]; if (f) { e.preventDefault(); f(b, e); }
});

/* ---------- report status helpers ---------- */
function expectedToday(dateStr) {
  const st = settings(); const out = [];
  if ((st.holidays || []).includes(dateStr)) return out;
  activeProcs().forEach(p => p.reports.forEach(r => {
    if (!L.isDue(r, dateStr, st.workdays)) return;
    slotsOf(r, null, dateStr).forEach(sl => out.push({ p, r, loc: sl.loc, cat: sl.cat, due: sl.due }));
  }));
  return out;
}
/* a slot is one expected upload: store (loc) and product category (cat) */
const perCat = r => r.perCategory != null ? !!r.perCategory : (r.kind === 'decision' && !!r.perLocation);
const slotKey = (loc, cat) => slug(loc || '') + (cat ? '_' + slug(cat) : '');
const slotText = (loc, cat) => [loc, cat].filter(Boolean).join(' · ');
function uploadFor(r, date, loc, cat) { const g = (l, c) => S.data.uploads[`${r.id}_${date}_${slotKey(l, c)}`]; return g(loc, cat) || (loc && !r.perLocation ? g('', cat) : null) || (cat && !perCat(r) ? g(loc, '') : null) || ((loc || cat) && !r.perLocation && !perCat(r) ? g('', '') : null); }
function slotStatus(r, date, loc, cat, due) {
  const u = uploadFor(r, date, loc, cat); const np = nowParts(); due = due || r.dueTime;
  if (u) return u.onTime ? ['g', t('On time') + ' ' + (u.localTime || '')] : ['a', t('Late') + ' ' + (u.localTime || '')];
  if (date < np.date || (date === np.date && due && np.time > due)) return ['r', t('Missing')];
  return ['', t('Due') + ' ' + (due || '')];
}

/* ---------- HOME ---------- */
function viewHome() {
  if (!fullView()) return viewMyHome();
  const d = today(); const exp = expectedToday(d); const st = exp.map(x => slotStatus(x.r, d, x.loc, x.cat, x.due));
  const done = st.filter(s => s[0] === 'g' || s[0] === 'a').length; const miss = st.filter(s => s[0] === 'r').length;
  const open = Object.values(S.data.alerts).filter(a => a.status === 'open');
  const ms = myStaff();
  const mine = ms ? exp.filter(x => roleMatch(ms, x.r.preparedBy) && slotsOf(x.r, ms, d).some(sl => sl.loc === x.loc && sl.cat === x.cat)) : [];
  const lastRun = Object.values(S.data.botruns).sort((a, b) => b.at.localeCompare(a.at))[0];
  const fails = lastRun ? lastRun.results.filter(r => r.status === 'fail').length : null;
  const kpiP = activeProcs().find(p => p.kpiCalc); const weeks = kpiP ? realWeeks(kpiP.id) : [];
  const lw = weeks[weeks.length - 1];
  const companyRate = (w, cls) => { const rs = w.rows.filter(r => r.cls === cls); const tot = rs.reduce((s, r) => s + r.total, 0); return tot ? rs.reduce((s, r) => s + r.inRange, 0) / tot : null; };
  return `<div class="pagehead"><div><h1>${t('Dashboard')}</h1><p>${t('Today')} · ${esc(fmtDate(d))}</p></div></div>
  <div class="grid g4" style="margin:0 0 22px">
    <div class="card stat"><div class="ic">${ico('reports')}</div><div><b>${done}/${exp.length}</b><span>${t('Reports uploaded today')}${miss ? ` · <span class="chip c-r">${miss} ${t('missing')}</span>` : ''}</span></div></div>
    <div class="card stat"><div class="ic">${ico('alerts')}</div><div><b>${open.length}</b><span>${t('Open alerts')}</span></div></div>
    <div class="card stat"><div class="ic">${ico('kpi')}</div><div><b>${lw && kpiP ? pct(companyRate(lw, 'A')) : '·'}</b><span>${kpiP ? esc(kpiP.kpis[0]?.name || '') + ' · ' + t('week') + ' ' + (lw ? lw.week : '') : t('No KPI yet')}</span></div></div>
    <div class="card stat"><div class="ic">${ico('bots')}</div><div><b>${fails == null ? '0' : fails}</b><span>${fails == null ? t('No bot run yet') : t('Failed audit checks in the last bot run')}</span></div></div>
  </div>
  ${ms ? `<h2>${t('My reports today')}</h2>${mine.length ? `<div class="scroll tbl"><table class="stack"><thead><tr><th>${t('Report')}</th><th>${t('Location')}</th><th>${t('Due')}</th><th>${t('Status')}</th><th></th></tr></thead><tbody>${mine.map(x => { const s = slotStatus(x.r, d, x.loc, x.cat, x.due); return `<tr><td><b>${esc(x.r.name)}</b><div class="note">${esc(x.r.id)}</div></td><td>${esc(slotText(x.loc, x.cat))}</td><td>${esc(x.due || x.r.dueTime || '')}</td><td><span class="chip c-${s[0]}">${esc(s[1])}</span></td><td><a class="btn sm" href="#reports" data-act="goUpload" data-r="${x.r.id}" data-loc="${esc(x.loc)}" data-cat="${esc(x.cat || '')}">${t('Upload')}</a></td></tr>`; }).join('')}</tbody></table></div>` : `<p class="note">${t('Nothing due for you today.')}</p>`}` : (S.uid ? `<div class="card" style="margin-bottom:18px">${t('Link your account to your user in Settings to see your own reports.')}</div>` : '')}
  <h2 style="margin-top:22px">${t('Report status today')}</h2>
  ${exp.length ? `<div class="scroll tbl"><table class="stack"><thead><tr><th>${t('Report')}</th><th>${t('Location')}</th><th>${t('Prepared by')}</th><th>${t('Due')}</th><th>${t('Status')}</th></tr></thead><tbody>${exp.map(x => { const s = slotStatus(x.r, d, x.loc, x.cat, x.due); return `<tr><td>${esc(x.r.name)} <span class="note">${esc(x.r.id)}</span></td><td>${esc(slotText(x.loc, x.cat))}</td><td>${esc(x.r.preparedBy)}</td><td>${esc(x.due || x.r.dueTime || '')}</td><td><span class="chip c-${s[0]}">${esc(s[1])}</span></td></tr>`; }).join('')}</tbody></table></div>` : `<p class="note">${t('No report is due today.')}</p>`}
  <div class="grid g2" style="margin-top:22px">
    <div><h2>${t('Open alerts')}</h2>${open.length ? open.sort((a, b) => b.at.localeCompare(a.at)).slice(0, 8).map(a => `<div class="card" style="margin-bottom:8px"><span class="chip ${sevClass(a.severity)}">${esc(t(a.severity))}</span> <b>${esc(a.text)}</b><div class="note">${esc(a.processId)} · ${esc(a.location)} · ${esc(fmtDate(a.date))}</div></div>`).join('') : `<p class="note">${t('No open alert.')}</p>`}</div>
    <div><h2>${kpiP ? esc(kpiP.id) + ' ' + t('last week') + (lw ? ` <span class="note">${esc(weekCat(lw))} · ${t('Week')} ${lw.week}</span>` : '') : t('KPIs')}</h2>${lw ? kpiWeekTable(kpiP, lw) : `<p class="note">${t('No KPI week calculated yet.')}</p>`}</div>
  </div>`;
}
const sevClass = s => s === 'High' ? 'c-r' : s === 'Medium' ? 'c-a' : 'c-g';
function fmtDate(d) { if (!d) return ''; const [y, m, dd] = d.split('-'); return `${dd}/${m}/${y}`; }

/* ---------- VALUE CHAIN ---------- */
function viewChain(id) {
  const ps = procs();
  if (!ps.length) return `<h1>${t('Value chain')}</h1><div class="empty">${t('No chain imported yet. Go to Settings and import a chain file.')}</div>`;
  const p = S.data.processes[id] || null;
  const bySec = {}; ps.forEach(x => { ((bySec[x.sector || x.chain] = bySec[x.sector || x.chain] || {})[x.valueChain || '·'] = (bySec[x.sector || x.chain][x.valueChain || '·'] || [])).push(x); });
  const tree = Object.entries(bySec).map(([sec, vcs]) => `<div class="sec">${esc(sec)}</div>${Object.entries(vcs).map(([vc, list]) => `<div class="vc">${esc(vc)}</div>${list.map(x => `<a href="#p-${x.id}" class="${p && p.id === x.id ? 'on' : ''} ${['inactive', 'retired'].includes(pmode(x)) ? 'off' : ''}"><code>${x.id}</code><span>${esc(x.name)}</span>${pmode(x) === 'test' ? `<span class="chip c-a" style="margin-left:auto">${t('Test')}</span>` : ''}</a>`).join('')}`).join('')}`).join('');
  const wide = p && ['flow', 'tpl', 'rules'].includes(S.tab[p.id] || 'ov');
  return `<div class="split ${wide ? 'wide' : ''}">${wide ? '' : `<aside class="tree">${tree}</aside>`}<section>${p ? `<div class="card">${wide ? `<a href="#" class="note" data-act="tab" data-id="${p.id}" data-tab="ov">‹ ${t('Back to the process list')}</a>` : ''}${viewProcess(p)}</div>` : `<div class="pagehead"><div><h1>${t('Value chain')}</h1><p>${t('Choose a process on the left.')}</p></div></div>${chainSummary(ps)}`}</section></div>`;
}
function chainSummary(ps) {
  const by = {}; ps.forEach(p => { const k = p.sector || p.chain; by[k] = by[k] || { n: 0, active: 0, steps: 0, kpis: 0, checks: 0 }; by[k].n++; if (p.active !== false && p.status !== 'Retired') by[k].active++; by[k].steps += p.subs.length; by[k].kpis += p.kpis.length; by[k].checks += p.checks.length; });
  return `<div class="scroll tbl"><table><thead><tr><th>${t('Sector')}</th><th class="n">${t('Processes')}</th><th class="n">${t('Active')}</th><th class="n">${t('Steps')}</th><th class="n">${t('KPIs')}</th><th class="n">${t('Audit checks')}</th></tr></thead><tbody>${Object.entries(by).map(([k, v]) => `<tr><td><b>${esc(k)}</b></td><td class="n">${v.n}</td><td class="n">${v.active}</td><td class="n">${v.steps}</td><td class="n">${v.kpis}</td><td class="n">${v.checks}</td></tr>`).join('')}</tbody></table></div>`;
}
const TABS = [['ov', 'Overview'], ['flow', 'Flowchart'], ['steps', 'Steps'], ['raci', 'RACI'], ['rep', 'Reports'], ['tpl', 'Templates'], ['rules', 'Rules'], ['kpi', 'KPIs'], ['al', 'Alerts'], ['chk', 'Audit checks'], ['docs', 'Documents'], ['log', 'Change log']];
function viewProcess(p) {
  const tab = S.tab[p.id] || 'ov';
  return `<div class="phead"><div><div class="note">${esc(p.sector)} › ${esc(p.valueChain)}</div><h1 style="margin:4px 0 0"><span class="pid">${esc(p.id)}</span>${esc(p.name)}</h1>
    <div class="pmeta"><span>${t('Owner')} <b>${esc(p.owner)}</b></span><span>${t('Frequency')} <b>${esc(t(p.frequency))}</b></span><span><b>${p.subs.length}</b> ${t('steps')}</span><span><b>${p.reports.length}</b> ${t('reports')}</span><span><b>${p.kpis.length}</b> KPIs</span><span><b>${p.checks.length}</b> ${t('audit checks')}</span></div></div>
    <div>${S.admin && pmode(p) !== 'retired' ? modeSelect(p) : modeChip(p)}</div></div>
    <div class="tabs">${TABS.map(([k, l]) => `<button data-act="tab" data-id="${p.id}" data-tab="${k}" class="${tab === k ? 'on' : ''}">${esc(t(l))}</button>`).join('')}</div>
    <div id="tabbody">${tabBody(p, tab)}</div>`;
}
function tabBody(p, tab) {
  const R = [''].concat(roleNames());
  if (tab === 'ov') {
    const F = [['valueChain', 'Value chain'], ['customer', 'Customer / Stakeholder'], ['value', 'Value delivered'], ['owner', 'Owner (role)', 'role'], ['frequency', 'Frequency', 'freq'], ['start', 'Process start'], ['end', 'Process end'], ['control', 'Start control / alert'], ['escalation', 'Escalation rule'], ['evidence', 'Report / evidence'], ['kpiRefs', 'KPI'], ['handoffFrom', 'Handoff from'], ['handoffTo', 'Handoff to'], ['notes', 'Notes']];
    const key = 'ov:' + p.id; ET[key] = { get: () => [p], cols: F.map(f => ({ k: f[0], l: f[1] })) };
    if (S.edit[key]) return `<div class="grid">${F.map(f => `<label class="f">${esc(t(f[1]))}${f[2] === 'role' ? `<select data-t="${key}" data-i="0" data-k="${f[0]}">${R.map(r => `<option ${r === p[f[0]] ? 'selected' : ''}>${esc(r)}</option>`).join('')}</select>` : f[2] === 'freq' ? `<select data-t="${key}" data-i="0" data-k="${f[0]}">${['Daily', 'Weekly', 'Monthly', 'Quarterly', 'Yearly', 'On request', 'Per event'].map(r => `<option value="${r}" ${r === p[f[0]] ? 'selected' : ''}>${esc(t(r))}</option>`).join('')}</select>` : `<textarea data-t="${key}" data-i="0" data-k="${f[0]}">${esc(p[f[0]] || '')}</textarea>`}</label>`).join('')}
      <div class="row"><button class="btn blue" data-act="etSave" data-key="${key}">${t('Save changes')}</button><button class="btn alt" data-act="etCancel" data-key="${key}">${t('Cancel')}</button></div></div>`;
    return `<div class="kv">${F.map(f => `<div>${esc(t(f[1]))}</div><div>${esc(f[2] === 'freq' ? t(p[f[0]]) : p[f[0]] || '·').replace(/\n/g, '<br>').replace(/;\s*/g, ';<br>')}</div>`).join('')}</div>
      ${S.admin ? `<div class="row" style="margin-top:12px"><button class="btn alt sm" data-act="etEdit" data-key="${key}">${t('Edit')}</button></div>` : ''}`;
  }
  if (tab === 'flow') return flowSVG(p);
  if (tab === 'tpl') return tplTab(p);
  if (tab === 'rules') return rulesTab(p);
  if (tab === 'steps') {
    const key = 'steps:' + p.id; const cols = [{ k: 'id', l: 'Step ID', w: 90 }, { k: 'step', l: 'No', type: 'num', w: 60 }, { k: 'name', l: 'Step', type: 'long' }, { k: 'role', l: 'Role', type: 'select', opts: roleNames }, { k: 'system', l: 'System', type: 'select', opts: ['Vdolphin', 'FillDor', 'Excel', 'Manual', 'Other'] }, { k: 'output', l: 'Output', w: 160 }, { k: 'notes', l: 'Notes', type: 'long' }];
    ET[key] = { get: () => p.subs, cols, save: rows => { p.subs = rows.filter(r => r.name).sort((a, b) => (a.step || 0) - (b.step || 0)); }, what: 'Steps' };
    return etable(key, p.subs, cols) + docsBySub(p);
  }
  if (tab === 'raci') {
    const key = 'raci:' + p.id; const rows = roleNames().map(r => ({ role: r, v: p.raci[r] || '' }));
    const cols = [{ k: 'role', l: 'Role', ro: true, fmt: v => `<span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:${roleColor(v)};margin-right:6px"></span>${esc(v)}` }, { k: 'v', l: 'R A C I', type: 'select', opts: ['R', 'A', 'C', 'I'], fmt: v => v ? `<b>${esc(v)}</b> <span class="note">${t({ R: 'Responsible', A: 'Accountable', C: 'Consulted', I: 'Informed' }[v])}</span>` : '' }];
    ET[key] = { get: () => rows, cols, save: rs => { const a = rs.filter(r => r.v === 'A').length; if (a !== 1) throw new Error(t('RACI needs exactly one A.')); p.raci = {}; rs.forEach(r => { if (r.v) p.raci[r.role] = r.v; }); }, what: 'RACI' };
    return etable(key, S.edit[key] ? rows : rows.filter(r => r.v), cols, { add: false });
  }
  if (tab === 'rep') {
    const key = 'rep:' + p.id; const cols = [{ k: 'id', l: 'Report ID', w: 100 }, { k: 'name', l: 'Report', w: 180 }, { k: 'preparedBy', l: 'Prepared by', type: 'select', opts: roleNames }, { k: 'reviewedBy', l: 'Reviewed by', type: 'select', opts: roleNames }, { k: 'schedule', l: 'Schedule', type: 'select', opts: [['workdays', 'Every working day'], ['weekly', 'Weekly'], ['monthly', 'Monthly'], ['event', 'Per event']] , fmt: v => esc(t({ workdays: 'Every working day', weekly: 'Weekly', monthly: 'Monthly', event: 'Per event' }[v] || v)) }, { k: 'dayOfWeek', l: 'Day of week', type: 'select', opts: [[1, 'Monday'], [2, 'Tuesday'], [3, 'Wednesday'], [4, 'Thursday'], [5, 'Friday'], [6, 'Saturday']], fmt: v => v ? esc(t(['', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][v])) : '' }, { k: 'dayOfMonth', l: 'Day of month', type: 'num', w: 70 }, { k: 'remindTime', l: 'Reminder', type: 'time' }, { k: 'dueTime', l: 'Due time', type: 'time' }, { k: 'escalateTo', l: 'Late alert to', type: 'select', opts: roleNames }, { k: 'perLocation', l: 'One per store', type: 'bool' }, { k: 'perCategory', l: 'One per category', type: 'bool' }, { k: 'kind', l: 'Type of check', type: 'select', opts: [['generic', 'Upload only'], ['template', 'Template and rules'], ['kpi_stock', 'Weekly stock for KPIs'], ['decision', 'Decision per line'], ['match', 'Match with another report']], fmt: v => esc(t({ generic: 'Upload only', template: 'Template and rules', kpi_stock: 'Weekly stock for KPIs', decision: 'Decision per line', match: 'Match with another report' }[v] || v)) }, { k: 'matchWith', l: 'Match with', w: 100 }];
    ET[key] = { get: () => p.reports, cols, save: rows => { rows.forEach(r => { if (r.dayOfWeek) r.dayOfWeek = +r.dayOfWeek; if (r.kind === 'decision' && !r.decisions) r.decisions = L.DECISIONS.slice(); }); p.reports = rows.filter(r => r.id); }, what: 'Reports, reminders and due times' };
    return `<p class="note">${t('Reminders and late alerts are sent by email at these times on working days. Times are Cameroon time.')}</p>` + etable(key, p.reports, cols) + (p.reports.some(r => r.kind === 'decision') ? `<p class="note">${t('Decisions accepted in the file')}: ${p.reports.filter(r => r.kind === 'decision').map(r => esc((r.decisions || []).map(t).join(', '))).join(' · ')}</p>` : '');
  }
  if (tab === 'kpi') {
    const key = 'kpi:' + p.id; const cols = [{ k: 'id', l: 'KPI ID', w: 100 }, { k: 'name', l: 'KPI', w: 180 }, { k: 'formula', l: 'Formula', type: 'long' }, { k: 'unit', l: 'Unit', w: 50 }, { k: 'direction', l: 'Direction', type: 'select', opts: ['Higher is better', 'Lower is better'] }, { k: 'target', l: 'Target', type: 'num', w: 70, fmt: v => kfmt(v) }, { k: 'green', l: 'Green', type: 'num', w: 70, fmt: v => kfmt(v) }, { k: 'red', l: 'Red below / above', type: 'num', w: 70, fmt: v => kfmt(v) }, { k: 'frequency', l: 'Review', type: 'select', opts: ['Daily', 'Weekly', 'Monthly', 'Quarterly', 'Yearly'] }, { k: 'owner', l: 'Owner', type: 'select', opts: roleNames }];
    ET[key] = { get: () => p.kpis, cols, save: rows => { p.kpis = rows.filter(r => r.id); }, what: 'KPIs' };
    const kc = p.kpiCalc; const ck = 'kc:' + p.id;
    if (kc) ET[ck] = { get: () => [kc], cols: [{ k: 'low', l: 'Low limit', type: 'num' }, { k: 'high', l: 'High limit', type: 'num' }, { k: 'feedTime', l: 'Stock due time', type: 'time' }, { k: 'feedRemind', l: 'Stock reminder', type: 'time' }, { k: 'feedRole', l: 'Uploads the stock', type: 'select', opts: roleNames }], save: rows => { Object.assign(kc, rows[0]); }, what: 'KPI calculation settings' };
    const ckey = 'kcalc:' + p.id; ET[ckey] = { get: () => p.kpis.map(k => ({ id: k.id, name: k.name, ctype: (k.calc || {}).type || '', creport: (k.calc || {}).report || '', cwhen: (k.calc || {}).when || '', cof: (k.calc || {}).of || '', ccol: (k.calc || {}).col || '', cby: (k.calc || {}).by || '' })), cols: [{ k: 'id', l: 'KPI ID', ro: true }, { k: 'name', l: 'KPI', ro: true }, { k: 'ctype', l: 'Type', type: 'select', opts: KPI_TYPES, fmt: v => esc(t((KPI_TYPES.find(x => x[0] === v) || ['', v || '·'])[1])) }, { k: 'creport', l: 'Report', type: 'select', opts: () => [['', '']].concat(p.reports.map(r => [r.id, r.id])) }, { k: 'cwhen', l: 'Counted when', w: 200 }, { k: 'cof', l: 'Out of (base)', w: 160 }, { k: 'ccol', l: 'Column', w: 80 }, { k: 'cby', l: 'Breakdown', w: 120 }] };
    return etable(key, p.kpis, cols) + `<p class="note">${t('Green when the value reaches the green limit, amber between the two limits, red past the red limit.')}</p>` + `<h3 style="margin-top:18px">${t('How each KPI is calculated')}</h3><p class="note">${t('Share of rows: lines matching Counted when, out of lines matching Out of. Tasks on time and Right first time read the saved tasks of the report. Count, Sum and Average gap read the kept lines. Breakdown: store, category, person. K1 to K4 of PRC001 use the weekly calculation below.')}</p>${etable(ckey, ET[ckey].get(), ET[ckey].cols, { add: false })}` + (kc ? `<h3 style="margin-top:18px">${t('Weekly calculation')}</h3><p class="note">${t('An item is in range when stock on hand is between the low and high limit of its Optimal stock. Lines marked')} “${esc(t(kc.excludeDecision))}” ${t('in the AOR of the same week are excluded.')}</p>` + etable(ck, [kc], ET[ck].cols, { add: false }) + `<p><a href="#kpi" class="btn alt sm">${t('Open the KPI tracker')}</a></p>` : '');
  }
  if (tab === 'al') {
    const key = 'al:' + p.id; const cols = [{ k: 'id', l: 'Alert ID', w: 100 }, { k: 'trigger', l: 'Trigger', type: 'long' }, { k: 'threshold', l: 'Threshold', type: 'long' }, { k: 'kind', l: 'Raised by', type: 'select', opts: [['report_late', 'Report late (email job)'], ['decision', 'Decision in an upload'], ['kpi_red', 'KPI red'], ['manual', 'Raised by staff']], fmt: v => esc(t({ report_late: 'Report late (email job)', decision: 'Decision in an upload', kpi_red: 'KPI red', manual: 'Raised by staff' }[v] || v)) }, { k: 'reportId', l: 'Report', w: 100 }, { k: 'decision', l: 'Decision', type: 'select', opts: L.DECISIONS }, { k: 'classFilter', l: 'Class only', w: 50 }, { k: 'notify', l: 'Notify', type: 'select', opts: roleNames }, { k: 'escalateTo', l: 'Escalate to', type: 'select', opts: roleNames }, { k: 'escalateMinutes', l: 'Escalate after (min)', type: 'num', w: 80 }, { k: 'weeksInRow', l: 'Weeks in a row', type: 'num', w: 60 }, { k: 'severity', l: 'Severity', type: 'select', opts: ['Low', 'Medium', 'High'] }, { k: 'enabled', l: 'On', type: 'bool' }];
    ET[key] = { get: () => p.alerts, cols, save: rows => { p.alerts = rows.filter(r => r.id); }, what: 'Alerts' };
    return etable(key, p.alerts, cols);
  }
  if (tab === 'chk') {
    const key = 'chk:' + p.id; const cols = checkCols();
    ET[key] = { get: () => p.checks, cols, save: rows => { p.checks = rows.filter(r => r.id); }, what: 'Audit checks' };
    return `<p class="note">${t('The auditor bot of this department runs these checks. Change the method, the frequency or who is told here.')}</p>` + etable(key, p.checks, cols);
  }
  if (tab === 'docs') return docsTab(p);
  if (tab === 'log') return logTab(p);
  return '';
}
const modeSelect = p => `<select class="pmode" data-id="${esc(p.id)}">${MODES.map(([k, l]) => `<option value="${k}" ${pmode(p) === k ? 'selected' : ''}>${esc(t(l))}</option>`).join('')}</select>`;
const kfmt = v => v == null ? '' : (Math.abs(v) <= 1.5 ? pct(v) : esc(v));
function checkCols() {
  return [{ k: 'id', l: 'Check ID', w: 100 }, { k: 'what', l: 'What is checked', type: 'long' }, { k: 'method', l: 'Method', type: 'select', opts: [['upload_on_time', 'Uploads on time'], ['all_lines_decided', 'Every line has a decision'], ['order_match', 'Order decided is purchased'], ['manual', 'Manual check']], fmt: v => esc(t({ upload_on_time: 'Uploads on time', all_lines_decided: 'Every line has a decision', order_match: 'Order decided is purchased', manual: 'Manual check' }[v] || v)) },
    { k: 'reportId', l: 'Report', w: 100 }, { k: 'passRule', l: 'Pass rule', type: 'long' }, { k: 'frequency', l: 'Frequency', type: 'select', opts: ['Daily', 'Weekly', 'Monthly'] }, { k: 'tolerance', l: 'Tolerance', type: 'num', w: 70, fmt: v => v ? pct(v) : '' }, { k: 'severity', l: 'Severity', type: 'select', opts: ['Low', 'Medium', 'High'] }, { k: 'notify', l: 'Notify', type: 'select', opts: roleNames }, { k: 'enabled', l: 'On', type: 'bool' }];
}

/* flowchart drawn from the steps, one lane per role */
function wrap(s, n) { const w = String(s).split(/\s+/); const lines = []; let cur = ''; w.forEach(x => { if ((cur + ' ' + x).trim().length > n) { if (cur) lines.push(cur); cur = x; } else cur = (cur + ' ' + x).trim(); }); if (cur) lines.push(cur); return lines.length > 4 ? lines.slice(0, 4).concat([]).map((l, i) => i === 3 ? l + '…' : l) : lines; }
function flowSVG(p) {
  const steps = p.subs; if (!steps.length) return `<div class="empty">${t('No steps yet.')}</div>`;
  const lanes = []; steps.forEach(s => { const r = s.role || '·'; if (!lanes.includes(r)) lanes.push(r); });
  const LW = 168, CW = 176, BW = 150, BH = 76, LH = 112, TOP = 34; const W = LW + 24 + steps.length * CW + 20, H = TOP + lanes.length * LH + 16;
  const pos = steps.map((s, i) => ({ x: LW + 24 + i * CW, y: TOP + lanes.indexOf(s.role || '·') * LH + (LH - BH) / 2, s }));
  const docs = p.docs || [];
  let svg = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="color:var(--ink);font-family:Figtree,sans-serif" role="img" aria-label="${esc(t('Flowchart'))} ${esc(p.id)}">`;
  lanes.forEach((r, i) => { const y = TOP + i * LH; const c = roleColor(r);
    svg += `<rect x="0" y="${y}" width="${W}" height="${LH}" style="fill:${i % 2 ? 'var(--bg)' : 'var(--panel)'}"/><line x1="${LW}" y1="${y + LH / 2}" x2="${W - 10}" y2="${y + LH / 2}" stroke="${c}" stroke-width="6" stroke-opacity=".28" stroke-linecap="round"/><rect x="8" y="${y + 12}" width="6" height="${LH - 24}" rx="3" fill="${c}"/>`;
    wrap(r, 20).forEach((ln, k) => svg += `<text x="22" y="${y + LH / 2 - 8 + k * 16}" font-size="13" font-weight="700" fill="currentColor">${esc(ln)}</text>`); });
  steps.forEach((s, i) => svg += `<text x="${pos[i].x + BW / 2}" y="22" text-anchor="middle" font-size="12" fill="currentColor" opacity=".6">${esc(s.step)}</text>`);
  for (let i = 0; i < pos.length - 1; i++) {
    const a = pos[i], b = pos[i + 1]; const x1 = a.x + BW, y1 = a.y + BH / 2, x2 = b.x - 4, y2 = b.y + BH / 2, mx = x1 + (CW - BW) / 2;
    svg += `<path d="M${x1} ${y1} H${mx} V${y2} H${x2}" fill="none" stroke="currentColor" stroke-width="2" opacity=".7"/><path d="M${x2} ${y2} l-7 -5 v10 z" fill="currentColor" opacity=".7"/>`;
  }
  pos.forEach(({ x, y, s }) => { const c = roleColor(s.role || '·'); const lines = wrap(s.name, 22);
    svg += `<g><title>${esc(s.id + ' ' + s.name)}</title><rect x="${x}" y="${y}" width="${BW}" height="${BH}" rx="10" style="fill:var(--bg)" stroke="${c}" stroke-width="3"/>`;
    svg += `<text x="${x + 9}" y="${y + 15}" font-size="10" font-weight="700" fill="${c}">${esc(s.id)}</text>${s.system ? `<text x="${x + BW - 8}" y="${y + 15}" font-size="10" text-anchor="end" fill="currentColor" opacity=".6">${esc(s.system)}</text>` : ''}`;
    lines.forEach((ln, k) => svg += `<text x="${x + 9}" y="${y + 31 + k * 13}" font-size="11.5" fill="currentColor">${esc(ln)}</text>`);
    svg += '</g>';
    const tags = []; if (/handoff/i.test(s.notes || '')) tags.push(s.notes.match(/handoff[^.]*/i)[0]); docs.filter(d => d.subId === s.id).forEach(d => tags.push('Doc: ' + d.name));
    tags.slice(0, 2).forEach((tg, k) => svg += `<text x="${x + 4}" y="${y + BH + 12 + k * 12}" font-size="10" fill="currentColor" opacity=".7">${esc(tg.length > 30 ? tg.slice(0, 29) + '…' : tg)}</text>`);
  });
  svg += '</svg>';
  return `<div class="flow">${svg}</div><div class="legend">${lanes.map(r => `<span><i style="background:${roleColor(r)}"></i>${esc(r)}</span>`).join('')}</div><p class="note">${t('Drawn automatically from the Steps tab. Change a step or its role there and the flowchart follows.')}</p>`;
}
function docsBySub(p) { const d = p.docs || []; return d.length ? `<h3 style="margin-top:16px">${t('Documents')}</h3>${d.map(x => `<div><a href="/_blob/${esc(x.id)}" target="_blank" rel="noopener">${esc(x.name)}</a> <span class="note">${esc(x.subId || p.id)}</span></div>`).join('')}` : ''; }
function docsTab(p) {
  const d = p.docs || [];
  return `<p class="note">${t('Support documents attached to the process or to one step. PDF, images and text files are accepted: save Word and Excel files as PDF first.')}</p>
  ${d.length ? `<table class="stack"><thead><tr><th>${t('Document')}</th><th>${t('Step')}</th><th>${t('Added')}</th><th></th></tr></thead><tbody>${d.map((x, i) => `<tr><td><a href="/_blob/${esc(x.id)}" target="_blank" rel="noopener">${esc(x.name)}</a></td><td>${esc(x.subId || '·')} ${esc((p.subs.find(s => s.id === x.subId) || {}).name || '')}</td><td>${esc(fmtDate((x.at || '').slice(0, 10)))}</td><td>${S.admin ? `<button class="btn sm alt" data-act="docDel" data-id="${p.id}" data-i="${i}">${t('Remove')}</button>` : ''}</td></tr>`).join('')}</tbody></table>` : `<div class="empty">${t('No document yet.')}</div>`}
  ${S.admin ? (S.assets ? `<div class="card" style="margin-top:14px"><div class="row"><label class="f">${t('Step')}<select id="docSub"><option value="">${t('Whole process')}</option>${p.subs.map(s => `<option value="${esc(s.id)}">${esc(s.id + ' ' + s.name)}</option>`).join('')}</select></label><label class="f">${t('File')}<input type="file" id="docFile" accept=".pdf,image/*,.txt,.csv,.md"></label><button class="btn blue" data-act="docAdd" data-id="${p.id}">${t('Attach')}</button></div></div>` : `<p class="note">${t('Document upload is not available in this view.')}</p>`) : ''}`;
}
function logTab(p) {
  const c = S.logCache[p.id];
  if (!c) { loadLog(p.id); return `<p class="note">${t('Loading the change log.')}</p>`; }
  return c.length ? `<table class="stack"><thead><tr><th>${t('Date')}</th><th>${t('Who')}</th><th>${t('What changed')}</th><th>${t('Why')}</th></tr></thead><tbody>${c.map(x => `<tr><td>${esc(fmtDate(x.at.slice(0, 10)))} ${esc(x.at.slice(11, 16))}</td><td data-uid="${esc(x.by)}">${esc(x.byStaff || '')}</td><td>${esc(x.what)}</td><td>${esc(x.why)}</td></tr>`).join('')}</tbody></table>` : `<div class="empty">${t('No change recorded yet.')}</div>`;
}
async function loadLog(id) {
  try { const s = await S.db.collection('changelog').where('processId', '==', id).get(); S.logCache[id] = s.docs.map(d => d.data()).sort((a, b) => b.at.localeCompare(a.at)); render(); } catch (e) { S.logCache[id] = []; fail(e); }
}

/* ---------- ORGANIGRAM ---------- */
const catKey = c => String(c || 'D').trim().charAt(0).toUpperCase();
function viewOrg() {
  const mode = S.orgMode;
  const head = `<div class="pagehead"><div><h1>${t('Organigram')}</h1><p>${mode === 'people' ? t('Built from the users and who they report to. Click a name to see the tasks, reports and performance of that person.') : t('Built from the Roles sheet of each chain file. Click a position to see its responsibilities.')}</p></div>
    <div class="seg"><button data-act="orgMode" data-m="people" class="${mode === 'people' ? 'on' : ''}">${t('By name')}</button><button data-act="orgMode" data-m="pos" class="${mode === 'pos' ? 'on' : ''}">${t('By position')}</button></div></div>
    <div class="legend"><span><i style="background:var(--red)"></i>${t('A Director')}</span><span><i style="background:var(--brand)"></i>${t('B Manager')}</span><span><i style="background:var(--amber)"></i>${t('C Supervisor')}</span><span><i style="background:var(--green)"></i>${t('D Officer')}</span></div>`;
  if (mode === 'people') {
    const us = usersArr().filter(u => u.active !== false);
    if (!us.length) return head + `<div class="empty">${t('No user yet.')} <a href="#users">${t('Create the users')}</a></div>`;
    const ids = new Set(us.map(u => u.id)); const kids = id => us.filter(u => u.reportsTo === id);
    const roots = us.filter(u => !u.reportsTo || !ids.has(u.reportsTo));
    const node = (u, depth) => { const k = depth < 12 ? kids(u.id) : [];
      return `<li><a class="node ${catKey(roleCat(u.role))}" href="#u-${esc(u.id)}"><span class="av">${esc(initials(u.name))}</span><b>${esc(u.name)}</b><span class="pos">${esc(u.role || '')}</span></a>${k.length ? `<ul>${k.map(x => node(x, depth + 1)).join('')}</ul>` : ''}</li>`; };
    return head + `<div class="card org"><ul>${roots.map(u => node(u, 0)).join('')}</ul></div>`;
  }
  const roles = allRoles(); if (!roles.length) return head + `<div class="empty">${t('No roles yet. Import a chain file with a Roles sheet.')}</div>`;
  const codes = new Set(roles.map(r => r.code)); const kids = c => roles.filter(r => r.reportsTo === c);
  const roots = roles.filter(r => !r.reportsTo || !codes.has(r.reportsTo));
  const node = r => { const st = staffFor(r.name); const k = kids(r.code);
    return `<li><div class="node ${catKey(r.category)} ${st.length ? '' : 'vac'}" data-act="roleInfo" data-role="${esc(r.name)}"><b>${esc(r.name)}</b><span class="cat">${esc(r.code)} · ${esc(t(r.category || ''))}${r.headcount != null ? ' · ' + r.headcount + ' ' + t('posts') : ''}</span>${st.length ? `<span class="mini">${st.map(s => esc(s.name)).join(', ')}</span>` : `<span class="mini note">${t('Vacant')}</span>`}</div>${k.length ? `<ul>${k.map(node).join('')}</ul>` : ''}</li>`; };
  return head + `<div class="card org"><ul>${roots.map(node).join('')}</ul></div>`;
}
const agText = u => (u.locations && u.locations.length) ? u.locations.join(', ') : t('All agencies');
function roleInfo(name) {
  const r = allRoles().find(x => x.name === name) || { name }; const people = staffFor(name);
  const acc = procs().filter(p => p.raci[name] === 'A'), resp = procs().filter(p => p.raci[name] === 'R');
  const steps = []; procs().forEach(p => p.subs.forEach(s => { if (s.role === name) steps.push({ p, s }); }));
  const reps = []; procs().forEach(p => p.reports.forEach(x => { if (x.preparedBy === name) reps.push(x); }));
  openDlg(`<h3>${esc(name)}</h3><p class="note">${esc(r.code || '')} · ${esc(t(r.category || ''))} · ${t('Sites')}: ${esc(r.sites || '')} · ${t('Job description')}: ${esc(t(r.jd || 'Not started'))}</p>
    <b>${t('People in this position')}</b><p>${people.map(u => `<a href="#u-${esc(u.id)}" data-act="closeDlg">${esc(u.name)}</a>`).join(', ') || t('Vacant')}</p>
    <b>${t('Accountable for')}</b><p>${acc.map(p => esc(p.id + ' ' + p.name)).join('<br>') || '·'}</p>
    <b>${t('Responsible for')}</b><p>${resp.map(p => esc(p.id + ' ' + p.name)).join('<br>') || '·'}</p>
    <b>${t('Steps done by this role')}</b><p>${steps.map(x => esc(x.s.id + ' ' + x.s.name)).join('<br>') || '·'}</p>
    <b>${t('Reports to upload')}</b><p>${reps.map(x => esc(`${x.id} ${x.name} · ${x.dueTime || ''}`)).join('<br>') || '·'}</p>
    <button class="btn alt" data-act="closeDlg">${t('Close')}</button>`);
}

/* ---------- PERSON ---------- */
function personSlots(u, days) {
  const st = settings(); const np = nowParts(); const out = { expected: 0, onTime: 0, late: 0, missing: [] };
  const since = [(u.createdAt || '').slice(0, 10), (S.data.settings && S.data.settings.goLive) || ''].filter(Boolean).sort().pop() || '';
  const reps = []; activeProcs().forEach(p => p.reports.forEach(r => { if (roleMatch(u, r.preparedBy)) reps.push(r); }));
  for (let i = days - 1; i >= 0; i--) { const d = L.addDays(np.date, -i); if (st.holidays.includes(d) || (since && d < since)) continue;
    reps.forEach(r => { if (!L.isDue(r, d, st.workdays)) return; if (d === np.date && (!r.dueTime || np.time <= r.dueTime) && r.kind !== 'aor') return;
      slotsOf(r, u, d).forEach(sl => { out.expected++; const up = uploadFor(r, d, sl.loc, sl.cat); if (!up) out.missing.push(`${fmtDate(d)} ${r.id} ${slotText(sl.loc, sl.cat)}`.trim()); else if (up.onTime) out.onTime++; else out.late++; }); }); }
  return { ...out, reps };
}
function viewPerson(id) {
  const u0 = S.data.staff[id]; if (!u0) return `<div class="empty">${t('User not found.')} <a href="#users">${t('Users')}</a></div>`;
  const u = { id, ...u0 }; const pos = u.role || ''; const mgr = u.reportsTo && S.data.staff[u.reportsTo];
  const team = usersArr().filter(x => x.reportsTo === id);
  const perf = personSlots(u, 30); const rate = perf.expected ? perf.onTime / perf.expected : null;
  const steps = []; activeProcs().forEach(p => { const ss = p.subs.filter(s => s.role === pos); if (ss.length) steps.push({ p, ss }); });
  const raci = activeProcs().filter(p => p.raci[pos]);
  const kpis = []; activeProcs().forEach(p => p.kpis.forEach(k => { if (k.owner === pos) kpis.push({ p, k }); }));
  const checks = []; activeProcs().forEach(p => p.checks.forEach(c => { if (c.notify === pos) checks.push({ p, c }); }));
  const inAg = loc => !loc || !u.locations || !u.locations.length || u.locations.map(L.norm).includes(L.norm(loc));
  const al = Object.values(S.data.alerts).filter(a => a.status === 'open' && (a.notify === pos || a.escalateTo === pos) && inAg(a.location));
  const d = today(); const st = settings();
  const repToday = perf.reps.filter(r => L.isDue(r, d, st.workdays)).flatMap(r => slotsOf(r, u, d).map(sl => ({ r, l: sl.loc, c: sl.cat, due: sl.due })));
  return `<div class="card"><div class="profile"><span class="av lg">${esc(initials(u.name))}</span><div style="flex:1"><h1 style="margin:0">${esc(u.name)}</h1><div style="color:var(--brand);font-weight:600">${esc(pos)}</div>
    <div class="note">${esc(u.department || '')} · ${esc(userCats(u).join(', ') || t('All categories'))} · ${esc(agText(u))} · @${esc(u.username || '')} ${u.email ? '· ' + esc(u.email) : ''}</div>
    <div class="note">${t('Reports to')}: ${mgr ? `<a href="#u-${esc(u.reportsTo)}">${esc(mgr.name)}</a>` : '·'}${team.length ? ` · ${t('Team')}: ${team.map(x => `<a href="#u-${esc(x.id)}">${esc(x.name)}</a>`).join(', ')}` : ''}</div></div>
    <div class="row"><button class="btn alt" data-act="goKpiPer" data-id="${esc(id)}">${ico('kpi')}${t('KPI average')}</button>${S.admin ? `<button class="btn alt" data-act="userEdit" data-id="${esc(id)}">${ico('edit')}${t('Edit')}</button>` : ''}</div></div></div>
  <div class="grid g4" style="margin:16px 0">
    <div class="card stat"><div class="ic">${ico('check')}</div><div><b>${rate == null ? '·' : pct(rate)}</b><span>${t('Reports on time, last 30 days')}</span></div></div>
    <div class="card stat"><div class="ic">${ico('reports')}</div><div><b>${perf.late}</b><span>${t('Late uploads')}</span></div></div>
    <div class="card stat"><div class="ic">${ico('reports')}</div><div><b>${perf.missing.length}</b><span>${t('Missing uploads')}</span></div></div>
    <div class="card stat"><div class="ic">${ico('alerts')}</div><div><b>${al.length}</b><span>${t('Open alerts for this position')}</span></div></div>
  </div>
  <div class="grid g2">
    <div class="card"><div class="row" style="justify-content:space-between;align-items:center"><h2 style="margin:0">${t('Tasks today')}</h2><a href="#tasks" data-act="tkUser" data-id="${esc(id)}" class="note">${t('All tasks')}</a></div><div style="margin-top:10px">${taskList(tasksOf(u, d), false)}</div>
      ${perf.missing.length ? `<details style="margin-top:10px"><summary class="note">${t('Missing uploads')} (${perf.missing.length})</summary><div class="mini">${perf.missing.slice(0, 60).map(esc).join('<br>')}</div></details>` : ''}</div>
    <div class="card"><h2>${t('Open alerts')}</h2>${al.length ? al.map(a => `<div style="margin-bottom:8px"><span class="chip ${sevClass(a.severity)}">${esc(t(a.severity))}</span> <b>${esc(a.text)}</b><div class="note">${esc(a.processId)} · ${esc(a.location)} · ${esc(fmtDate(a.date))}</div></div>`).join('') : `<p class="note">${t('No open alert.')}</p>`}</div>
    <div class="card"><h2>${t('Role in the processes')}</h2>${raci.length ? `<table><tbody>${raci.map(p => `<tr><td><a href="#p-${p.id}">${esc(p.id)}</a> ${esc(p.name)}</td><td><span class="chip c-b">${p.raci[pos]}</span> <span class="note">${t({ R: 'Responsible', A: 'Accountable', C: 'Consulted', I: 'Informed' }[p.raci[pos]])}</span></td></tr>`).join('')}</tbody></table>` : `<p class="note">${t('Not in any RACI yet.')}</p>`}
      ${kpis.length ? `<h3 style="margin-top:14px">${t('KPIs owned')}</h3>${kpis.map(x => `<div>${esc(x.k.id)} ${esc(x.k.name)} <span class="note">${t('Target')} ${kfmt(x.k.target)}</span></div>`).join('')}` : ''}
      ${checks.length ? `<h3 style="margin-top:14px">${t('Audit checks reported to this position')}</h3>${checks.map(x => `<div>${esc(x.c.id)} ${esc(x.c.what)}</div>`).join('')}` : ''}</div>
    <div class="card"><h2>${t('Team')}</h2>${mgr ? `<p class="note">${t('Reports to')}</p><a class="row" style="align-items:center;text-decoration:none;color:var(--ink);margin-bottom:12px" href="#u-${esc(u.reportsTo)}"><span class="av">${esc(initials(mgr.name))}</span><span><b>${esc(mgr.name)}</b><br><span class="note">${esc(mgr.role || '')}</span></span></a>` : ''}
      ${team.length ? `<p class="note">${t('Direct reports')}</p>${team.map(x => `<a class="row" style="align-items:center;text-decoration:none;color:var(--ink);margin-bottom:8px" href="#u-${esc(x.id)}"><span class="av">${esc(initials(x.name))}</span><span><b>${esc(x.name)}</b><br><span class="note">${esc(x.role || '')}</span></span></a>`).join('')}` : `<p class="note">${t('No direct report.')}</p>`}</div>
  </div>
  <div class="card" style="margin-top:16px"><h2>${t('Tasks')} <span class="note">${steps.reduce((n, x) => n + x.ss.length, 0)} ${t('steps in')} ${steps.length} ${t('processes')}</span></h2>
    ${steps.length ? `<div class="scroll tbl"><table class="stack"><thead><tr><th>${t('Process')}</th><th>${t('Step')}</th><th>${t('System')}</th><th>${t('Output')}</th></tr></thead><tbody>${steps.map(x => x.ss.map((st2, i) => `<tr><td>${i === 0 ? `<a href="#p-${x.p.id}"><b>${esc(x.p.id)}</b></a> ${esc(x.p.name)}` : ''}</td><td><span class="note">${esc(st2.step)}.</span> ${esc(st2.name)}</td><td>${esc(st2.system || '')}</td><td>${esc(st2.output || '')}</td></tr>`).join('')).join('')}</tbody></table></div>` : `<p class="note">${t('No step assigned to this position yet.')}</p>`}</div>`;
}

/* ---------- RACI MATRIX ---------- */
function viewRaci() {
  const ps = activeProcs(); const ed = !!S.edit.raciAll; const roles = roleNames();
  if (!ps.length) return `<div class="pagehead"><div><h1>${t('RACI')}</h1></div></div><div class="empty">${t('No active process.')}</div>`;
  const used = roles.filter(r => ps.some(p => p.raci[r]));
  const cols = ed ? roles : used;
  const cellCls = { R: 'c-b', A: 'c-r', C: 'c-a', I: '' };
  let lastVc = '';
  const rows = ps.map(p => { const vc = (p.sector || '') + ' › ' + (p.valueChain || ''); const head = vc !== lastVc ? `<tr><td colspan="${cols.length + 2}" style="background:var(--soft);font-weight:700;color:var(--brand)">${esc(vc)}</td></tr>` : ''; lastVc = vc;
    const aN = Object.values(p.raci).filter(v => v === 'A').length;
    return head + `<tr><td style="min-width:240px"><a href="#p-${p.id}"><b>${esc(p.id)}</b></a> ${esc(p.name)} ${pmode(p) === 'test' ? `<span class="chip c-a">${t('Test')}</span>` : ''}</td>${cols.map(r => { const v = p.raci[r] || ''; return ed ? `<td class="n"><select data-raci="${esc(p.id)}" data-role="${esc(r)}" style="width:58px"><option></option>${['R', 'A', 'C', 'I'].map(x => `<option ${x === v ? 'selected' : ''}>${x}</option>`).join('')}</select></td>` : `<td class="n">${v ? `<span class="chip ${cellCls[v]}">${v}</span>` : ''}</td>`; }).join('')}<td class="n">${Object.keys(p.raci).length ? (aN === 1 ? `<span class="chip c-g">✓</span>` : `<span class="chip c-r">${aN} A</span>`) : `<span class="note">${t('Empty')}</span>`}</td></tr>`; }).join('');
  return `<div class="pagehead"><div><h1>${t('RACI')}</h1><p>${t('All processes in one table. R Responsible, A Accountable, C Consulted, I Informed. Each process needs exactly one A.')}</p></div>
    ${S.admin ? (ed ? `<div class="row"><button class="btn" data-act="raciSave">${t('Save changes')}</button><button class="btn alt" data-act="etCancel">${t('Cancel')}</button></div>` : `<button class="btn alt" data-act="raciEdit">${ico('edit')}${t('Edit')}</button>`) : ''}</div>
  <div class="legend"><span class="chip c-b">R</span>${t('Responsible')}<span class="chip c-r">A</span>${t('Accountable')}<span class="chip c-a">C</span>${t('Consulted')}<span class="chip">I</span>${t('Informed')}</div>
  <div class="scroll tbl"><table class="sticky-col"><thead><tr><th>${t('Process')}</th>${cols.map(r => `<th class="n" style="white-space:normal;min-width:86px;vertical-align:bottom">${esc(r)}</th>`).join('')}<th class="n">${t('Check')}</th></tr></thead><tbody>${rows}</tbody></table></div>
  ${!ed && used.length < roles.length ? `<p class="note">${t('Positions without any letter are hidden. Click Edit to see all positions.')}</p>` : ''}`;
}
async function saveRaci() {
  const by = {}; document.querySelectorAll('[data-raci]').forEach(sel => { (by[sel.dataset.raci] = by[sel.dataset.raci] || {})[sel.dataset.role] = sel.value; });
  const changed = []; for (const [pid, m] of Object.entries(by)) { const p = S.data.processes[pid]; const n = {}; Object.entries(m).forEach(([r, v]) => { if (v) n[r] = v; }); Object.entries(p.raci).forEach(([r, v]) => { if (!(r in m)) n[r] = v; }); if (JSON.stringify(n) !== JSON.stringify(p.raci)) changed.push([p, n]); }
  const bad = changed.filter(([, n]) => Object.keys(n).length && Object.values(n).filter(v => v === 'A').length !== 1);
  if (bad.length) { toast(t('Each process needs exactly one A:') + ' ' + bad.map(b => b[0].id).join(', '), 6000); return; }
  if (!changed.length) { S.edit = {}; render(); return; }
  const why = await askWhy(`RACI: ${changed.length} ${t('processes')}`); if (!why) return;
  S.edit = {}; for (const [p, n] of changed) { const q = clone(p); q.raci = n; await saveProcess(q, 'RACI', why.why); } render();
}

/* ---------- USERS ---------- */
function viewUsers() {
  const us = usersArr(); const deps = departmentList(), ags = agencyList();
  const missing = !ags.length || !categoryList().length || !deps.length;
  return `<div class="pagehead"><div><h1>${t('Users')}</h1><p>${us.length} ${t('users')} · ${us.filter(u => u.active !== false).length} ${t('active')}</p></div>${S.admin ? `<button class="btn" data-act="userAdd">${ico('plus')}${t('Create a user')}</button>` : ''}</div>
  ${missing && S.admin ? `<div class="card" style="margin-bottom:14px">${t('Create the agencies, categories and departments first in')} <a href="#master">${t('Master data')}</a>.</div>` : ''}
  <div class="filters"><input id="uq" placeholder="${esc(t('Search a name, username or email'))}" style="min-width:240px">
    <select id="udep"><option value="">${t('All departments')}</option>${deps.map(d => `<option>${esc(d)}</option>`).join('')}</select>
    <select id="uag"><option value="">${t('All agencies')}</option>${ags.map(d => `<option>${esc(d)}</option>`).join('')}</select></div>
  ${us.length ? `<div class="scroll tbl"><table class="stack" id="utable"><thead><tr><th>${t('User')}</th><th>${t('Position')}</th><th>${t('Department')}</th><th>${t('Category')}</th><th>${t('Agencies')}</th><th>${t('Reports to')}</th><th>${t('Sign in')}</th><th>${t('Status')}</th><th></th></tr></thead><tbody>
  ${us.map(u => `<tr data-s="${esc(L.norm(u.name + ' ' + u.username + ' ' + u.email))}" data-dep="${esc(u.department || '')}" data-ag="${esc((u.locations || []).join('|'))}"><td><div style="display:flex;gap:10px;align-items:center"><span class="av">${esc(initials(u.name))}</span><div><a href="#u-${esc(u.id)}"><b>${esc(u.name)}</b></a><div class="note">@${esc(u.username || '')} ${u.email ? '· ' + esc(u.email) : ''}</div></div></div></td><td>${esc(u.role || '')}</td><td>${esc(u.department || '')}</td><td class="mini">${esc(userCats(u).join(', ') || t('All categories'))}</td><td class="mini">${esc(agText(u))}</td><td>${u.reportsTo && S.data.staff[u.reportsTo] ? esc(S.data.staff[u.reportsTo].name) : ''}</td><td class="mini">${signInCell(u)}</td><td><span class="chip ${u.active === false ? '' : 'c-g'}">${u.active === false ? t('Inactive') : t('Active')}</span></td><td>${S.admin ? `<button class="btn sm alt" data-act="userEdit" data-id="${esc(u.id)}">${t('Edit')}</button>` : ''}</td></tr>`).join('')}</tbody></table></div>` : `<div class="empty">${t('No user yet.')}</div>`}
  <p class="note" style="margin-top:12px">${t('A user is recognised automatically when they open the app with the same email as their Claude account.')}</p>`;
}
function userForm(id) {
  const u = id ? { id, ...S.data.staff[id] } : { active: true, locations: [] };
  const sel = (name, opts, v, blank) => `<select name="${name}">${blank !== false ? '<option value=""></option>' : ''}${opts.map(o => { const [val, lab] = Array.isArray(o) ? o : [o, o]; return `<option value="${esc(val)}" ${String(val) === String(v || '') ? 'selected' : ''}>${esc(lab)}</option>`; }).join('')}</select>`;
  const others = usersArr().filter(x => x.id !== id).map(x => [x.id, `${x.name} · ${x.role || ''}`]);
  openDlg(`<h2>${id ? t('Edit the user') : t('Create a user')}</h2><form id="uf" class="form">
    <label class="f">${t('Username')} *<input name="username" required value="${esc(u.username || '')}" autocomplete="off"></label>
    <label class="f">${t('Name')} *<input name="name" required value="${esc(u.name || '')}"></label>
    <label class="f full">${t('Email')}<input name="email" type="email" value="${esc(u.email || '')}"></label>
    <label class="f">${t('Department')}${sel('department', departmentList(), u.department)}</label>
    <label class="f">${t('Position')}${sel('role', roleNames(), u.role)}</label>
    <label class="f">${t('Reports to')}${sel('reportsTo', others, u.reportsTo)}</label>
    <div class="f full"><span class="note" style="font-weight:600">${t('Categories (none ticked means all categories)')}</span><div class="checks">${categoryList().map(c => `<label><input type="checkbox" name="cat" value="${esc(c)}" ${userCats(u).includes(c) ? 'checked' : ''}>${esc(c)}</label>`).join('') || `<span class="note">${t('No category yet.')}</span>`}</div></div>
    <div class="f full"><span class="note" style="font-weight:600">${t('Agencies (none ticked means all agencies)')}</span><div class="checks">${agencyList().map(a => `<label><input type="checkbox" name="ag" value="${esc(a)}" ${(u.locations || []).includes(a) ? 'checked' : ''}>${esc(a)}</label>`).join('') || `<span class="note">${t('No agency yet.')}</span>`}</div></div>
    <div class="f full"><span class="note" style="font-weight:600">${t('Password')} ${u.pw ? `<span class="chip c-g">${t('set')}</span>` : `<span class="chip c-a">${t('not set')}</span>`}</span><div class="row" style="align-items:center"><input name="pw" id="ufPw" autocomplete="new-password" placeholder="${esc(u.pw ? t('Leave empty to keep the current password') : t('At least 6 characters'))}" style="flex:1;min-width:220px"><button type="button" class="btn alt sm" data-act="pwGen">${t('Generate')}</button></div><span class="note">${t('Give the username and this password to the person. He types them once on his Claude account, and he can change it later. A new password typed here replaces his own.')}</span></div>
    <label class="sw full"><input type="checkbox" name="active" ${u.active === false ? '' : 'checked'}>${t('Active')}</label>
    <p class="note full" id="ufErr" style="color:var(--red)"></p>
    <div class="row full"><button class="btn" type="submit">${t('Save')}</button><button class="btn alt" type="button" data-act="closeDlg">${t('Cancel')}</button>${id ? `<button class="btn red" type="button" data-act="userDel" data-id="${esc(id)}" style="margin-left:auto">${t('Delete')}</button>` : ''}</div></form>`);
  $('#uf').onsubmit = async e => {
    e.preventDefault(); const fd = new FormData(e.target); const v = Object.fromEntries(fd);
    const username = String(v.username || '').trim().toLowerCase(); const name = String(v.name || '').trim();
    if (!username || !name) { $('#ufErr').textContent = t('Username and name are required.'); return; }
    if (usersArr().some(x => x.id !== id && String(x.username || '').toLowerCase() === username)) { $('#ufErr').textContent = t('This username is already used.'); return; }
    const email = String(v.email || '').trim();
    if (email && usersArr().some(x => x.id !== id && String(x.email || '').toLowerCase() === email.toLowerCase())) { $('#ufErr').textContent = t('This email is already used by another user.'); return; }
    const doc = { username, name, email, department: v.department || '', role: v.role || '', categories: fd.getAll('cat'), reportsTo: v.reportsTo || '', locations: fd.getAll('ag'), active: !!v.active, createdAt: (id && S.data.staff[id].createdAt) || new Date().toISOString() };
    const npw = String(v.pw || '').trim(); if (npw && npw.length < 6) { $('#ufErr').textContent = t('The password needs at least 6 characters.'); return; }
    if (id && S.data.staff[id].pw) doc.pw = S.data.staff[id].pw; if (npw) doc.pw = await pwMake(npw);
    let nid = id || slug(username).toLowerCase(); if (!id && S.data.staff[nid]) nid += Date.now().toString(36).slice(-4);
    try { await put('staff/' + nid, doc); closeDlg(); toast(npw ? t('Saved. Give the username and the password to the person.') : t('Saved')); } catch (x) { fail(x); }
  };
}

/* ---------- WAREHOUSES ---------- */
/* rows: [code, name, agency, type, area, group, zone] */
async function syncWarehouses(rows, opts) {
  opts = opts || {}; const prog = $('#whProg');
  const haveAg = Object.values(S.data.agencies || {}); const agByName = n => haveAg.find(a => (a.name || '').toLowerCase() === n.toLowerCase());
  const info = {}; rows.forEach(r => { const a = r[2]; if (!a) return; (info[a] = info[a] || { zones: {}, areas: {}, n: 0 }).n++; info[a].zones[r[6]] = (info[a].zones[r[6]] || 0) + 1; info[a].areas[r[4]] = (info[a].areas[r[4]] || 0) + 1; });
  const top = o => Object.entries(o).sort((x, y) => y[1] - x[1])[0]?.[0] || '';
  const names = [...new Set([...(opts.seedAgencies || []), ...Object.keys(info)])];
  for (const n of names) { const ex = agByName(n); const i = info[n] || { zones: {}, areas: {} }; const id = ex ? Object.keys(S.data.agencies).find(k => S.data.agencies[k] === ex) : slug(n).toLowerCase();
    const active = ex ? ex.active !== false : (opts.extra && n in opts.extra ? opts.extra[n] : top(i.zones) !== 'Admin');
    const doc = { name: n, code: (ex && ex.code) || '', zone: (ex && ex.zone) || top(i.zones), area: (ex && ex.area) || top(i.areas), active };
    if (!ex || !ex.zone || !ex.area) await put('agencies/' + id, doc); }
  if (!(opts.onlyIfEmpty && Object.keys(S.data.warehouses || {}).length)) {
    for (let i = 0; i < rows.length; i++) { const r = rows[i]; if (!r[0]) continue; if (prog) prog.textContent = `${i + 1}/${rows.length}`; await put('warehouses/' + slug(r[0]).toUpperCase(), { code: r[0], name: r[1], agency: r[2], type: r[3], area: r[4], group: r[5], zone: r[6], active: true }); }
  }
  await sleep(400); await put('settings/app', { ...(S.data.settings || DEFAULTS), locations: agencyList().length ? agencyList() : names.filter(n => !(opts.extra && opts.extra[n] === false)), goLive: (S.data.settings && S.data.settings.goLive) || today() });
}
async function importWarehouses() {
  const f = $('#whFile') && $('#whFile').files[0]; if (!f) { toast(t('Choose a file.')); return; }
  try {
    const wb = await readFile(f); const rows = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { header: 1, defval: '', raw: false });
    const h = (rows[0] || []).map(L.norm); const ix = k => h.findIndex(x => x === L.norm(k));
    const c = { code: ix('Code'), name: ix('Name'), agency: ix('Agency'), type: ix('WH_TYPE') >= 0 ? ix('WH_TYPE') : ix('Type'), area: ix('Area'), group: ix('WH Group'), zone: ix('Zone') };
    if (c.code < 0 || c.agency < 0) { toast(t('Columns Code and Agency are required.')); return; }
    const data = rows.slice(1).filter(r => String(r[c.code] || '').trim()).map(r => ['code', 'name', 'agency', 'type', 'area', 'group', 'zone'].map(k => c[k] >= 0 ? String(r[c[k]] || '').trim() : ''));
    if (!(await confirmDlg(t('Import warehouses'), `${data.length} ${t('warehouses in')} ${new Set(data.map(r => r[2])).size} ${t('agencies. Existing codes are updated, new agencies are added.')}`))) return;
    await syncWarehouses(data, {}); await logChange('', `Warehouses imported from ${f.name}: ${data.length}`, 'Master data'); toast(t('Saved'));
  } catch (e) { fail(e); }
}

/* ---------- MASTER DATA ---------- */
function viewMaster() {
  const rows = col => Object.entries(S.data[col] || {}).map(([id, x]) => ({ _id: id, ...x })).sort((a, b) => String(a.code || a.name || '').localeCompare(String(b.code || b.name || '')));
  const whs = Object.values(S.data.warehouses || {}); const whCount = n => whs.filter(w => w.agency === n).length;
  ET.m_agencies = { get: () => rows('agencies').map(r => ({ ...r, wh: whCount(r.name) })), cols: [{ k: 'name', l: 'Agency', w: 160 }, { k: 'area', l: 'Area', w: 110 }, { k: 'zone', l: 'Zone', w: 100 }, { k: 'wh', l: 'Warehouses', ro: true }, { k: 'active', l: 'Active', type: 'bool' }], master: 'agencies', key: 'name' };
  ET.m_warehouses = { get: () => rows('warehouses').filter(w => (!S.whAg || w.agency === S.whAg) && (!S.whType || w.type === S.whType)).sort((a, b) => (a.agency + a.code).localeCompare(b.agency + b.code)), cols: [{ k: 'code', l: 'Code', w: 70, lock: true }, { k: 'name', l: 'Warehouse', w: 230 }, { k: 'agency', l: 'Agency', type: 'select', opts: () => Object.values(S.data.agencies || {}).map(a => a.name).sort() }, { k: 'type', l: 'Type', w: 110 }, { k: 'area', l: 'Area', w: 100 }, { k: 'group', l: 'Group', w: 150 }, { k: 'zone', l: 'Zone', w: 80 }, { k: 'active', l: 'Active', type: 'bool' }], master: 'warehouses', key: 'code', partial: true };
  ET.m_categories = { get: () => rows('categories'), cols: [{ k: 'name', l: 'Category', w: 220 }], master: 'categories', key: 'name' };
  ET.m_departments = { get: () => rows('departments'), cols: [{ k: 'name', l: 'Department', w: 220 }], master: 'departments', key: 'name' };
  const count = (f, v) => usersArr().filter(u => f(u, v)).length;
  const emptyAll = ['agencies', 'categories', 'departments', 'warehouses'].some(k => !Object.keys(S.data[k] || {}).length);
  return `<div class="pagehead"><div><h1>${t('Master data')}</h1><p>${t('Lists used in the user form, the reports and the reminders.')}</p></div>${emptyAll && S.admin ? `<button class="btn" data-act="fillDefaults">${ico('plus')}${t('Load the Sonecomx lists')}</button>` : ''}</div>
  <div class="grid g2">
    <div class="card" style="grid-column:1/-1"><h2>${t('Agencies (stores)')}</h2>${etable('m_agencies', ET.m_agencies.get(), ET.m_agencies.cols)}<p class="note">${t('Reports done per location follow the active agencies.')}</p></div>
    <div class="card"><h2>${t('Categories')}</h2>${etable('m_categories', ET.m_categories.get(), ET.m_categories.cols)}<p class="note">${t('Product families a user handles.')}</p></div>
    <div class="card"><h2>${t('Departments')}</h2>${etable('m_departments', ET.m_departments.get(), ET.m_departments.cols)}</div>
    <div class="card" style="grid-column:1/-1"><div class="row" style="justify-content:space-between;align-items:center"><h2 style="margin:0">${t('Warehouses')} <span class="note">${whs.length}</span></h2>
      <div class="row"><select id="whAg"><option value="">${t('All agencies')}</option>${[...new Set(whs.map(w => w.agency))].sort().map(a => `<option ${S.whAg === a ? 'selected' : ''}>${esc(a)}</option>`).join('')}</select>
      <select id="whType"><option value="">${t('All types')}</option>${[...new Set(whs.map(w => w.type))].sort().map(a => `<option ${S.whType === a ? 'selected' : ''}>${esc(a)}</option>`).join('')}</select></div></div>
      <div style="margin-top:12px;max-height:520px;overflow:auto">${etable('m_warehouses', ET.m_warehouses.get(), ET.m_warehouses.cols, { keep: true })}</div>
      <p class="note">${t('A warehouse code never changes once saved and is never deleted. Set Active to No to stop using it.')}</p>
      ${S.admin ? `<div class="row" style="margin-top:12px"><label class="f">${t('Import the warehouse list (Excel: Code, Name, Agency, WH_TYPE, Area, WH Group, Zone)')}<input type="file" id="whFile" accept=".xlsx,.xls,.csv"></label><button class="btn alt" data-act="whImport">${ico('upload')}${t('Import')}</button><span class="note" id="whProg"></span></div>` : ''}</div>
    <div class="card"><h2>${t('Positions')}</h2><p class="note">${t('Positions come from the Roles sheet of each chain file, so steps, RACI and reports stay linked.')}</p><table><tbody>${allRoles().map(r => `<tr><td><b>${esc(r.name)}</b><div class="note">${esc(r.code)} · ${esc(r.category || '')}</div></td><td class="n">${count((u, v) => u.role === v, r.name)} / ${r.headcount ?? '·'}</td></tr>`).join('')}</tbody></table><p class="note">${t('Users in the position / posts planned.')}</p></div>
  </div>`;
}

/* ---------- REPORTS ---------- */
function viewReports() {
  const reps = []; activeProcs().forEach(p => p.reports.forEach(r => { if (fullView() || scopeUsers().some(x => prepares(x, r))) reps.push({ p, r }); }));
  if (!reps.length) return `<h1>${t('Reports')}</h1><div class="empty">${fullView() ? t('No report defined yet.') : t('You have no report to upload. Your tasks are on your Dashboard.')}</div>`;
  const ms = myStaff(); const st = settings();
  const u = S.upl = S.upl || {}; if (!u.rid) { const mine = ms && reps.find(x => roleMatch(ms, x.r.preparedBy)); u.rid = (mine || reps[0]).r.id; } if (!u.date) u.date = today();
  const cur = reps.find(x => x.r.id === u.rid) || reps[0]; const r = cur.r;
  let mySlots = slotsOf(r, ms && prepares(ms, r) ? ms : null, u.date);
  if (!mySlots.length) mySlots = slotsOf(r, null, u.date); if (!mySlots.length) mySlots = slotsOf(r, null); if (!mySlots.length) mySlots = freeSlots(r, ms && prepares(ms, r) ? ms : null);
  const locOpts = [...new Set(mySlots.map(x => x.loc))];
  if (r.perLocation && !locOpts.includes(u.loc)) u.loc = locOpts[0] || st.locations[0];
  const catOpts = [...new Set(mySlots.filter(x => !r.perLocation || x.loc === u.loc).map(x => x.cat))];
  if (perCat(r) && !catOpts.includes(u.cat)) u.cat = catOpts[0] || '';
  const days = []; for (let i = 6; i >= 0; i--) days.push(L.addDays(today(), -i));
  const grid = reps.map(({ r }) => (fullView() ? slotsOf(r) : uniqSlots(scopeUsers().filter(x => prepares(x, r)).flatMap(x => slotsOf(r, x)))).map(({ loc, cat, due, days: sd }) => `<tr><td><b>${esc(r.name)}</b> <span class="note">${esc(r.id)}</span></td><td>${esc(loc)}</td><td>${esc(cat)}</td>${days.map(d => { if (!L.isDue(r, d, st.workdays) || st.holidays.includes(d) || (sd && !sd.includes(wdOf(d))) || (st.goLive && d < st.goLive)) return '<td class="note">·</td>'; const s = slotStatus(r, d, loc, cat, due); return `<td class="${s[0] ? 'c-' + s[0] : ''}" title="${esc(s[1])}">${s[0] === 'g' ? '✓' : s[0] === 'a' ? esc((uploadFor(r, d, loc, cat) || {}).localTime || '') : s[0] === 'r' ? '✗' : ''}</td>`; }).join('')}</tr>`).join('')).join('');
  const hist = Object.values(S.data.uploads).filter(h => fullView() || inScopeUpload(h)).sort((a, b) => b.at.localeCompare(a.at)).slice(0, 40);
  return `<div class="pagehead"><div><h1>${t('Reports')}</h1><p>${t('Upload the reports of your processes and follow who uploaded on time.')}</p></div></div>
  <div class="card"><h2>${t('Upload a report')}</h2>
    <div class="row"><label class="f">${t('Report')}<select id="uRep">${reps.map(x => `<option value="${x.r.id}" ${x.r.id === r.id ? 'selected' : ''}>${esc(x.r.id + ' ' + x.r.name)}</option>`).join('')}</select></label>
    <label class="f">${t('Date')}<input type="date" id="uDate" value="${u.date}"></label>
    ${r.perLocation ? `<label class="f">${t('Store')}<select id="uLoc">${locOpts.map(l => `<option ${l === u.loc ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select></label>` : ''}
    ${perCat(r) && catOpts.filter(Boolean).length ? `<label class="f">${t('Category')}<select id="uCat">${catOpts.map(c => `<option ${c === u.cat ? 'selected' : ''}>${esc(c)}</option>`).join('')}</select></label>` : ''}
    <label class="f">${t('Excel file')}<input type="file" id="uFile" accept=".xlsx,.xls,.csv"></label></div>
    <p class="note">${t('Prepared by')}: ${esc(r.preparedBy)} · ${t('Due')}: ${esc(((mySlots.find(x => x.loc === (r.perLocation ? u.loc : '') && x.cat === (perCat(r) ? (u.cat || '') : '')) || {}).due) || r.dueTime || '·')} · ${esc(t({ generic: 'Upload only', aor: 'Columns Status and Truck #: To be ordered, OOS, No truck available, Not priority', kpi_stock: 'Columns Agency, Item Code, Class, Stock, Opt, Status (Supplier OOS)', decision: 'Decision per line', match: 'Match with another report' }[r.kind] || ''))}${r.kind === 'decision' ? ' · ' + t('Column Decision required with') + ': ' + (r.decisions || []).map(x => '“' + esc(t(x)) + '”').join(', ') : ''}${r.kind === 'match' ? ' · ' + t('Matched with') + ' ' + esc(r.matchWith) + ' ' + t('by item code and location') : ''}</p>
    <div id="uPrev">${u.preview ? uploadPreview(u, r) : ''}</div></div>
  <h2 style="margin-top:24px">${t('Last 7 days')}</h2>
  <div class="scroll tbl"><table class="sticky-col"><thead><tr><th>${t('Report')}</th><th>${t('Store')}</th><th>${t('Category')}</th>${days.map(d => `<th class="n">${esc(fmtDate(d).slice(0, 5))}</th>`).join('')}</tr></thead><tbody>${grid}</tbody></table></div>
  <div class="legend"><span><i style="background:var(--green)"></i>${t('On time')}</span><span><i style="background:var(--amber)"></i>${t('Late (upload time shown)')}</span><span><i style="background:var(--red)"></i>${t('Missing')}</span></div>
  <h2 style="margin-top:24px">${t('Upload history')}</h2>
  ${hist.length ? `<div class="scroll tbl"><table class="stack"><thead><tr><th>${t('Report')}</th><th>${t('Date')}</th><th>${t('Location')}</th><th>${t('Uploaded')}</th><th>${t('Result')}</th>${S.admin ? '<th></th>' : ''}</tr></thead><tbody>${hist.map(h => `<tr><td>${esc(h.reportId)}</td><td>${esc(fmtDate(h.date))}</td><td>${esc(slotText(h.location, h.category))}</td><td><span class="chip ${h.onTime ? 'c-g' : 'c-a'}">${esc(h.localTime)}</span> <span class="note">${esc(h.byStaff || '')}</span></td><td>${uploadSummary(h)}</td>${S.admin ? `<td><button class="btn sm alt" data-act="upDel" data-id="${esc(h.id)}">${t('Delete')}</button></td>` : ''}</tr>`).join('')}</tbody></table></div>` : `<p class="note">${t('No upload yet.')}</p>`}`;
}
function uploadSummary(h) {
  const s = h.stats || {}; const parts = [`${s.lines || 0} ${t('lines')}`];
  if (s.undecided) parts.push(`<span class="chip c-r">${s.undecided} ${t('without decision')}</span>`);
  if (s.n_to_be_ordered != null) { parts.push(`${s.n_to_be_ordered} ${t('To be ordered')}`); if (s.trucks) parts.push(`${s.trucks} ${t('trucks')}`); if (s.n_oos) parts.push(`${s.n_oos} OOS${s.oosA ? ` (${s.oosA} A)` : ''}`); if (s.n_no_truck_available) parts.push(`<span class="chip c-a">${s.n_no_truck_available} ${t('no truck')}</span>`); }
  if (s.agencies) parts.push(`${s.agencies} ${t('stores')}`); if (s.oos) parts.push(`${s.oos} ${t('Supplier OOS')}`);
  if (s.n_order != null) parts.push(`${s.n_order} ${t('Order')}`); if (s.n_removed_supplier_out_of_stock) parts.push(`${s.n_removed_supplier_out_of_stock} ${t('supplier out of stock')}`); if (s.n_optimal_not_logical) parts.push(`${s.n_optimal_not_logical} ${t('optimal not logical')}`);
  if (h.match) parts.push(`<span class="chip ${h.match.missingCount ? 'c-r' : 'c-g'}">${h.match.matched}/${h.match.ordered} ${t('matched')}</span>${h.match.missingCount ? ` <a href="#" data-act="showMatch" data-id="${esc(h.id)}">${t('see missing')}</a>` : ''}`);
  return parts.join(' · ');
}
async function readFile(file) { const buf = await file.arrayBuffer(); return XLSX.read(buf, { type: 'array', cellDates: true, dense: true }); }
async function onUploadFile(file) {
  const u = S.upl; const r = reportsAll()[u.rid];
  try {
    const wb = await readFile(file); const tb = L.readTable(XLSX, wb); u.table = tb; u.fileName = file.name; u.file = file; u.parsed = null;
    u.preview = true; $('#uPrev').innerHTML = uploadPreview(u, r);
  } catch (e) { fail(e); }
}
function uploadPreview(u, r) {
  const tb = u.table; if (!tb) return '';
  if (r.tpl) return tplPreview(u, r);
  if (r.kind === 'kpi_stock') return kpiPreview(u, r);
  const need = r.kind === 'decision' ? ['code', 'decision', 'location', 'qty', 'cls', 'desc'] : r.kind === 'match' ? ['code', 'location', 'qty', 'po', 'supplier'] : [];
  const names = { code: 'Item code', decision: 'Decision', location: 'Location', qty: 'Quantity', cls: 'Class', desc: 'Description', po: 'PO number', supplier: 'Supplier' };
  return `<h3>${esc(u.fileName)} · ${esc(tb.sheet)} · ${tb.rows.length} ${t('rows')}</h3>
      ${need.length ? `<div class="row">${need.map(k => `<label class="f">${t(names[k])}${['code', 'decision'].includes(k) ? ' *' : ''}<select data-map="${k}"><option value="-1">·</option>${tb.headers.map((h, i) => `<option value="${i}" ${tb.map[k] === i ? 'selected' : ''}>${esc(h || '(' + (i + 1) + ')')}</option>`).join('')}</select></label>`).join('')}</div>` : ''}
      <div class="scroll" style="margin:10px 0"><table><thead><tr>${tb.headers.slice(0, 12).map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${tb.rows.slice(0, 6).map(row => `<tr>${tb.headers.slice(0, 12).map((h, i) => `<td>${esc(row[i] instanceof Date ? row[i].toISOString().slice(0, 10) : row[i] ?? '')}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
      <button class="btn blue" data-act="uSave">${t('Check and save')}</button>`;
}
async function linesOf(upl) {
  const parts = upl.parts || 1; let lines = [];
  for (let i = 0; i < parts; i++) { const d = await S.db.doc('uploadlines/' + upl.id + (i ? '~' + i : '')).get(); if (d.exists) lines = lines.concat(d.data().lines || []); }
  return lines;
}
async function putLines(id, cols, lines) {
  const chunks = []; let cur = [], size = 0;
  lines.forEach(l => { const s = JSON.stringify(l).length + 1; if (size + s > 200000 && cur.length) { chunks.push(cur); cur = []; size = 0; } cur.push(l); size += s; });
  chunks.push(cur);
  for (let i = 0; i < chunks.length; i++) await put('uploadlines/' + id + (i ? '~' + i : ''), { cols, lines: chunks[i] });
  return chunks.length;
}
async function saveUpload() {
  const u = S.upl; const r = reportsAll()[u.rid]; const p = S.data.processes[r.processId]; if (!u.table) return;
  document.querySelectorAll('[data-map]').forEach(s => u.table.map[s.dataset.map] = +s.value);
  if (!r.tpl && !['kpi_stock'].includes(r.kind) && (u.table.map.code < 0 || (r.kind === 'decision' && u.table.map.decision < 0))) { toast(t('Choose the item code and decision columns.')); return; }
  const np = nowParts(); const sl0 = slotsOf(r, null, u.date).find(x => x.loc === (r.perLocation ? u.loc : '') && x.cat === (perCat(r) ? (u.cat || '') : '')); const dueT = (sl0 && sl0.due) || r.dueTime;
  const onTime = !dueT || u.date > np.date || (u.date === np.date && np.time <= dueT);
  const ms = myStaff(); const base = { reportId: r.id, processId: p.id, date: u.date, at: new Date().toISOString(), localTime: np.time + (u.date !== np.date ? ' ' + fmtDate(np.date).slice(0, 5) : ''), onTime, by: S.uid || '', byStaff: ms ? ms.name : '', fileName: u.fileName, sheet: u.table.sheet };
  u.busy = true; $('#uPrev').innerHTML = `<p class="note">${t('Saving.')}</p>`;
  try {
    if (r.tpl) {
      if (!(await saveTplUpload(u, r, p, base))) { u.busy = false; render(); return; }
    } else if (r.kind === 'decision') {
      const built = L.buildDecisionUpload(u.table, { location: r.perLocation ? u.loc : '', decisions: r.decisions });
      if (built.stats.undecided && !(await confirmDlg(t('Lines without a decision'), `${built.stats.undecided} ${t('lines have no valid decision. The audit check will fail. Save anyway?')}`))) { u.busy = false; render(); return; }
      const canon = l => settings().locations.find(x => L.norm(x) === L.norm(l)) || l;
      built.lines.forEach(l => { l[1] = canon(l[1] || (r.perLocation ? u.loc : '')); });
      const groups = {}; built.lines.forEach(l => { const k = r.perLocation ? l[1] : ''; (groups[k] = groups[k] || []).push(l); });
      const cat = perCat(r) ? (u.cat || '') : '';
      for (const [loc, lines] of Object.entries(groups)) {
        const id = `${r.id}_${u.date}_${slotKey(loc, cat)}`; const st = L.buildDecisionUpload({ map: { code: 0, location: 1, qty: 2, decision: 3, cls: 4, desc: 5 }, rows: lines }, { decisions: r.decisions }).stats;
        const parts = await putLines(id, built.cols, lines);
        const doc = { ...base, id, location: loc, category: cat, stats: st, parts }; await put('uploads/' + id, doc); S.data.uploads[id] = doc;
        await decisionAlerts(p, r, u.date, loc, lines, cat);
      }
      await rematch(p, u.date);
    } else if (r.kind === 'match') {
      const built = L.buildMatchLines(u.table, {}); const id = `${r.id}_${u.date}_all`;
      const canon = l => settings().locations.find(x => L.norm(x) === L.norm(l)) || l; built.lines.forEach(l => { l[1] = canon(l[1]); });
      const parts = await putLines(id, built.cols, built.lines);
      const doc = { ...base, id, location: '', stats: { lines: built.lines.length }, parts }; await put('uploads/' + id, doc); S.data.uploads[id] = doc;
      await rematch(p, u.date);
    } else {
      const loc = r.perLocation ? u.loc : ''; const cat = perCat(r) ? (u.cat || '') : ''; const id = `${r.id}_${u.date}_${slotKey(loc, cat)}`;
      const rows = u.table.rows.map(row => row.map(v => v instanceof Date ? v.toISOString().slice(0, 10) : v));
      const parts = await putLines(id, u.table.headers, rows);
      await put('uploads/' + id, { ...base, id, location: loc, category: cat, stats: { lines: rows.length }, parts });
    }
    toast(onTime ? t('Uploaded on time. Thank you.') : t('Uploaded, after the due time.'));
    S.upl = { rid: u.rid, date: u.date, loc: u.loc, cat: u.cat };
  } catch (e) { fail(e); }
  u.busy = false; render();
}
async function paramsFor(agency) {
  if (S.params[agency]) return S.params[agency];
  const m = new Map(); try { const d = await S.db.doc('itemparams/' + slug(agency)).get(); if (d.exists) (d.data().items || []).forEach(i => m.set(L.norm(i[0]), i)); } catch (e) {}
  return (S.params[agency] = m);
}
async function rematch(p, date) {
  for (const mr of p.reports.filter(x => x.kind === 'match' && x.matchWith)) {
    const up = S.data.uploads[`${mr.id}_${date}_all`]; if (!up) continue;
    const decUps = Object.values(S.data.uploads).filter(x => x.reportId === mr.matchWith && x.date === date);
    let dec = []; for (const d of decUps) dec = dec.concat((await linesObjOf(d)).map(o => [o.item, o.store || d.location, o.qty, o.status, o.class, o.desc]));
    const buy = (await linesObjOf(up)).map(o => [o.item, o.store, o.qty, o.po, o.supplier]); const m = L.matchOrders(dec, buy, mr.matchDecision || 'Order');
    await S.db.doc('uploads/' + up.id).update({ match: m }); up.match = m;
  }
}

/* ---------- KPIs ---------- */
function viewKpi() {
  const ps = activeProcs().filter(p => p.kpis.length); if (!ps.length) return `<h1>${t('KPIs')}</h1><div class="empty">${t('No KPI defined yet.')}</div>`;
  const pidSel = S.kpiSel.p && ps.find(p => p.id === S.kpiSel.p) ? S.kpiSel.p : (ps.find(p => p.kpiCalc) || ps[0]).id; const p = S.data.processes[pidSel];
  const cats = kpiCats(p.id); const csel = kpiCatSel(p.id); const weeks = realWeeks(p.id, csel);
  const wsel = weeks.find(w => w.key === S.kpiSel.w) || weeks[weeks.length - 1];
  const feedR = p.reports.find(r => r.kind === 'kpi_stock');
  const canFeed = S.admin || (myStaff() && p.kpiCalc && roleMatch(myStaff(), p.kpiCalc.feedRole));
  let out = `<div class="pagehead"><div><h1>${t('KPIs')}</h1><p>${esc(p.id + ' ' + p.name)}</p></div><div class="row"><label class="f">${t('Process')}<select id="kpiProc">${ps.map(x => `<option value="${x.id}" ${x.id === p.id ? 'selected' : ''}>${esc(x.id + ' ' + x.name)}</option>`).join('')}</select></label>${cats.length ? `<label class="f">${t('Category')}<select id="kpiCat">${cats.map(c => `<option ${c === csel ? 'selected' : ''}>${esc(c)}</option>`).join('')}</select></label>` : ''}</div></div>`;
  if (!p.kpiCalc) return out + kpiCalcCard(p);
  out += `<p class="note">${t('In range')}: ${pct(p.kpiCalc.low)} ${t('to')} ${pct(p.kpiCalc.high)} ${t('of Optimal stock')}. ${t('Calculated every week from stock on hand.')} ${weeks.length ? `${weeks.length} ${t('weeks calculated')}.` : ''}</p>`;
  if (feedR) out += `<div class="card info" style="margin:12px 0"><b>${t('Weekly KPI upload')}</b><p class="note" style="margin:4px 0 8px">${esc(feedR.preparedBy)} ${t('uploads the weekly stock and Min/Opt file')} (${esc(feedR.id)}) ${t('every Saturday before')} ${esc(feedR.dueTime || '10:00')}. ${t('Columns: Agency, Item Code, Class, Stock, Opt and Status. Items with status Supplier OOS, and the AOR lines with status OOS during the week, are left out of the KPIs.')}</p>${canFeed ? `<a class="btn blue sm" href="#reports" data-act="goUpload" data-r="${esc(feedR.id)}" data-cat="${esc(csel || '')}">${ico('upload')}${t('Upload the weekly report')}</a>` : ''}</div>`;
  else if (canFeed) out += `<div class="card" style="margin:12px 0"><h3>${t('Weekly calculation')}</h3><p class="note">${t('Upload the stock on hand extracted from Vdolphin (columns Branch, Item Code, Qty). The app uses the item parameters and excludes the AOR lines marked supplier out of stock during the week.')}</p>
    <div class="row"><label class="f">${t('Week ending')}<input type="date" id="kWeek" value="${saturdayOf(today())}"></label><label class="f">${t('Stock file')}<input type="file" id="kStock" accept=".xlsx,.xls,.csv"></label><button class="btn blue" data-act="kCalc" data-id="${p.id}">${t('Calculate the week')}</button></div>
    ${S.admin ? `<details style="margin-top:10px"><summary>${t('Item parameters')}</summary><div class="row" style="margin-top:8px"><label class="f">${t('Item parameters (Details sheet: Agency, Item Code, Optimal Stock, ABC)')}<input type="file" id="kParams" accept=".xlsx,.xls"></label><button class="btn alt" data-act="kParams">${t('Load parameters')}</button></div>
<div id="kProg" class="note"></div></details>` : ''}</div>`;
  if (!wsel) return out + `<div class="empty">${t('No week calculated yet.')}</div>` + personKpiCard(p);
  out += `<div class="row" style="align-items:center;margin-top:16px"><h2 style="margin:0">${esc(csel || '')} · ${t('Week')} ${wsel.week} · ${esc(fmtDate(wsel.date))}</h2><select id="kpiWeek">${weeks.map(w => `<option value="${w.key}" ${w.key === wsel.key ? 'selected' : ''}>${t('Week')} ${w.week} ${w.year}</option>`).join('')}</select><span class="chip">${esc(t(wsel.source === 'history' ? 'Recalculated from history' : 'Calculated from the weekly upload'))}</span>${wsel.oosFile != null && wsel.source === 'upload' ? `<span class="chip c-a">${(wsel.oosFile || 0) + (wsel.oosAor || 0)} ${t('items Supplier OOS left out')}</span>` : ''}${S.admin ? `<button class="btn sm alt" data-act="kwDel" data-id="${esc(Object.keys(S.data.kpiweeks).find(k => S.data.kpiweeks[k] === wsel) || '')}">${t('Delete this week')}</button>` : ''}</div>`;
  out += kpiWeekTable(p, wsel, true);
  out += `<div id="kDetail"></div>`;
  out += `<h2 style="margin-top:26px">${t('Annual tracker')}</h2>${annualTracker(p, weeks)}`;
  out += personKpiCard(p);
  out += `<h2 style="margin-top:26px">${t('Company trend by class')}</h2><div class="fig" id="kChart" style="position:relative;min-height:300px"><svg></svg></div><div class="legend" id="kLeg"></div>`;
  return out;
}
const etableRO = rows => `<div class="scroll tbl"><table><thead><tr><th>${t('KPI')}</th><th>${t('Formula')}</th><th class="n">${t('Target')}</th><th>${t('Review')}</th><th>${t('Owner')}</th></tr></thead><tbody>${rows.map(k => `<tr><td><b>${esc(k.id)}</b> ${esc(k.name)}</td><td>${esc(k.formula)}</td><td class="n">${kfmt(k.target)}</td><td>${esc(t(k.frequency))}</td><td>${esc(k.owner)}</td></tr>`).join('')}</tbody></table></div>`;
function saturdayOf(d) { const wd = new Date(d + 'T12:00:00Z').getUTCDay(); return L.addDays(d, (6 - wd + 7) % 7); }
function kpiDef(p, cls) { const kc = p.kpiCalc; return p.kpis.find(k => k.id === (kc.classKpi || {})[cls]); }
function kpiWeekTable(p, w, clickable) {
  const kc = p.kpiCalc; const ags = [...new Set(w.rows.map(r => r.agency))]; const classes = Object.keys(kc.classKpi || {}).sort();
  const over = p.kpis.find(k => k.id === kc.overKpi);
  return `<div class="scroll tbl"><table><thead><tr><th>${t('Branch')}</th>${classes.map(c => `<th class="n">${t('Class')} ${c}<div class="note">${esc((kpiDef(p, c) || {}).id || '')} ≥ ${kfmt((kpiDef(p, c) || {}).green)}</div></th>`).join('')}${over ? `<th class="n">${t('Overstock')}<div class="note">${esc(over.id)} ≤ ${kfmt(over.green)}</div></th>` : ''}</tr></thead><tbody>
    ${ags.map(a => `<tr><td><b>${esc(a)}</b></td>${classes.map(c => { const r = w.rows.find(x => x.agency === a && x.cls === c); const b = r ? L.band(kpiDef(p, c), r.rate) : ''; return `<td class="n ${b ? 'c-' + b : ''}">${r ? `${clickable ? `<a href="#" data-act="kDet" data-w="${w.key}" data-a="${esc(a)}" data-c="${c}" style="color:inherit">` : ''}${pct(r.rate)}${clickable ? '</a>' : ''}<div class="note">${r.inRange}/${r.total}${r.excluded ? ' · ' + r.excluded + ' ' + t('excl.') : ''}</div>` : ''}</td>`; }).join('')}
    ${over ? (() => { const k = (w.k4 || []).find(x => x.agency === a); const b = k ? L.band(over, k.rate) : ''; return `<td class="n ${b ? 'c-' + b : ''}">${k ? pct(k.rate) : ''}<div class="note">${k ? k.over + '/' + k.total : ''}</div></td>`; })() : ''}</tr>`).join('')}
  </tbody></table></div>`;
}
function annualTracker(p, weeks) {
  const ags = [...new Set(weeks.flatMap(w => w.rows.map(r => r.agency)))].sort(); const classes = Object.keys(p.kpiCalc.classKpi || {}).sort();
  const rows = []; ags.forEach(a => classes.forEach((c, ci) => { const vals = weeks.map(w => (w.rows.find(r => r.agency === a && r.cls === c) || {}).rate ?? null); const ok = vals.filter(v => v != null); const avg = ok.length ? ok.reduce((s, v) => s + v, 0) / ok.length : null; const k = kpiDef(p, c);
    rows.push(`<tr><td>${ci === 0 ? `<b>${esc(a)}</b>` : ''}</td><td>${c}</td>${vals.map(v => { const b = L.band(k, v); return `<td class="n ${b ? 'c-' + b : ''}">${v == null ? '' : Math.round(v * 100)}</td>`; }).join('')}<td class="n ${L.band(k, avg) ? 'c-' + L.band(k, avg) : ''}"><b>${avg == null ? '' : Math.round(avg * 100)}</b></td></tr>`); }));
  return `<p class="note">${t('Values in %. YTD is the average of the weeks.')}</p><div class="scroll tbl"><table class="sticky-col"><thead><tr><th>${t('Branch')}</th><th>${t('Class')}</th>${weeks.map(w => `<th class="n">W${w.week}</th>`).join('')}<th class="n">${t('YTD')}</th></tr></thead><tbody>${rows.join('')}</tbody></table></div>`;
}
function drawKpiChart(p) {
  const box = $('#kChart'); if (!box) return; const svg = box.querySelector('svg');
  const weeks = realWeeks(p.id); if (!weeks.length) return;
  const classes = Object.keys(p.kpiCalc.classKpi || {}).sort(); const cols = { A: 'var(--brand)', B: 'var(--red)', C: 'var(--amber)' };
  const series = classes.map(c => weeks.map(w => { const rs = w.rows.filter(r => r.cls === c); const tot = rs.reduce((s, r) => s + r.total, 0); return tot ? rs.reduce((s, r) => s + r.inRange, 0) / tot : null; }));
  const draw = () => {
    const W = box.clientWidth, H = box.clientHeight || 300, pl = 44, pr = 14, pt = 12, pb = 30; const n = weeks.length;
    const x = i => pl + (n > 1 ? i * (W - pl - pr) / (n - 1) : (W - pl - pr) / 2); const y = v => pt + (1 - v) * (H - pt - pb);
    let s = ''; [0, .25, .5, .75, 1].forEach(v => s += `<line x1="${pl}" x2="${W - pr}" y1="${y(v)}" y2="${y(v)}" stroke="currentColor" opacity=".12"/><text x="${pl - 6}" y="${y(v) + 4}" font-size="11" text-anchor="end" fill="currentColor" opacity=".6">${v * 100}%</text>`);
    const step = W < 520 ? Math.ceil(n / 5) : Math.ceil(n / 12); weeks.forEach((w, i) => { if (i % step === 0) s += `<text x="${x(i)}" y="${H - 8}" font-size="11" text-anchor="middle" fill="currentColor" opacity=".6">W${w.week}</text>`; });
    classes.forEach((c, ci) => { const k = kpiDef(p, c); if (k && k.green != null) s += `<line x1="${pl}" x2="${W - pr}" y1="${y(k.green)}" y2="${y(k.green)}" stroke="${cols[c] || 'currentColor'}" stroke-dasharray="4 4" opacity=".6"/>`;
      const pts = series[ci].map((v, i) => v == null ? null : `${x(i)},${y(v)}`).filter(Boolean); s += `<polyline points="${pts.join(' ')}" fill="none" stroke="${cols[c] || 'currentColor'}" stroke-width="2.5"/>`;
      series[ci].forEach((v, i) => { if (v != null) s += `<circle cx="${x(i)}" cy="${y(v)}" r="3" fill="${cols[c] || 'currentColor'}"><title>${t('Class')} ${c} W${weeks[i].week}: ${pct(v)}</title></circle>`; }); });
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;color:var(--ink)'; svg.innerHTML = s;
  };
  draw(); if (S.kro) S.kro.disconnect(); S.kro = new ResizeObserver(draw); S.kro.observe(box);
  $('#kLeg').innerHTML = classes.map(c => `<span><i style="background:${cols[c]}"></i>${t('Class')} ${c} (${t('dashed line: green limit')})</span>`).join('');
}
async function showDetail(wkey, agency, cls) {
  const p = S.data.processes[S.kpiSel.p] || activeProcs().find(x => x.kpiCalc);
  const d = await S.db.doc(`kpidetail/${p.id}_${wkey}_${slug(agency)}`).get();
  const el = $('#kDetail'); if (!el) return;
  if (!d.exists) { el.innerHTML = `<p class="note">${t('No item detail stored for this week.')}</p>`; return; }
  const items = (d.data().items || []).filter(i => i[1] === cls).sort((a, b) => (a[4] === 'R') - (b[4] === 'R') || (a[3] / a[2]) - (b[3] / b[2]));
  const lab = { U: ['c-r', 'Under safety'], O: ['c-a', 'Overstock'], R: ['c-g', 'In range'], X: ['', 'Excluded'] };
  el.innerHTML = `<h3 style="margin-top:18px">${esc(agency)} · ${t('Class')} ${cls} · ${items.length} ${t('items')}</h3><div class="scroll" style="max-height:420px;overflow:auto"><table><thead><tr><th>${t('Item code')}</th><th>${t('Description')}</th><th class="n">${t('Optimal')}</th><th class="n">${t('Stock')}</th><th class="n">%</th><th>${t('Status')}</th></tr></thead><tbody>${items.map(i => `<tr><td>${esc(i[0])}</td><td>${esc(i[5] || '')}</td><td class="n">${Math.round(i[2])}</td><td class="n">${Math.round(i[3])}</td><td class="n">${i[2] ? Math.round(i[3] / i[2] * 100) : ''}</td><td><span class="chip ${lab[i[4]][0]}">${t(lab[i[4]][1])}</span></td></tr>`).join('')}</tbody></table></div>`;
  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
async function saveWeek(p, res, meta) {
  const key = meta.key; const doc = { processId: p.id, key, year: meta.year, week: meta.week, date: meta.date, source: meta.source, category: meta.category || '', uploadId: meta.uploadId || '', oosFile: meta.oosFile || 0, oosAor: meta.oosAor || 0, rows: res.rows, k4: res.k4, at: new Date().toISOString(), by: S.uid || '' };
  await put(`kpiweeks/${p.id}_${key}`, doc);
  for (const [ag, items] of Object.entries(res.detail || {})) { await put(`kpidetail/${p.id}_${key}_${slug(ag)}`, { processId: p.id, key, agency: ag, items }); await sleep(60); }
}
async function calcWeek(p) {
  const f = $('#kStock').files[0]; const wd = $('#kWeek').value; if (!f || !wd) { toast(t('Choose the week and the stock file.')); return; }
  const kc = p.kpiCalc; const iw = L.isoWeek(wd); const days = L.weekDates(iw.year, iw.week);
  try {
    toast(t('Calculating.'));
    const stock = L.parseStock(XLSX, await readFile(f));
    const items = {}; const snap = await S.db.collection('itemparams').get(); snap.docs.forEach(d => { const x = d.data(); items[x.agency] = x.items; });
    if (!Object.keys(items).length) { toast(t('Load the item parameters first.')); return; }
    const excluded = new Set();
    const ups = Object.values(S.data.uploads).filter(u => u.reportId === kc.decisionReport && days.includes(u.date));
    for (const u of ups) (await linesObjOf(u)).forEach(o => { if (o.status === kc.excludeDecision) excluded.add(L.norm(o.store || u.location) + '|' + L.norm(o.item)); });
    const res = L.computeWeek(items, stock, excluded, kc);
    await saveWeek(p, res, { key: iw.key, year: iw.year, week: iw.week, date: days[5], source: 'stock' });
    await kpiRedAlerts(p, iw.key);
    S.kpiSel = { p: p.id, w: iw.key }; toast(t('Week saved.')); render();
  } catch (e) { fail(e); }
}
async function kpiRedAlerts(p, key, cat) {
  const def = p.alerts.find(a => a.kind === 'kpi_red' && a.enabled !== false); if (!def) return;
  const weeks = realWeeks(p.id, cat || undefined).filter(w => w.key <= key).reverse().slice(0, def.weeksInRow || 1);
  if (weeks.length < (def.weeksInRow || 1) || weeks[0].key !== key) return;
  const reds = weeks[0].rows.filter(r => weeks.every(w => { const x = w.rows.find(y => y.agency === r.agency && y.cls === r.cls); return x && L.band(kpiDef(p, r.cls), x.rate) === 'r'; }));
  for (const r of reds) await raiseAlert(def, p, { date: weeks[0].date, location: r.agency, suffix: '_' + r.cls + (cat ? '_' + slug(cat) : ''), details: `${cat ? cat + ' · ' : ''}${t('Class')} ${r.cls}: ${pct(r.rate)} ${t('for')} ${def.weeksInRow || 1} ${t('weeks in a row')}` });
}
async function loadParams() {
  const f = $('#kParams').files[0]; if (!f) { toast(t('Choose a file.')); return; }
  try { const by = L.parseItemParams(XLSX, await readFile(f)); const n = Object.keys(by).length; if (!n) { toast(t('No item found. Check the columns Agency, Item Code, Optimal Stock and ABC.')); return; }
    for (const [ag, items] of Object.entries(by)) { await put('itemparams/' + slug(ag), { agency: ag, items, updatedAt: new Date().toISOString(), file: f.name }); await sleep(80); }
    S.params = {}; await logChange('', `Item parameters loaded from ${f.name}: ${Object.values(by).reduce((s, x) => s + x.length, 0)} items, ${n} branches`, 'Weekly KPI calculation'); toast(t('Parameters saved.'));
  } catch (e) { fail(e); }
}
async function loadHistory(p) {
  const f = $('#kHist').files[0]; const year = +$('#kYear').value; if (!f) { toast(t('Choose a file.')); return; }
  const prog = $('#kProg');
  try { prog.textContent = t('Reading the file.'); const wb = await readFile(f); const hist = L.parseHistory(XLSX, wb, year, p.kpiCalc);
    for (let i = 0; i < hist.length; i++) { prog.textContent = `${t('Saving week')} ${hist[i].week} (${i + 1}/${hist.length})`; await saveWeek(p, hist[i], hist[i]); }
    await logChange(p.id, `History loaded from ${f.name}: weeks ${hist[0].week} to ${hist[hist.length - 1].week} recalculated with ${pct(p.kpiCalc.low)} to ${pct(p.kpiCalc.high)}`, 'KPI history'); prog.textContent = t('History saved.'); render();
  } catch (e) { fail(e); prog.textContent = ''; }
}

/* ---------- ALERTS ---------- */
function viewAlerts() {
  const f = S.alertFilter; const all = Object.entries(S.data.alerts).map(([id, a]) => ({ id, ...a })).filter(a => fullView() || inScopeAlert(a)).sort((a, b) => b.at.localeCompare(a.at));
  const list = all.filter(a => f === 'all' || a.status === f);
  const manual = []; activeProcs().forEach(p => p.alerts.filter(a => a.kind === 'manual' && a.enabled !== false).forEach(a => manual.push({ p, a })));
  const mails = Object.entries(fullView() ? S.data.outbox : {}).map(([id, m]) => ({ id, ...m })).sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 60);
  return `<div class="pagehead"><div><h1>${t('Alerts')}</h1><p>${t('Alerts raised by uploads, KPIs, late reports and staff, with the emails sent.')}</p></div>${manual.length ? `<button class="btn" data-act="aRaise">${ico('plus')}${t('Raise an alert')}</button>` : ''}</div>
  <div class="row" style="align-items:center"><div class="tabs">${['open', 'closed', 'all'].map(k => `<button data-act="aFilter" data-f="${k}" class="${f === k ? 'on' : ''}">${t({ open: 'Open', closed: 'Closed', all: 'All' }[k])} (${k === 'all' ? all.length : all.filter(a => a.status === k).length})</button>`).join('')}</div>
</div>
  ${list.length ? `<div class="scroll tbl"><table class="stack"><thead><tr><th>${t('Date')}</th><th>${t('Alert')}</th><th>${t('Location')}</th><th>${t('Severity')}</th><th>${t('Notify')}</th><th>${t('Status')}</th><th></th></tr></thead><tbody>${list.map(a => `<tr><td>${esc(fmtDate(a.date))}<div class="note">${t('raised')} ${esc(L.localParts(new Date(a.at)).time)}</div></td><td><a href="#" data-act="aView" data-id="${esc(a.id)}"><b>${esc(a.text)}</b></a><div class="note">${esc(a.alertId)} · ${esc(a.processId)}</div>${a.details ? `<div class="mini">${esc(a.details.slice(0, 160))}${a.details.length > 160 ? '…' : ''}</div>` : ''}</td><td>${esc(a.location)}</td><td><span class="chip ${sevClass(a.severity)}">${esc(t(a.severity))}</span></td><td>${alertWho(a)}${a.escalated ? `<div class="note">${t('Escalated to')} ${esc(alertEscWho(a))}</div>` : ''}</td><td>${a.status === 'open' ? `<span class="chip c-r">${t('Open')}</span>` : `<span class="chip c-g">${t('Closed')}</span><div class="note">${esc(a.comment || '')}</div>`}</td><td><div class="row" style="flex-wrap:nowrap;align-items:center"><button class="btn sm blue" data-act="aView" data-id="${esc(a.id)}">${t('Details')}</button>${a.status === 'open' ? `<button class="btn sm alt" data-act="aClose" data-id="${esc(a.id)}">${t('Close')}</button>` : ''}</div></td></tr>`).join('')}</tbody></table></div>` : `<div class="empty">${t('No alert here.')}</div>`}
  <h2 style="margin-top:28px">${t('Emails')}</h2><p class="note">${t('Reminders and alerts go out by email from the scheduled job, every hour on working days.')}${settings().emailOn ? '' : ' <b>' + t('Email is switched off in Settings.') + '</b>'}</p>
  ${mails.length ? `<div class="scroll tbl"><table class="stack"><thead><tr><th>${t('Created')}</th><th>${t('Subject')}</th><th>${t('To')}</th><th>${t('Status')}</th></tr></thead><tbody>${mails.map(m => `<tr><td>${esc(fmtDate(m.createdAt.slice(0, 10)))} ${esc(m.createdAt.slice(11, 16))}</td><td>${esc(m.subject)}</td><td class="mini">${esc((m.to || []).join(', ') || (m.roles || []).join(', '))}</td><td><span class="chip ${m.status === 'sent' ? 'c-g' : m.status === 'pending' ? 'c-a' : ''}">${esc(t(m.status))}</span></td></tr>`).join('')}</tbody></table></div>` : `<p class="note">${t('No email yet.')}</p>`}`;
}

/* ---------- BOTS ---------- */
const sectors = () => [...new Set(procs().map(p => p.sector || p.chain))];
const botOf = sec => Object.assign({ sector: sec, name: `${sec} ${t('auditor')}`, enabled: true, day: 6, time: '11:00', summaryRole: 'Senior Supply Chain Manager' }, S.data.bots[slug(sec)] || {});
function viewBots() {
  const secs = sectors(); if (!secs.length) return `<h1>${t('Auditor bots')}</h1><div class="empty">${t('No chain imported yet.')}</div>`;
  return `<div class="pagehead"><div><h1>${t('Auditor bots')}</h1><p>${t('One bot per department. Each bot runs the Audit Checks of its processes, reports pass or fail, and emails the role named on each check.')}</p></div></div>` + secs.map(sec => {
    const b = botOf(sec); const ps = activeProcs().filter(p => (p.sector || p.chain) === sec); const checks = ps.flatMap(p => p.checks.map(c => ({ ...c, pid: p.id })));
    const runs = Object.values(S.data.botruns).filter(r => r.sector === sec).sort((a, b) => b.at.localeCompare(a.at)); const last = runs[0];
    const bk = 'bot:' + slug(sec); ET[bk] = { get: () => [b], cols: [{ k: 'enabled', l: 'On', type: 'bool' }, { k: 'day', l: 'Day', type: 'select', opts: [[1, 'Monday'], [2, 'Tuesday'], [3, 'Wednesday'], [4, 'Thursday'], [5, 'Friday'], [6, 'Saturday']], fmt: v => esc(t(['', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][v] || '')) }, { k: 'time', l: 'Time', type: 'time' }, { k: 'summaryRole', l: 'Summary sent to', type: 'select', opts: roleNames }], botSec: sec };
    const ck = 'botchk:' + slug(sec); ET[ck] = { get: () => checks, cols: [{ k: 'pid', l: 'Process', ro: true }].concat(checkCols()), botChecks: sec };
    return `<div class="card" style="margin:0 0 16px"><div class="row" style="justify-content:space-between;align-items:center"><h2 style="margin:0">${esc(b.name)}</h2><div class="row">${S.canWrite ? `<button class="btn blue" data-act="botRun" data-sec="${esc(sec)}">${t('Run now')}</button>` : ''}</div></div>
      <p class="note">${b.enabled ? `${t('Runs every')} ${esc(t(['', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][b.day]))} ${t('at')} ${esc(b.time)}` : t('Switched off')} · ${checks.length} ${t('checks')} · ${t('summary to')} ${esc(b.summaryRole)}</p>
      ${last ? `<h3>${t('Last run')} · ${esc(fmtDate(last.date))} <span class="note">${esc(t(last.by === 'scheduled' ? 'scheduled' : 'run from the app'))}</span></h3><div class="scroll tbl"><table class="stack"><thead><tr><th>${t('Check')}</th><th>${t('Result')}</th><th>${t('Detail')}</th><th>${t('Told')}</th></tr></thead><tbody>${last.results.map(r => `<tr><td><b>${esc(r.checkId)}</b> ${esc(r.what)}<div class="note">${esc(r.from ? fmtDate(r.from) + ' → ' + fmtDate(r.to) : '')}</div></td><td><span class="chip ${r.status === 'pass' ? 'c-g' : r.status === 'fail' ? 'c-r' : 'c-a'}">${esc(t(r.status))}</span></td><td>${esc(r.detail)}${r.missing && r.missing.length ? `<div class="mini">${t('Missing')}: ${esc(r.missing.slice(0, 12).join(', '))}${r.missing.length > 12 ? '…' : ''}</div>` : ''}${r.status === 'manual' ? ` <button class="btn sm alt" data-act="manualRes" data-id="${esc(r.checkId)}" data-period="${esc(r.from + '_' + r.to)}">${t('Record result')}</button>` : ''}</td><td>${esc(r.notify)}</td></tr>`).join('')}</tbody></table></div>` : `<p class="note">${t('Not run yet.')}</p>`}
      <details style="margin-top:12px"><summary><b>${t('Bot settings')}</b></summary><div style="margin-top:10px">${etable(bk, [b], ET[bk].cols, { add: false })}<h3 style="margin-top:14px">${t('Checks')}</h3>${etable(ck, checks, ET[ck].cols, { add: false })}</div></details>
      ${runs.length > 1 ? `<details style="margin-top:8px"><summary>${t('Run history')}</summary><table><tbody>${runs.slice(1, 15).map(r => `<tr><td>${esc(fmtDate(r.date))}</td><td>${r.results.filter(x => x.status === 'pass').length} ${t('pass')}</td><td>${r.results.filter(x => x.status === 'fail').length} ${t('fail')}</td></tr>`).join('')}</tbody></table></details>` : ''}</div>`;
  }).join('');
}
async function runBot(sec) {
  const b = botOf(sec); const d = today(); const reports = reportsAll(); const st = settings();
  const results = [];
  activeProcs().filter(p => (p.sector || p.chain) === sec).forEach(p => p.checks.filter(c => c.enabled !== false).forEach(c => {
    const per = L.periodFor(c.frequency, d);
    let res = c.method === 'manual' ? (() => { const m = S.data.manualchecks[`${c.id}_${per.from}_${per.to}`]; return m ? { status: m.status, detail: m.note || t('Recorded by hand') } : { status: 'manual', detail: t('Manual check: record the result in the app') }; })()
      : L.evaluateCheck(c, { uploads: Object.values(S.data.uploads), from: per.from, to: per.to, locations: st.locations, slots: reports[c.reportId] ? slotsOf(reports[c.reportId]) : null, workdays: st.workdays, holidays: st.holidays, reports });
    if (c.method === 'orders_on_time') res = followupsCheck(per.from, per.to);
    results.push({ checkId: c.id, processId: p.id, what: c.what, notify: c.notify, severity: c.severity, from: per.from, to: per.to, ...res });
  }));
  try {
    await put(`botruns/${slug(sec)}_${d}`, { sector: sec, date: d, at: new Date().toISOString(), by: 'app', results });
    for (const r of results.filter(r => r.status === 'fail')) await outbox(`bot_${r.checkId}_${d}`, [r.notify], '', `[${t('Auditor bot')}] ${r.checkId} ${t('failed')}: ${r.what}`, `${r.what}\n${r.detail}\n${t('Period')}: ${r.from} → ${r.to}${r.missing && r.missing.length ? '\n' + t('Missing') + ': ' + r.missing.join(', ') : ''}`, { kind: 'bot', test: pmode(S.data.processes[r.processId] || {}) === 'test' });
    const pass = results.filter(r => r.status === 'pass').length, failN = results.filter(r => r.status === 'fail').length;
    await outbox(`botsum_${slug(sec)}_${d}`, [b.summaryRole], '', `[${t('Auditor bot')}] ${sec}: ${pass} ${t('pass')}, ${failN} ${t('fail')}`, results.map(r => `${r.checkId} ${r.status.toUpperCase()} · ${r.what} · ${r.detail}`).join('\n'), { kind: 'botsummary' });
    toast(`${pass} ${t('pass')}, ${failN} ${t('fail')}`);
  } catch (e) { fail(e); }
}

/* ---------- ADMIN ---------- */
function viewAdmin() {
  const st = settings(); const ms = myStaff(); const us = usersArr();
  const gk = 'general'; const g = { lang: st.lang, workdays: st.workdays.join(','), holidays: (st.holidays || []).join(', '), adminEmail: st.adminEmail, emailOn: st.emailOn };
  ET[gk] = { get: () => [g], cols: [{ k: 'lang', l: 'Default language', type: 'select', opts: [['en', 'English'], ['fr', 'French']] }, { k: 'workdays', l: 'Working days (1 Monday to 6 Saturday)', w: 120 }, { k: 'holidays', l: 'Holidays (dates, comma separated)', w: 240 }, { k: 'adminEmail', l: 'Fallback email', w: 220 }, { k: 'emailOn', l: 'Send emails', type: 'bool' }], general: true };
  const chains = Object.values(S.data.chains);
  return `<div class="pagehead"><div><h1>${t('Settings')}</h1><p>${t('General rules, your account link and the chain files.')}</p></div></div>
  <div class="grid">
  <div class="card"><h2>${t('Who am I')}</h2>${ms ? `<p>${t('You are linked to')} <a href="#u-${esc(ms.id)}"><b>${esc(ms.name)}</b></a> · ${esc(ms.role)}.</p>` : `<p class="note">${t('Your account is not linked to a user yet.')}</p>`}
    ${S.uid && us.length && S.admin ? `<div class="row"><select id="linkSel">${us.map(s => `<option value="${esc(s.id)}" ${ms && ms.id === s.id ? 'selected' : ''}>${esc(s.name)} · ${esc(s.role || '')}</option>`).join('')}</select><button class="btn alt" data-act="link">${t('This is me')}</button></div>` : ''}</div>
  <div class="card"><h2>${t('Processes')}</h2><p class="note">${t('Active: reminders, alerts and bots work for the staff. Under test: everything runs but emails go only to the fallback email, marked TEST. Inactive: hidden from reports and checks.')}</p>
    <div class="scroll tbl"><table class="stack"><thead><tr><th>${t('Process')}</th><th>${t('Sector')}</th><th>${t('Owner')}</th><th>${t('Status')}</th></tr></thead><tbody>${procs().map(p => `<tr><td><a href="#p-${p.id}"><b>${esc(p.id)}</b></a> ${esc(p.name)}<div class="note">${esc(p.valueChain)}</div></td><td>${esc(p.sector)}</td><td>${esc(p.owner)}</td><td>${S.admin && pmode(p) !== 'retired' ? modeSelect(p) : modeChip(p)}</td></tr>`).join('')}</tbody></table></div></div>
  <div class="card"><h2>${t('General')}</h2>${etable(gk, [g], ET[gk].cols, { add: false })}<p class="note">${t('Agencies, categories and departments are in Master data. Users are in Users.')}</p></div>
  ${S.admin ? storageCard() : ''}
  ${S.admin ? `<div class="card"><h2>${t('Task rules')}</h2><label class="sw"><input type="checkbox" data-act="setOneoff" ${settings().oneoffManagers ? 'checked' : ''}>${t('Managers can create one off tasks')}</label><div class="row" style="margin-top:12px;align-items:center"><label class="f">${t('Alert the reviewer\'s manager after (hours waiting)')}<input type="number" id="apHrs" min="1" max="48" value="${esc(settings().approvalHours || 2)}" style="width:90px"></label><button class="btn alt sm" data-act="setApHrs">${t('Save')}</button></div></div>` : ''}
  ${S.admin ? `<div class="card"><h2>${t('Access')}</h2><p class="note">${t('Each person opens the app with any Claude account, then signs in once with the username and password you give him in Users. The app shows only that person\'s tasks, reports, truck orders, alerts and KPIs. A manager also sees the people who report to him. Only you see Users, Master data, Settings, the bots and the assistant.')}</p>
    <div class="row"><label class="f">${t('See the app as')}<select id="viewAsSel">${usersArr().filter(u => u.active !== false).map(u => `<option value="${esc(u.id)}">${esc(u.name)} · ${esc(u.role || '')}</option>`).join('')}</select></label><button class="btn alt" data-act="viewAs">${t('Preview')}</button></div>
    ${(() => { const nomail = usersArr().filter(u => u.active !== false && !u.pw); return nomail.length ? `<p class="note" style="color:var(--ri)">${t('Without password, cannot sign in')}: ${esc(nomail.map(u => u.name).join(', '))}</p>` : ''; })()}</div>` : ''}
  ${S.admin ? `<div class="card"><h2>${t('Reset')}</h2><p class="note">${t('Delete one upload from the Upload history in Reports, or from the Order schedule. To start the test again from zero, delete all the data recorded by the processes.')}</p>
    <p class="note">${t('Deleted')}: ${t('uploads, tasks of the days, follow ups, alerts, emails, KPI weeks and bot runs')}. ${t('Kept')}: ${t('processes, users, master data, plan and settings')}.</p>
    <button class="btn red" data-act="resetAll">${t('Delete all recorded data')}</button><span class="note" id="resetProg" style="margin-left:10px"></span></div>` : ''}
  <div class="card"><h2>${t('Chain files')}</h2>
  ${chains.length ? `<div class="scroll tbl"><table class="stack"><thead><tr><th>${t('Chain')}</th><th>${t('File')}</th><th>${t('Imported')}</th><th class="n">${t('Processes')}</th></tr></thead><tbody>${chains.map(c => `<tr><td><b>${esc(c.code)}</b> ${esc(c.sector)}</td><td>${esc(c.fileName)}</td><td>${esc(fmtDate((c.importedAt || '').slice(0, 10)))}</td><td class="n">${(c.processOrder || []).length}</td></tr>`).join('')}</tbody></table></div>` : `<p class="note">${t('No chain imported yet.')}</p>`}
  ${S.admin ? `<h3 style="margin-top:16px">${t('Import a chain file')}</h3><p class="note">${t('Any file built on the Value Chain Template. Settings changed in the app (times, methods, switches, documents) are kept when the file text for that item did not change.')}</p><div class="row"><input type="file" id="chainFile" accept=".xlsx"><button class="btn" data-act="chainImport">${t('Read the file')}</button></div><div id="chainPrev"></div>` : ''}</div>
  </div>
  <p class="note" style="margin-top:20px">${t('Times use Cameroon time (WAT). Emails are sent by the scheduled job from the connected Gmail account.')}</p>`;
}
async function importChain() {
  const f = $('#chainFile').files[0]; if (!f) { toast(t('Choose a file.')); return; }
  try {
    const r = L.parseChainWorkbook(XLSX, await readFile(f), f.name);
    const changes = r.processes.map(p => { const o = S.data.processes[p.id]; return { p, kind: !o ? 'new' : JSON.stringify(fileFields(o)) === JSON.stringify(fileFields(p)) ? 'same' : 'changed' }; });
    $('#chainPrev').innerHTML = `<h3>${esc(r.chain.code)} · ${esc(r.chain.sector)} · ${r.processes.length} ${t('processes')}</h3>
      <p>${changes.filter(c => c.kind === 'new').length} ${t('new')} · ${changes.filter(c => c.kind === 'changed').length} ${t('changed')} · ${changes.filter(c => c.kind === 'same').length} ${t('unchanged')} · ${r.chain.roles.length} ${t('roles')}</p>
      ${r.warnings.length ? `<div class="card"><b>${t('Warnings')}</b><ul>${r.warnings.map(w => `<li>${esc(w)}</li>`).join('')}</ul></div>` : ''}
      <button class="btn blue" data-act="chainConfirm">${t('Import')}</button>`;
    S.pendingImport = { r, changes, file: f.name };
  } catch (e) { fail(e); }
}
const fileFields = p => { const x = clone(p); ['active', 'docs', 'kpiCalc', 'order', 'flow', 'v', 'mode', 'rules'].forEach(k => delete x[k]); ['reports', 'alerts', 'checks'].forEach(k => x[k] = (x[k] || []).map(i => { const y = { ...i }; ['dueTime', 'remindTime', 'schedule', 'dayOfWeek', 'dayOfMonth', 'perLocation', 'perCategory', 'kind', 'decisions', 'statuses', 'poRole', 'soRole', 'status', 'tpl', 'matchWith', 'matchDecision', 'reportId', 'decision', 'classFilter', 'weeksInRow', 'escalateMinutes', 'escalateWeeks', 'enabled', 'method', 'tolerance'].forEach(z => delete y[z]); return y; })); return x; };
function mergeProcess(o, n) {
  if (!o) { n.active = n.status === 'Active'; n.docs = []; return n; }
  n.active = n.status === 'Retired' ? false : o.active !== false; n.docs = o.docs || []; if (o.flow) n.flow = o.flow; if (o.v) n.v = o.v; if (o.rules) n.rules = o.rules; (n.reports || []).forEach(r => { const or = (o.reports || []).find(y => y.id === r.id); if (or && or.tpl) r.tpl = or.tpl; }); if (o.kpiCalc && n.kpiCalc) n.kpiCalc = o.kpiCalc;
  const keep = { reports: [['dueRule', 'frequency'], ['dueTime', 'remindTime', 'schedule', 'dayOfWeek', 'dayOfMonth', 'perLocation', 'perCategory', 'kind', 'decisions', 'statuses', 'poRole', 'soRole', 'matchWith', 'matchDecision']], alerts: [['trigger', 'threshold', 'escalateAfter'], ['kind', 'reportId', 'decision', 'status', 'classFilter', 'weeksInRow', 'escalateMinutes', 'enabled']], checks: [['what', 'passRule', 'evidence', 'frequency'], ['method', 'reportId', 'tolerance', 'enabled']] };
  for (const [arr, [src, app]] of Object.entries(keep)) n[arr].forEach(it => { const old = (o[arr] || []).find(x => x.id === it.id); if (old && src.every(k => old[k] === it[k])) app.forEach(k => { if (old[k] !== undefined) it[k] = old[k]; }); });
  return n;
}
async function confirmImport() {
  const pi = S.pendingImport; if (!pi) return; const why = await askWhy(t('Import') + ' ' + pi.file); if (!why) return;
  try {
    toast(t('Importing.'));
    await put('chains/' + pi.r.chain.code, { ...pi.r.chain, importedAt: new Date().toISOString(), importedBy: S.uid || '' });
    for (const c of pi.changes) { if (c.kind === 'same') continue; const m = mergeProcess(S.data.processes[c.p.id], clone(c.p)); await put('processes/' + m.id, m); await S.db.collection('changelog').add({ at: new Date().toISOString(), by: S.uid || '', byStaff: (myStaff() || {}).name || '', processId: m.id, what: `${c.kind === 'new' ? 'Created' : 'Updated'} from file ${pi.file}`, why: why.why }); await sleep(60); }
    S.pendingImport = null; S.logCache = {}; toast(t('Import done.')); render();
  } catch (e) { fail(e); }
}

/* ---------- ASSISTANT ---------- */
const AS = { open: false, msgs: [], busy: false, plan: null, ctl: null };
function assistantState() {
  const st = settings();
  return {
    today: today(), emailOn: st.emailOn, fallbackEmail: st.adminEmail, workdays: st.workdays,
    processes: procs().map(p => ({ id: p.id, name: p.name, sector: p.sector, valueChain: p.valueChain, owner: p.owner, mode: pmode(p),
      reports: p.reports.map(r => ({ id: r.id, name: r.name, remindTime: r.remindTime, dueTime: r.dueTime, preparedBy: r.preparedBy })),
      alerts: p.alerts.map(a => ({ id: a.id, trigger: a.trigger, notify: a.notify, enabled: a.enabled !== false })),
      checks: p.checks.map(c => ({ id: c.id, what: c.what, frequency: c.frequency, notify: c.notify, enabled: c.enabled !== false })) })),
    positions: roleNames(), agencies: agencyList(), categories: categoryList(), departments: departmentList(),
    users: usersArr().map(u => ({ username: u.username, name: u.name, email: u.email, position: u.role, department: u.department, categories: userCats(u), agencies: u.locations, reportsTo: (S.data.staff[u.reportsTo] || {}).username || '', active: u.active !== false })),
    bots: sectors().map(sec => { const b = botOf(sec); return { sector: sec, enabled: b.enabled !== false, day: b.day, time: b.time, summaryRole: b.summaryRole }; })
  };
}
const ASSIST_RULES = `You are the assistant inside the Sonecomx Supply Chain app. The administrator gives you instructions in English or French. Turn them into changes from this list only:
{"type":"set_process_mode","ids":["PRC001"],"mode":"active"|"test"|"inactive"}
{"type":"set_report_time","reportId":"PRC001.R1","remindTime":"09:00","dueTime":"10:00"}
{"type":"set_alert","alertId":"PRC001.A1","enabled":true,"notify":"position","escalateTo":"position"}
{"type":"set_check","checkId":"PRC001.C1","enabled":true,"frequency":"Daily"|"Weekly"|"Monthly","notify":"position"}
{"type":"set_bot","sector":"Procurement","enabled":true,"day":1..6,"time":"11:00","summaryRole":"position"}
{"type":"set_email","on":true}
{"type":"create_user","username":"","name":"","email":"","department":"","position":"","categories":[],"agencies":[],"reportsTo":"username"}
{"type":"update_user","username":"existing username","name":"","email":"","department":"","position":"","categories":[],"agencies":[],"reportsTo":"username","active":true}
{"type":"add_list_items","list":"agencies"|"categories"|"departments","names":[""]}
{"type":"remove_list_items","list":"agencies"|"categories"|"departments","names":[""]}
{"type":"go","view":"home"|"chain"|"raci"|"org"|"users"|"reports"|"kpi"|"alerts"|"bots"|"master"|"admin"|"p-PRC001"}
Use only ids, positions, agencies, categories, departments and usernames that exist in the app state below. Leave out fields that do not change. Retired processes cannot change mode. If the instruction is a question, answer it from the state and return no change. If something is unclear or not possible with this list, say so in reply and return no change. Never use dash characters in reply. Reply in the language of the instruction.
Return only JSON: {"reply":"short sentence saying what you will do or the answer","actions":[...]}`;
function renderAssistant() {
  let box = $('#assist'); if (!box) { box = document.createElement('div'); box.id = 'assist'; document.body.appendChild(box); }
  if (!S.sample || !S.admin) { box.innerHTML = ''; return; }
  const plan = AS.plan;
  box.innerHTML = AS.open ? `<div class="as-panel" role="dialog" aria-label="${esc(t('Assistant'))}"><div class="as-head">${ico('bots')}<b>${t('Assistant')}</b><button class="as-x" data-act="asClose" aria-label="${esc(t('Close'))}">×</button></div>
    <div class="as-body" id="asBody">${AS.msgs.length ? '' : `<p class="note">${t('Give an instruction, for example:')}<br>“${esc(t('Put all processes inactive and keep PRC001 under test'))}”<br>“${esc(t('Move the AOR reminder to 08:30'))}”<br>“${esc(t('Who has not uploaded the AOR today?'))}”</p>`}
      ${AS.msgs.map(m => `<div class="as-msg ${m.role}">${esc(m.text)}</div>`).join('')}
      ${plan && plan.actions.length ? `<div class="as-plan"><b>${t('Changes to apply')} (${plan.actions.length})</b><ul>${plan.actions.map(a => `<li>${esc(describeAction(a))}</li>`).join('')}</ul>${S.admin ? `<div class="row"><button class="btn sm" data-act="asApply">${t('Apply')}</button><button class="btn sm alt" data-act="asDrop">${t('Cancel')}</button></div>` : `<p class="note">${t('Only an administrator can apply changes.')}</p>`}</div>` : ''}
      ${AS.busy ? `<div class="as-msg assistant note">${t('Thinking...')}</div>` : ''}</div>
    <form class="as-in" id="asForm"><textarea id="asText" rows="2" placeholder="${esc(t('Type an instruction'))}" ${AS.busy ? 'disabled' : ''}></textarea><button class="btn" type="submit" ${AS.busy ? 'disabled' : ''}>${t('Send')}</button></form></div>`
    : `<button class="as-fab" data-act="asOpen">${ico('bots')}<span>${t('Assistant')}</span></button>`;
  const f = $('#asForm'); if (f) { f.onsubmit = e => { e.preventDefault(); askAssistant($('#asText').value); }; $('#asText').onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); askAssistant(e.target.value); } }; if (!AS.busy) $('#asText').focus(); }
  const b = $('#asBody'); if (b) b.scrollTop = b.scrollHeight;
}
function describeAction(a) {
  const M = { active: t('Active'), test: t('Under test'), inactive: t('Inactive') };
  switch (a.type) {
    case 'set_process_mode': return `${(a.ids || []).join(', ')} → ${M[a.mode] || a.mode}`;
    case 'set_report_time': return `${a.reportId}: ${a.remindTime ? t('Reminder') + ' ' + a.remindTime + ' ' : ''}${a.dueTime ? t('Due time') + ' ' + a.dueTime : ''}`;
    case 'set_alert': return `${a.alertId}: ${['enabled', 'notify', 'escalateTo'].filter(k => k in a).map(k => k + ' = ' + a[k]).join(', ')}`;
    case 'set_check': return `${a.checkId}: ${['enabled', 'frequency', 'notify'].filter(k => k in a).map(k => k + ' = ' + a[k]).join(', ')}`;
    case 'set_bot': return `${t('Bot')} ${a.sector}: ${['enabled', 'day', 'time', 'summaryRole'].filter(k => k in a).map(k => k + ' = ' + a[k]).join(', ')}`;
    case 'set_email': return a.on ? t('Switch emails on') : t('Switch emails off');
    case 'create_user': return `${t('Create a user')}: ${a.name} (@${a.username}) · ${a.position || ''}`;
    case 'go': return `${t('Open')} ${a.view}`;
    case 'update_user': return `${t('Edit the user')} @${a.username}: ${Object.keys(a).filter(k => !['type', 'username'].includes(k)).map(k => k + ' = ' + (Array.isArray(a[k]) ? a[k].join(', ') : a[k])).join('; ')}`;
    case 'add_list_items': return `${t('Add to')} ${t({ agencies: 'Agencies', categories: 'Categories', departments: 'Departments' }[a.list] || a.list)}: ${(a.names || []).join(', ')}`;
    case 'remove_list_items': return `${t('Remove from')} ${t({ agencies: 'Agencies', categories: 'Categories', departments: 'Departments' }[a.list] || a.list)}: ${(a.names || []).join(', ')}`;
    default: return JSON.stringify(a);
  }
}
async function askAssistant(text) {
  text = String(text || '').trim(); if (!text || AS.busy) return;
  AS.msgs.push({ role: 'user', text }); AS.busy = true; AS.plan = null; renderAssistant();
  const turns = [{ role: 'user', content: ASSIST_RULES + '\n\nApp state:\n' + JSON.stringify(assistantState()) }, { role: 'assistant', content: '{"reply":"Ready.","actions":[]}' }];
  AS.msgs.slice(-8).forEach(m => turns.push({ role: m.role === 'user' ? 'user' : 'assistant', content: m.role === 'user' ? m.text : JSON.stringify({ reply: m.text, actions: [] }) }));
  if (turns[turns.length - 1].role !== 'user') turns.push({ role: 'user', content: text });
  try {
    const res = await S.sample.json(turns, { cache: false });
    const reply = String((res && res.reply) || ''); const actions = Array.isArray(res && res.actions) ? res.actions.filter(a => a && a.type) : [];
    AS.msgs.push({ role: 'assistant', text: reply || t('Done.') });
    const go = actions.find(a => a.type === 'go'); if (go && actions.length === 1) { location.hash = '#' + go.view; }
    else AS.plan = actions.length ? { actions, text } : null;
  } catch (e) { AS.msgs.push({ role: 'assistant', text: e.code === 'not_granted' ? t('The assistant needs your permission to use Claude.') : e.code === 'rate_limited' ? t('Too many requests. Try again in a moment.') : t('The assistant could not answer. Try again.') }); }
  AS.busy = false; renderAssistant();
}
async function applyPlan() {
  const plan = AS.plan; if (!plan) return; AS.plan = null; AS.busy = true; renderAssistant();
  const why = 'Assistant: ' + plan.text; const done = []; const errs = [];
  const findIn = (arr, id) => { for (const p of procs()) { const x = p[arr].find(i => i.id === id); if (x) return [p, x]; } return [null, null]; };
  const pending = {}; const pget = id => (pending[id] = pending[id] || clone(S.data.processes[id]));
  const roleOk = r => !r || roleNames().includes(r);
  for (const a of plan.actions) {
    try {
      if (a.type === 'set_process_mode') { if (!['active', 'test', 'inactive'].includes(a.mode)) throw new Error('mode'); for (const id of a.ids || []) { const p = S.data.processes[id]; if (!p) { errs.push(id); continue; } if (pmode(p) === 'retired') continue; if (pmode(p) === a.mode) continue; const q = pget(id); q.mode = a.mode; q.active = a.mode !== 'inactive'; q._what = (q._what || []).concat(`Status to ${a.mode}`); } }
      else if (a.type === 'set_report_time') { const [p, r] = findIn('reports', a.reportId); if (!p) throw new Error(a.reportId); const q = pget(p.id); const x = q.reports.find(i => i.id === r.id); if (a.remindTime) x.remindTime = a.remindTime; if (a.dueTime) x.dueTime = a.dueTime; q._what = (q._what || []).concat(`Report ${r.id} times`); }
      else if (a.type === 'set_alert') { const [p, r] = findIn('alerts', a.alertId); if (!p || !roleOk(a.notify) || !roleOk(a.escalateTo)) throw new Error(a.alertId); const q = pget(p.id); const x = q.alerts.find(i => i.id === r.id); ['enabled', 'notify', 'escalateTo'].forEach(k => { if (k in a) x[k] = a[k]; }); q._what = (q._what || []).concat(`Alert ${r.id}`); }
      else if (a.type === 'set_check') { const [p, r] = findIn('checks', a.checkId); if (!p || !roleOk(a.notify)) throw new Error(a.checkId); const q = pget(p.id); const x = q.checks.find(i => i.id === r.id); ['enabled', 'frequency', 'notify'].forEach(k => { if (k in a) x[k] = a[k]; }); q._what = (q._what || []).concat(`Check ${r.id}`); }
      else if (a.type === 'set_bot') { const b = botOf(a.sector); if (!sectors().includes(a.sector)) throw new Error(a.sector); await put('bots/' + slug(a.sector), { sector: a.sector, name: b.name, enabled: 'enabled' in a ? !!a.enabled : b.enabled !== false, day: +(a.day || b.day), time: a.time || b.time, summaryRole: a.summaryRole || b.summaryRole }); await logChange('', `Bot ${a.sector}: settings changed`, why); done.push(describeAction(a)); continue; }
      else if (a.type === 'set_email') { await put('settings/app', { ...(S.data.settings || DEFAULTS), emailOn: !!a.on }); done.push(describeAction(a)); continue; }
      else if (a.type === 'create_user') { const u = String(a.username || '').trim().toLowerCase(); if (!u || !a.name || usersArr().some(x => String(x.username).toLowerCase() === u)) throw new Error(a.username); const mgr = usersArr().find(x => x.username === a.reportsTo); await put('staff/' + slug(u).toLowerCase(), { username: u, name: a.name, email: a.email || '', department: departmentList().includes(a.department) ? a.department : '', role: roleOk(a.position) ? a.position || '' : '', categories: (a.categories || []).filter(x => categoryList().includes(x)), reportsTo: mgr ? mgr.id : '', locations: (a.agencies || []).filter(x => agencyList().includes(x)), active: true, createdAt: new Date().toISOString() }); done.push(describeAction(a)); continue; }
      else if (a.type === 'update_user') { const cur = usersArr().find(x => String(x.username).toLowerCase() === String(a.username || '').toLowerCase()); if (!cur) throw new Error(a.username); const n = { ...S.data.staff[cur.id] };
        if ('name' in a) n.name = a.name; if ('email' in a) n.email = a.email; if ('department' in a && departmentList().includes(a.department)) n.department = a.department; if ('position' in a && roleOk(a.position)) n.role = a.position;
        if ('categories' in a) n.categories = (a.categories || []).filter(x => categoryList().includes(x)); if ('agencies' in a) n.locations = (a.agencies || []).filter(x => agencyList().includes(x)); if ('active' in a) n.active = !!a.active;
        if ('reportsTo' in a) { const m = usersArr().find(x => x.username === a.reportsTo); n.reportsTo = m ? m.id : ''; } await put('staff/' + cur.id, n); done.push(describeAction(a)); continue; }
      else if (a.type === 'add_list_items' || a.type === 'remove_list_items') { const L2 = a.list; if (!['agencies', 'categories', 'departments'].includes(L2)) throw new Error(L2);
        for (const nm of a.names || []) { const name = String(nm).trim(); if (!name) continue; const id = slug(name).toLowerCase(); if (a.type === 'add_list_items') { if (!Object.values(S.data[L2] || {}).some(x => L2 === 'agencies' ? x.name === name : x.name === name)) await put(L2 + '/' + id, L2 === 'agencies' ? { name, code: '', zone: '', active: true } : { name }); } else { const e = Object.entries(S.data[L2] || {}).find(([, x]) => (x.name || '').toLowerCase() === name.toLowerCase()); if (e) await S.db.doc(L2 + '/' + e[0]).delete(); } }
        if (L2 === 'agencies') { await sleep(300); await put('settings/app', { ...(S.data.settings || DEFAULTS), locations: agencyList() }); } done.push(describeAction(a)); continue; }
      else if (a.type === 'go') { location.hash = '#' + a.view; continue; }
      else continue;
      done.push(describeAction(a));
    } catch (e) { errs.push(describeAction(a)); }
  }
  for (const q of Object.values(pending)) { const what = q._what.join('; '); delete q._what; try { await put('processes/' + q.id, q); await S.db.collection('changelog').add({ at: new Date().toISOString(), by: S.uid || '', byStaff: (myStaff() || {}).name || '', processId: q.id, what, why }); } catch (e) { errs.push(q.id); } }
  AS.busy = false; AS.msgs.push({ role: 'assistant', text: `${t('Applied')}: ${done.length}${errs.length ? ' · ' + t('Not applied') + ': ' + errs.join(', ') : ''}` }); renderAssistant(); render();
}

/* ---------- actions ---------- */
const ACT = {
  closeDlg: () => closeDlg(),
  asOpen: () => { AS.open = true; renderAssistant(); },
  asClose: () => { AS.open = false; renderAssistant(); },
  asApply: () => applyPlan(),
  asDrop: () => { AS.plan = null; AS.msgs.push({ role: 'assistant', text: t('Cancelled. Nothing was changed.') }); renderAssistant(); },
  tab: b => { S.tab[b.dataset.id] = b.dataset.tab; S.edit = {}; render(); },
  etEdit: b => { S.edit = { [b.dataset.key]: true }; S.edit[b.dataset.key + ':rows'] = clone(ET[b.dataset.key].get()); render(); },
  etCancel: b => { S.edit = {}; render(); },
  etAdd: b => { const k = b.dataset.key; const rows = etCollect(k); const blank = {}; ET[k].cols.forEach(c => blank[c.k] = c.type === 'bool' ? true : ''); rows.push(blank); S.edit[k + ':rows'] = rows; renderEditing(); },
  etDel: b => { const k = b.dataset.key; const rows = etCollect(k); rows.splice(+b.dataset.i, 1); S.edit[k + ':rows'] = rows; renderEditing(); },
  etSave: async b => {
    const k = b.dataset.key; const spec = ET[k]; const rows = etCollect(k);
    try {
      if (spec.master === 'warehouses') { const seen = new Set(); const dup = rows.filter(r => !r._id && String(r.code || '').trim()).map(r => slug(r.code).toUpperCase()).find(id => { const d = seen.has(id) || (S.data.warehouses || {})[id]; seen.add(id); return d; }); if (dup) { toast(t('This warehouse code already exists') + ': ' + dup); return; } }
      if (spec.master) { S.edit = {}; const keep = new Set(); for (const r of rows) { const kv = String(r[spec.key] || '').trim(); if (!kv) continue; const id = r._id || (spec.master === 'warehouses' ? slug(kv).toUpperCase() : slug(kv).toLowerCase()); keep.add(id); const doc = {}; spec.cols.filter(c => !c.ro).forEach(c => doc[c.k] = c.type === 'bool' ? r[c.k] !== false : String(r[c.k] ?? '').trim()); await put(spec.master + '/' + id, doc); }
        const orig = spec.partial ? spec.get().map(r => r._id) : Object.keys(S.data[spec.master] || {});
        if (spec.master !== 'warehouses') for (const id of orig) if (!keep.has(id)) await S.db.doc(spec.master + '/' + id).delete();
        if (spec.master === 'agencies') { await sleep(300); await put('settings/app', { ...(S.data.settings || DEFAULTS), locations: rows.filter(r => r.name && r.active !== false).map(r => String(r.name).trim()) }); }
        toast(t('Saved')); render(); return; }
      if (spec.general) { const g = rows[0]; S.edit = {}; await put('settings/app', { ...(S.data.settings || {}), lang: g.lang || 'en', locations: (S.data.settings && S.data.settings.locations) || DEFAULTS.locations, workdays: String(g.workdays).split(',').map(s => +s.trim()).filter(Boolean), holidays: String(g.holidays || '').split(',').map(s => s.trim()).filter(Boolean), adminEmail: (g.adminEmail || '').trim(), emailOn: g.emailOn !== false }); toast(t('Saved')); render(); return; }
      if (spec.staff) { S.edit = {}; const keepIds = new Set(); for (const r of rows) { if (!r.name) continue; const id = r._id || slug(r.name).toLowerCase() + Date.now().toString(36).slice(-4); keepIds.add(id); await put('staff/' + id, { name: r.name.trim(), email: (r.email || '').trim(), role: r.role || '', locations: String(r.locations || '').split(',').map(s => s.trim()).filter(Boolean), active: r.active !== false }); } for (const id of Object.keys(S.data.staff)) if (!keepIds.has(id)) await S.db.doc('staff/' + id).delete(); toast(t('Saved')); render(); return; }
      if (spec.botSec) { const why = await askWhy(t('Bot settings')); if (!why) return; S.edit = {}; const r = rows[0]; await put('bots/' + slug(spec.botSec), { sector: spec.botSec, name: botOf(spec.botSec).name, enabled: r.enabled !== false, day: +r.day || 6, time: r.time || '11:00', summaryRole: r.summaryRole || '' }); await logChange('', `Bot ${spec.botSec}: settings changed`, why.why); toast(t('Saved')); render(); return; }
      if (spec.botChecks) { const why = await askWhy(t('Bot checks')); if (!why) return; S.edit = {}; const byP = {}; rows.forEach(r => (byP[r.pid] = byP[r.pid] || []).push(r)); for (const [pid, list] of Object.entries(byP)) { const p = clone(S.data.processes[pid]); p.checks = p.checks.map(c => { const n = list.find(x => x.id === c.id); if (!n) return c; const y = { ...n }; delete y.pid; return y; }); await saveProcess(p, 'Audit checks (bot settings)', why.why); } render(); return; }
      const [kind, pid] = k.split(':'); const p = clone(S.data.processes[pid]);
      if (kind === 'ov') Object.assign(p, rows[0]); else { const sp = { steps: x => p.subs = x.filter(r => r.name).sort((a, b) => (a.step || 0) - (b.step || 0)), raci: x => { if (x.filter(r => r.v === 'A').length !== 1) throw new Error(t('RACI needs exactly one A.')); p.raci = {}; x.forEach(r => { if (r.v) p.raci[r.role] = r.v; }); }, rep: x => { x.forEach(r => { if (r.dayOfWeek) r.dayOfWeek = +r.dayOfWeek; if (r.kind === 'decision' && !r.decisions) r.decisions = L.DECISIONS.slice(); }); p.reports = x.filter(r => r.id); }, kpi: x => p.kpis = x.filter(r => r.id), al: x => p.alerts = x.filter(r => r.id), chk: x => p.checks = x.filter(r => r.id), kc: x => Object.assign(p.kpiCalc, x[0]), flow: x => { p.flow = { ...(p.flow || {}), ...flowFromRows(x) }; },
        kcalc: x => { x.forEach(r => { const kk = p.kpis.find(y => y.id === r.id); if (!kk) return; kk.calc = r.ctype ? { type: r.ctype, report: r.creport || '', when: r.cwhen || '', of: r.cof || '', col: r.ccol || '', by: r.cby || '' } : null; }); },
        tpl: x => { const rid = k.split(':')[2]; const r = p.reports.find(y => y.id === rid); r.tpl.columns = x.filter(c => c.key && c.name).map(c => { const o = { key: String(c.key).trim(), name: String(c.name).trim(), alts: csv(c.alts), type: c.type || 'text', required: !!c.required, values: csv(c.values), fate: c.fate || 'keep' }; const old = (r.tpl.columns || []).find(y => y.key === o.key) || {}; if (old.aliases) o.aliases = old.aliases; if (old.map) o.map = old.map; if (c.count) o.count = true; if (c.first) o.first = true; if (c.calc) o.calc = String(c.calc).trim(); return o; }); },
        tps: x => { const rid = k.split(':')[2]; const r = p.reports.find(y => y.id === rid); const s = x[0]; Object.assign(r.tpl, { storage: s.storage || 'results', keepWhen: s.keepWhen || '', retention: +s.retention || 60, scope: { store: !!s.store, category: !!s.category }, approval: !!s.approval }); r.perLocation = !!s.store; r.perCategory = !!s.category; },
        rules: x => { p.rules = x.filter(y => y.id).map(y => ({ ...y, id: String(y.id).trim(), when: L.condText(L.parseConds(y.when)), approval: !!y.approval, enabled: y.enabled !== false })); } }; sp[kind](rows); }
      const why = await askWhy(); if (!why) return; S.edit = {};
      await saveProcess(p, ({ ov: 'Overview', steps: 'Steps', raci: 'RACI', rep: 'Reports, reminders and due times', kpi: 'KPIs', al: 'Alerts', chk: 'Audit checks', kc: 'KPI calculation settings', flow: 'Flowchart', tpl: 'Template columns', tps: 'Template settings', rules: 'Rules', kcalc: 'KPI calculation' })[kind] || kind, why.why); render();
    } catch (e) { toast(e.message || String(e), 5000); }
  },
  toggleActive: async b => { const p = clone(S.data.processes[b.dataset.id]); const on = b.checked; b.checked = !on; const why = await askWhy(on ? t('Activate the process') : t('Deactivate the process')); if (!why) { render(); return; } p.active = on; await saveProcess(p, on ? 'Process activated' : 'Process deactivated', why.why); render(); },
  roleInfo: b => roleInfo(b.dataset.role),
  plAdd: () => planForm(null), plEdit: b => planForm(b.dataset.id),
  srvBackup: () => window.__srv && window.__srv.backup(),
  exportAll: async () => { const cols = ['settings', 'processes', 'chains', 'staff', 'agencies', 'categories', 'departments', 'warehouses', 'alerts', 'uploads', 'uploadlines', 'kpiweeks', 'kpidetail', 'bots', 'botruns', 'links', 'manualchecks', 'schedule', 'plan', 'assign', 'orders', 'followups', 'days', 'taskx', 'outbox', 'changelog', 'itemparams'];
    const out = { exportedAt: new Date().toISOString(), collections: {} }; let n = 0; toast(t('Preparing the file…'));
    try { for (const c of cols) { const s = await S.db.collection(c).get(); if (!s.docs.length) continue; out.collections[c] = {}; s.docs.forEach(d => { out.collections[c][d.id] = d.data(); n++; }); }
      const txt = JSON.stringify(out);
      openDlg(`<h3>${t('Export all data for the server')}</h3><p class="note">${n} ${t('records')}. ${t('Click Copy, then open the server version, Settings, Import data from the Claude version, and paste.')}</p>
        <textarea id="expTxt" readonly style="width:100%;height:180px;font:11px monospace">${esc(txt)}</textarea>
        <div class="row" style="margin-top:10px"><button class="btn blue" id="expCopy">${t('Copy')}</button><span id="expMsg" class="note"></span><span style="flex:1"></span><button class="btn alt" data-act="closeDlg">${t('Close')}</button></div>`);
      $('#expCopy').onclick = async () => { const ta = $('#expTxt'); let ok = false; try { await navigator.clipboard.writeText(txt); ok = true; } catch (e) { ta.focus(); ta.select(); try { ok = document.execCommand('copy'); } catch (x) {} }
        $('#expMsg').textContent = ok ? t('Copied. Now paste it in the server version.') : t('Press Ctrl+C now: the text is selected.'); if (!ok) { ta.focus(); ta.select(); } }; } catch (e) { fail(e); } },
  srvImpDlg: () => { openDlg(`<h3>${t('Import data from the Claude version')}</h3><p class="note">${t('Paste the text copied in the Claude version (Settings, Export all data for the server), or choose the file.')}</p>
      <textarea id="impTxt" style="width:100%;height:180px;font:11px monospace" placeholder="${t('Paste here')}"></textarea>
      <div class="row" style="margin-top:10px"><label class="btn alt" style="cursor:pointer">${t('Choose a file')}<input type="file" id="impFile" accept=".json,.txt" style="display:none"></label><span style="flex:1"></span><button class="btn alt" data-act="closeDlg">${t('Cancel')}</button><button class="btn blue" id="impGo">${t('Import')}</button></div>`);
    $('#impFile').onchange = async e => { const f = e.target.files[0]; if (f) $('#impTxt').value = await f.text(); };
    $('#impGo').onclick = async () => { const body = $('#impTxt').value.trim(); let j; try { j = JSON.parse(body); if (!j.collections) throw 0; } catch (e) { toast(t('This is not the exported data. Copy it again from the Claude version.')); return; }
      if (!(await confirmDlg(t('Import data'), t('The data of the file replaces the same tables on this server. Continue?')))) return;
      try { const r = await fetch('/api/import', { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json' }, body }); const k = await r.json(); if (!r.ok) throw new Error(k.error || 'Import failed'); toast(`${k.n} ${t('records imported')}`); setTimeout(() => location.reload(), 1200); } catch (e) { fail(e); } }; },
  plView: b => { S.planSel = { ...(S.planSel || {}), view: b.dataset.v, picking: false, pick: [] }; render(); },
  plGap: b => { const k = b.dataset.k; S.planSel = { ...(S.planSel || {}), view: 'matrix', types: [k], picking: false, pick: [] }; render(); },
  plType: b => { const sel = S.planSel = S.planSel || {}; let ty = plTypes(sel).slice(); const k = b.dataset.t; ty = ty.includes(k) ? ty.filter(x => x !== k) : ty.concat([k]); sel.types = ty.length ? ty : []; render(); },
  plPicking: () => { const sel = S.planSel = S.planSel || {}; sel.picking = !sel.picking; if (!sel.picking) sel.pick = []; render(); },
  plPick: b => { const sel = S.planSel; const k = b.dataset.k; sel.pick = (sel.pick || []).includes(k) ? sel.pick.filter(x => x !== k) : (sel.pick || []).concat([k]); render(); },
  plPickGo: () => plPickDlg(), plPickClear: () => { S.planSel.pick = []; render(); }, plHand: b => plHandDlg(b.dataset.id), plXlsx: () => plXlsx(),
  plTab: b => { S.planSel = { ...(S.planSel || {}), tab: b.dataset.t }; render(); }, plClear: () => { S.planSel = { tab: (S.planSel || {}).tab, p: (S.planSel || {}).p }; render(); },
  asCell: b => asCellDlg(b), asFill: b => asFillDlg(b), asXlsx: b => asXlsx(b.dataset.tab),
  plDel: async b => { if (!(await confirmDlg(t('Remove the line'), t('This line will no longer create tasks. Past tasks stay in the history.')))) return; try { const x = S.data.plan[b.dataset.id] || {}; await S.db.doc('plan/' + b.dataset.id).delete(); await logChange(x.processId || '', `Plan line removed: ${b.dataset.id}`, 'Plan'); closeDlg(); render(); } catch (e) { fail(e); } },
  goOrders: b => { S.ordSel = { d: b.dataset.d || today(), s: b.dataset.s || '' }; location.hash = '#orders'; },
  fuSave: b => fuSave(b.dataset.id), fuClear: b => fuClear(b.dataset.id), fuLines: b => fuLinesDlg(b.dataset.id), fuXlsx: b => fuXlsx(b.dataset.u), fuCancelGroup: b => fuCancelGroup(b.dataset.u, b.dataset.v, b.dataset.k),
  tkMove: b => taskReassign(b.dataset.k), tkCancel: b => taskCancel(b.dataset.k), apOk: b => approve(b.dataset.k, true), apBack: b => approve(b.dataset.k, false), apOpen: () => { location.hash = '#approvals'; },
  ooNew: () => oneoffForm(), ooOpen: b => oneoffDlg(b.dataset.id), tplDl: b => downloadTemplate(b.dataset.r),
  tkUser: b => { S.taskSel = { ...(S.taskSel || {}), u: b.dataset.id }; if (location.hash !== '#tasks') location.hash = '#tasks'; else render(); },
  flowDrawio: b => flowDrawio(S.data.processes[b.dataset.id]),
  goUpload: b => { S.upl = { rid: b.dataset.r, loc: b.dataset.loc || '', cat: b.dataset.cat || '', date: b.dataset.d || today() }; location.hash = '#reports'; },
  uSave: () => saveUpload(),
  showMatch: b => { const u = S.data.uploads[b.dataset.id]; if (!u || !u.match) return; openDlg(`<h3>${t('Lines decided Order and not found in the purchases')}</h3><p class="note">${esc(u.reportId)} · ${esc(fmtDate(u.date))} · ${u.match.missingCount} ${t('lines')}</p><div class="scroll" style="max-height:50vh;overflow:auto"><table><thead><tr><th>${t('Item code')}</th><th>${t('Location')}</th><th class="n">${t('Quantity')}</th><th>${t('Description')}</th></tr></thead><tbody>${u.match.missing.map(m => `<tr><td>${esc(m[0])}</td><td>${esc(m[1])}</td><td class="n">${esc(m[2] ?? '')}</td><td>${esc(m[3])}</td></tr>`).join('')}</tbody></table></div><button class="btn alt" data-act="closeDlg">${t('Close')}</button>`); },
  kCalc: b => calcWeek(S.data.processes[b.dataset.id]),
  kParams: () => loadParams(),
  kHist: b => loadHistory(S.data.processes[b.dataset.id]),
  kDet: b => showDetail(b.dataset.w, b.dataset.a, b.dataset.c),
  aFilter: b => { S.alertFilter = b.dataset.f; render(); },
  viewAs: () => { const id = ($('#viewAsSel') || {}).value; if (!id) return; S.realAdmin = true; S.admin = false; S.viewAs = id; S.taskSel = {}; S.kpiPer = {}; S.upl = null; location.hash = '#home'; render(); renderAssistant(); },
  viewAsStop: () => { S.viewAs = null; S.admin = !!S.realAdmin; S.taskSel = {}; S.kpiPer = {}; S.upl = null; location.hash = '#admin'; render(); renderAssistant(); },
  pwGen: () => { const c = 'abcdefghjkmnpqrstuvwxyz23456789'; const r = crypto.getRandomValues(new Uint32Array(8)); const p = [...r].map(x => c[x % c.length]).join(''); const e = $('#ufPw'); if (e) { e.value = p; e.type = 'text'; e.select(); } },
  signOut: async () => { if (!(await confirmDlg(t('Sign out'), t('You will need your username and password to come back.')))) return; if (window.__srv) return window.__srv.logout(); try { const l = { ...(S.data.links[S.uid] || {}), out: true }; await put('links/' + S.uid, l); S.data.links[S.uid] = l; render(); } catch (e) { fail(e); } },
  unlink: async b => { if (!(await confirmDlg(t('Sign the person out'), t('The person will need to sign in again with the username and password.')))) return; try { await put('links/' + b.dataset.id, { ...(S.data.links[b.dataset.id] || {}), out: true }); render(); } catch (e) { fail(e); } },
  pwChange: () => pwChangeDlg(),
  upDel: b => deleteUpload(b.dataset.id), archive: () => archiveMonth(),
  setOneoff: async b => { try { await put('settings/app', { ...(S.data.settings || DEFAULTS), oneoffManagers: !!b.checked }); toast(t('Saved')); } catch (e) { fail(e); } },
  setApHrs: async () => { const v = +($('#apHrs') || {}).value || 2; try { await put('settings/app', { ...(S.data.settings || DEFAULTS), approvalHours: v }); toast(t('Saved')); } catch (e) { fail(e); } }, kwDel: b => deleteWeekAsk(b.dataset.id), resetAll: () => resetAll(),
  kpPer: () => { S.kpiPer = { u: ($('#kpU') || {}).value, from: ($('#kpFrom') || {}).value, to: ($('#kpTo') || {}).value }; render(); }, kpXlsx: () => personKpiXlsx(),
  goKpiPer: b => { S.kpiPer = { ...(S.kpiPer || {}), u: b.dataset.id }; location.hash = '#kpi'; setTimeout(() => { const e = $('#kpPer'); if (e) e.scrollIntoView(); }, 300); },
  aView: b => alertDlg(b.dataset.id), aXlsx: () => alertXlsx(),
  aClose: async b => { if ($('#dlg').open) $('#dlg').close(); const v = await ask(t('Close the alert'), [{ name: 'comment', label: t('What was done'), type: 'textarea', required: true }], t('Close')); if (!v) return; try { await S.db.doc('alerts/' + b.dataset.id).update({ status: 'closed', closedAt: new Date().toISOString(), closedBy: S.uid || '', closedByStaff: (myStaff() || {}).name || '', comment: v.comment }); toast(t('Alert closed.')); } catch (e) { fail(e); } },
  aRaise: async () => { const opts = []; activeProcs().forEach(p => p.alerts.filter(a => a.kind === 'manual' && a.enabled !== false).forEach(a => opts.push([p.id + '|' + a.id, `${a.id} ${a.trigger}`])));
    const v = await ask(t('Raise an alert'), [{ name: 'a', label: t('Alert'), type: 'select', options: opts }, { name: 'loc', label: t('Location'), type: 'select', options: [''].concat(settings().locations) }, { name: 'note', label: t('Details'), type: 'textarea', required: true }], t('Raise')); if (!v) return;
    const [pid, aid] = v.a.split('|'); const p = S.data.processes[pid]; await raiseAlert(p.alerts.find(a => a.id === aid), p, { location: v.loc, details: v.note, suffix: '_' + Date.now().toString(36) }); toast(t('Alert raised. The role is told by email.')); },
  botRun: b => runBot(b.dataset.sec),
  manualRes: async b => { const v = await ask(t('Record result'), [{ name: 'status', label: t('Result'), type: 'select', options: [['pass', t('pass')], ['fail', t('fail')]] }, { name: 'note', label: t('Note'), type: 'textarea', required: true }], t('Save')); if (!v) return; try { await put(`manualchecks/${b.dataset.id}_${b.dataset.period}`, { checkId: b.dataset.id, status: v.status, note: v.note, at: new Date().toISOString(), by: S.uid || '' }); toast(t('Saved. Run the bot again to include it.')); } catch (e) { fail(e); } },
  orgMode: b => { S.orgMode = b.dataset.m; render(); },
  raciEdit: () => { S.edit = { raciAll: true }; render(); },
  raciSave: () => saveRaci(),
  fillDefaults: async () => {
    try {
      const empty = k => !Object.keys(S.data[k] || {}).length;
      await syncWarehouses(SON_LISTS.warehouses, { seedAgencies: SON_LISTS.agencies, extra: SON_LISTS.extraAgencies, onlyIfEmpty: true });
      if (empty('categories')) for (const c of SON_LISTS.categories) await put('categories/' + slug(c).toLowerCase(), { name: c });
      if (empty('departments')) for (const d of SON_LISTS.departments) await put('departments/' + slug(d).toLowerCase(), { name: d });
      toast(t('Saved'));
    } catch (e) { fail(e); }
  },
  whImport: () => importWarehouses(),
  whFilter: () => { S.whAg = ($('#whAg') || {}).value || ''; S.whType = ($('#whType') || {}).value || ''; render(); },
  userAdd: () => userForm(null),
  userEdit: b => userForm(b.dataset.id),
  userDel: async b => { const u = S.data.staff[b.dataset.id]; if (!(await confirmDlg(t('Delete the user'), `${u.name}: ${t('the user is removed. History of uploads stays.')}`))) return; try { await S.db.doc('staff/' + b.dataset.id).delete(); toast(t('Deleted')); location.hash = '#users'; } catch (e) { fail(e); } },
  link: async () => { const id = $('#linkSel').value; try { await put('links/' + S.uid, { staffId: id }); toast(t('Linked.')); } catch (e) { fail(e); } },
  chainImport: () => importChain(),
  chainConfirm: () => confirmImport(),
  docAdd: async b => { const f = $('#docFile').files[0]; if (!f) { toast(t('Choose a file.')); return; } const why = await askWhy(t('Attach') + ' ' + f.name); if (!why) return; try { const a = await S.assets.upload(f); const p = clone(S.data.processes[b.dataset.id]); p.docs = (p.docs || []).concat([{ id: a.id, name: f.name, subId: $('#docSub') ? $('#docSub').value : '', at: new Date().toISOString() }]); await saveProcess(p, 'Document attached: ' + f.name, why.why); render(); } catch (e) { fail(e); } },
  docDel: async b => { const p = clone(S.data.processes[b.dataset.id]); const d = p.docs[+b.dataset.i]; const why = await askWhy(t('Remove') + ' ' + d.name); if (!why) return; p.docs.splice(+b.dataset.i, 1); await saveProcess(p, 'Document removed: ' + d.name, why.why); render(); }
};
function renderEditing() { const v = $('#view'); const y = window.scrollY; const keep = S.edit; render(); S.edit = keep; window.scrollTo(0, y); }
async function setMode(id, m) {
  const p = clone(S.data.processes[id]); const old = pmode(p); if (old === m) return;
  const lab = k => ({ active: 'Active', test: 'Under test', inactive: 'Inactive' }[k]);
  const why = await askWhy(`${id}: ${t(lab(old))} → ${t(lab(m))}`); if (!why) { render(); return; }
  p.mode = m; p.active = m !== 'inactive'; await saveProcess(p, `Status: ${lab(old)} to ${lab(m)}`, why.why); render();
}
function filterUsers() { const q = L.norm(($('#uq') || {}).value || ''), dep = ($('#udep') || {}).value || '', ag = ($('#uag') || {}).value || '';
  document.querySelectorAll('#utable tbody tr').forEach(tr => { const ok = (!q || tr.dataset.s.includes(q)) && (!dep || tr.dataset.dep === dep) && (!ag || !tr.dataset.ag || tr.dataset.ag.split('|').includes(ag)); tr.style.display = ok ? '' : 'none'; }); }
document.addEventListener('input', e => { if (e.target.id === 'uq') filterUsers(); });
document.addEventListener('change', e => {
  if (e.target.id === 'udep' || e.target.id === 'uag') { filterUsers(); return; }
  if (e.target.id === 'whAg' || e.target.id === 'whType') { S.whAg = ($('#whAg') || {}).value || ''; S.whType = ($('#whType') || {}).value || ''; render(); return; }
  if (e.target.classList && e.target.classList.contains('pmode')) { setMode(e.target.dataset.id, e.target.value); return; }
  const el = e.target;
  if (el.id === 'uRep') { S.upl = { rid: el.value, date: S.upl.date }; render(); }
  else if (el.id === 'uDate') { S.upl.date = el.value; render(); }
  else if (el.id === 'kcFrom' || el.id === 'kcTo') { S.kcSel = { from: ($('#kcFrom') || {}).value, to: ($('#kcTo') || {}).value }; render(); }
  else if (el.classList && el.classList.contains('plWho')) { const x = S.data.plan[el.dataset.id]; if (!x) return; const k = el.dataset.k; const n = clone(x); if (k === 'person') n.person = el.value; else if (k === 'reviewer') n.reviewer = el.value; else { n.people = { ...(n.people || {}) }; n.people[k.slice(3)] = el.value; }
    put('plan/' + el.dataset.id, n).then(() => { S.data.plan[el.dataset.id] = n; toast(t('Saved')); logChange(n.processId, `Plan: ${n.reportId} ${n.store} ${n.category} ${k === 'person' ? 'done by' : k === 'reviewer' ? 'reviewer' : k.slice(3)} ${staffName(el.value) || 'not assigned'}`, 'Plan'); setTimeout(() => ensureDay(today()), 300); }).catch(fail); }
  else if (el.id === 'srvImp' && el.files && el.files[0]) (async () => { const f = el.files[0]; if (!(await confirmDlg(t('Import data'), t('The data of the file replaces the same tables on this server. Continue?')))) { el.value = ''; return; } try { const r = await fetch('/api/import', { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json' }, body: await f.text() }); const j = await r.json(); if (!r.ok) throw new Error(j.error || 'Import failed'); toast(`${j.n} ${t('records imported')}`); setTimeout(() => location.reload(), 1200); } catch (e) { fail(e); } })();
  else if (['plE', 'plC', 'plS', 'plU', 'plQ'].includes(el.id)) { const k = { plE: 'e', plC: 'c', plS: 's', plU: 'u', plQ: 'q' }[el.id]; S.planSel = { ...(S.planSel || {}), [k]: el.value }; render(); }
  else if (el.id === 'plDate') { S.planSel = { ...(S.planSel || {}), d: el.value }; render(); }
  else if (el.id === 'plP') { S.planSel = { ...(S.planSel || {}), p: el.value }; render(); }
  else if (el.id === 'ordDate') { S.ordSel = { ...(S.ordSel || {}), d: el.value }; render(); }
  else if (el.id === 'ordStore') { S.ordSel = { ...(S.ordSel || {}), s: el.value }; render(); }
  else if (el.id === 'ordOpen') { S.ordSel = { ...(S.ordSel || {}), open: el.checked }; render(); }
  else if (el.id === 'tkDate') { S.taskSel = { ...(S.taskSel || {}), d: el.value }; render(); }
  else if (el.id === 'kpiCat') { S.kpiSel = { p: S.kpiSel.p, c: el.value }; render(); }
  else if (el.id === 'uLoc') { S.upl.loc = el.value; render(); }
  else if (el.id === 'uCat') { S.upl.cat = el.value; }
  else if (el.id === 'uFile' && el.files[0]) onUploadFile(el.files[0]);
  else if (el.id === 'kpiProc') { S.kpiSel = { p: el.value }; render(); }
  else if (el.id === 'kpiWeek') { S.kpiSel.w = el.value; render(); }
  else if (el.dataset && el.dataset.map && S.upl && S.upl.table) { S.upl.table.map[el.dataset.map] = +el.value; }
});
function afterRender(v) {
  if (v === 'kpi') { const p = S.data.processes[S.kpiSel.p] || activeProcs().find(x => x.kpiCalc); if (p && p.kpiCalc) drawKpiChart(p); }
}

/* ---------- boot ---------- */
async function boot() {
  try { const l = localStorage.getItem('scl_lang'); if (l) S.lang = l; } catch (e) {}
  render();
  if (!window.claude || !window.claude.use) { $('#view').innerHTML = `<div class="empty">${t('Open this app from Claude to use it.')}</div>`; return; }
  const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]);
  if (!db) { $('#view').innerHTML = `<div class="empty">${t('The data store is not available. Sign in to Claude and open the app again.')}</div>`; return; }
  S.db = db; S.user = user;
  if (user) { S.me = await user.me(); S.uid = S.me.id; S.admin = await user.canEdit(); const c = await user.can('data.write'); S.canWrite = c !== false; }
  claude.use('assets').then(a => { S.assets = a; }).catch(() => {});
  claude.use('sample').then(sm => { S.sample = sm; renderAssistant(); }).catch(() => {});
  const timer = setTimeout(() => { if (!S.ready) $('#view').innerHTML = `<div class="empty">${t('The data cannot be reached yet. It will appear as soon as the connection answers.')}</div>`; }, 10000);
  let got = 0; const need = 4; const mark = () => { got++; if (got >= need && !S.ready) { S.ready = true; clearTimeout(timer); if (!localStorageLang() && S.data.settings && S.data.settings.lang) S.lang = S.data.settings.lang; render(); setTimeout(runMigrations, 800); } };
  const onErr = e => console.error(e);
  db.doc('settings/app').onSnapshot(s => { S.data.settings = s.exists ? s.data() : null; mark1('settings', mark); scheduleRender(); }, onErr);
  const col = (path, key, q) => (q || db.collection(path)).onSnapshot(s => { const m = {}; s.docs.forEach(d => m[d.id] = d.data()); S.data[key] = m; S.loaded.add(key); mark1(key, mark); scheduleRender(); }, onErr);
  col('processes', 'processes'); col('chains', 'chains'); col('staff', 'staff');
  col('agencies', 'agencies'); col('categories', 'categories'); col('departments', 'departments'); col('warehouses', 'warehouses');
  col('alerts', 'alerts', db.collection('alerts').orderBy('at', 'desc').limit(400));
  col('uploads', 'uploads', db.collection('uploads').orderBy('date', 'desc').limit(600));
  col('kpiweeks', 'kpiweeks'); col('bots', 'bots'); col('links', 'links'); col('manualchecks', 'manualchecks'); col('schedule', 'schedule'); col('plan', 'plan'); col('assign', 'assign');
  col('orders', 'orders', db.collection('orders').orderBy('date', 'desc').limit(800));
  col('followups', 'followups', db.collection('followups').orderBy('date', 'desc').limit(1500));
  col('days', 'days', db.collection('days').orderBy('date', 'desc').limit(70));
  col('taskx', 'taskx', db.collection('taskx').orderBy('date', 'desc').limit(1500));
  col('outbox', 'outbox', db.collection('outbox').orderBy('createdAt', 'desc').limit(200));
  col('botruns', 'botruns', db.collection('botruns').orderBy('date', 'desc').limit(100));
}
/* ======== Order schedule, AOR truck orders, tasks, flowchart ======== */


/* ---------- AOR after upload: alerts and one order per truck ---------- */

/* ---------- Order schedule page ---------- */

/* ---------- Truck orders page ---------- */

/* ---------- Tasks per person ---------- */

/* ---------- Flowchart (swimlanes, draw.io style) ---------- */
function flowModel(p) {
  if (p.flow && p.flow.nodes && p.flow.nodes.length) return p.flow;
  const nodes = [{ id: 'S', type: 'start', text: t('Start'), role: (p.subs[0] || {}).role || p.owner, col: 0 }];
  p.subs.forEach((s, i) => nodes.push({ id: s.id, type: 'task', text: s.name, role: s.role || p.owner, col: i + 1, sub: s.id, system: s.system }));
  nodes.push({ id: 'E', type: 'end', text: t('End'), role: (p.subs[p.subs.length - 1] || {}).role || p.owner, col: p.subs.length + 1 });
  const edges = []; for (let i = 0; i < nodes.length - 1; i++) edges.push({ from: nodes[i].id, to: nodes[i + 1].id });
  return { nodes, edges };
}
function flowGeom(p) {
  const f = flowModel(p); const lanes = f.lanes && f.lanes.length ? f.lanes.slice() : []; f.nodes.forEach(n => { if (!lanes.includes(n.role)) lanes.push(n.role); });
  const LWd = 184, RH = 96, TOP = 34, HDR = 50; const rows = Math.max(...f.nodes.map(n => n.col || 0)) + 1;
  const W = lanes.length * LWd, H = TOP + HDR + rows * RH + 14;
  const size = n => n.type === 'decision' ? [136, 72] : n.type === 'start' || n.type === 'end' ? [132, 40] : [150, 58];
  const pos = {}; f.nodes.forEach(n => { const [w, h] = size(n); const cx = lanes.indexOf(n.role) * LWd + LWd / 2, cy = TOP + HDR + (n.col || 0) * RH + RH / 2; pos[n.id] = { n, w, h, cx, cy, x: cx - w / 2, y: cy - h / 2 }; });
  return { f, lanes, LWd, RH, TOP, HDR, W, H, pos };
}
function flowSVG(p) {
  const g = flowGeom(p); const { f, lanes, LWd, TOP, HDR, W, H, pos } = g; if (!f.nodes.length) return `<div class="empty">${t('No steps yet.')}</div>`;
  const key = 'flow:' + p.id; if (S.edit[key]) return flowEditor(p, key);
  const C = r => roleColor(r);
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" class="fc" role="img" aria-label="${esc(t('Flowchart'))} ${esc(p.id)}" style="font-family:Inter,Arial,sans-serif;max-width:100%;height:auto">
  <defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#3b4656"/></marker></defs>
  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" fill="#fff" stroke="#9aa5b1"/><rect x="0.5" y="0.5" width="${W - 1}" height="${TOP}" fill="#0b2545"/><text x="14" y="${TOP / 2 + 5}" fill="#fff" font-size="13.5" font-weight="700">${esc(p.id + ' ' + p.name)}</text>`;
  lanes.forEach((r, i) => { const x = i * LWd;
    s += `<rect x="${x + 0.5}" y="${TOP}" width="${LWd}" height="${H - TOP - 0.5}" fill="${i % 2 ? '#f7f9fb' : '#fff'}" stroke="#c9d1da"/><rect x="${x + 0.5}" y="${TOP}" width="${LWd}" height="${HDR}" fill="${C(r)}" fill-opacity=".13" stroke="#c9d1da"/><rect x="${x + 0.5}" y="${TOP}" width="${LWd}" height="4" fill="${C(r)}"/>`;
    const ln = wrap(r, 22).slice(0, 2); ln.forEach((l, k) => { s += `<text x="${x + LWd / 2}" y="${TOP + HDR / 2 - (ln.length - 1) * 7.5 + k * 15 + 5}" text-anchor="middle" font-size="12" font-weight="700" fill="#14202e">${esc(l)}</text>`; }); });
  const lab = (x, y, txt, anchor) => (txt = txt && t(txt)) ? `<text x="${x}" y="${y}" font-size="10.5" font-weight="700" fill="#0064b1" text-anchor="${anchor || 'start'}" paint-order="stroke" stroke="#fff" stroke-width="4">${esc(txt)}</text>` : '';
  f.edges.forEach(e => { const a = pos[e.from], b = pos[e.to]; if (!a || !b) return; let d, L1;
    const sameLane = Math.abs(a.cx - b.cx) < 1, sameRow = Math.abs(a.cy - b.cy) < 1, right = b.cx > a.cx;
    if (sameRow) { const x1 = right ? a.x + a.w : a.x, x2 = right ? b.x : b.x + b.w; d = `M${x1} ${a.cy} H${x2}`; L1 = lab(x1 + (right ? 4 : -4), Math.min(a.y, b.y) - 5, e.label, right ? 'start' : 'end'); }
    else if (b.cy > a.cy && sameLane) { d = `M${a.cx} ${a.y + a.h} V${b.y}`; L1 = lab(a.cx + 6, a.y + a.h + 14, e.label); }
    else if (b.cy > a.cy && a.n.type === 'decision') { const x2 = right ? b.x : b.x + b.w; d = `M${a.cx} ${a.y + a.h} V${b.cy} H${x2}`; L1 = lab(a.cx + (right ? 6 : -6), b.cy - 6, e.label, right ? 'start' : 'end'); }
    else if (b.cy > a.cy) { const my = b.y - 16; d = `M${a.cx} ${a.y + a.h} V${my} H${b.cx} V${b.y}`; L1 = lab(a.cx + 6, a.y + a.h + 14, e.label); }
    else { const xo = Math.max(a.x + a.w, b.x + b.w) + 14; d = `M${a.x + a.w} ${a.cy} H${xo} V${b.cy} H${b.x + b.w}`; L1 = lab(a.x + a.w + 6, a.cy - 6, e.label); }
    s += `<path d="${d}" fill="none" stroke="#3b4656" stroke-width="1.5" marker-end="url(#ar)"/>${L1}`; });
  Object.values(pos).forEach(({ n, x, y, w, h, cx, cy }) => { const c = C(n.role); const lines = wrap(t(n.text || ''), n.type === 'decision' ? 18 : 24).slice(0, 3);
    s += `<g><title>${esc((n.sub ? n.sub + ' ' : '') + (n.text || ''))}</title>`;
    if (n.type === 'decision') s += `<path d="M${cx} ${y} L${x + w} ${cy} L${cx} ${y + h} L${x} ${cy}Z" fill="#fff4d6" stroke="#d6a100" stroke-width="1.6"/>`;
    else if (n.type === 'start' || n.type === 'end') s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${n.type === 'start' ? '#d9f2e4' : '#fde0de'}" stroke="${n.type === 'start' ? '#0e9f5d' : '#d93a32'}" stroke-width="1.6"/>`;
    else s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="#fff" stroke="${c}" stroke-width="1.7"/><rect x="${x}" y="${y}" width="4" height="${h}" rx="2" fill="${c}"/>`;
    lines.forEach((ln, k) => { s += `<text x="${cx + (n.type === 'task' ? 2 : 0)}" y="${cy - (lines.length - 1) * 6.6 + k * 13.2 + 4}" text-anchor="middle" font-size="11" fill="#14202e">${esc(ln)}</text>`; });
    if (n.sub) s += `<text x="${x + w - 3}" y="${y - 4}" text-anchor="end" font-size="9.5" font-weight="700" fill="${c}">${esc(n.sub)}</text>`;
    s += '</g>'; });
  s += '</svg>';
  return `<div class="row" style="justify-content:space-between;align-items:center;margin-bottom:10px"><p class="note" style="margin:0">${p.flow ? t('Swimlane flowchart: one lane per role, from top to bottom.') : t('Drawn from the Steps tab, one lane per role.')}</p><div class="row"><button class="btn sm alt" data-act="flowDrawio" data-id="${esc(p.id)}">${ico('upload')}${t('Download for draw.io')}</button>${S.admin ? `<button class="btn sm alt" data-act="etEdit" data-key="${key}">${t('Edit the flowchart')}</button>` : ''}</div></div>
    <div class="flow">${s}</div><div class="legend"><span><i style="background:#0e9f5d"></i>${t('Start')}</span><span><i style="background:#d6a100"></i>${t('Decision')}</span><span><i style="background:#d93a32"></i>${t('End')}</span><span>${t('Step IDs link to the Steps tab.')}</span></div>`;
}
function flowRows(p) { const f = flowModel(p); return f.nodes.map(n => ({ ...n, next: f.edges.filter(e => e.from === n.id).map(e => e.to + (e.label ? ':' + e.label : '')).join('; ') })); }
function flowEditor(p, key) {
  const cols = [{ k: 'id', l: 'ID', w: 70 }, { k: 'type', l: 'Shape', type: 'select', opts: [['start', 'Start'], ['task', 'Task'], ['decision', 'Decision'], ['end', 'End']] }, { k: 'text', l: 'Text', type: 'long' }, { k: 'role', l: 'Lane (role)', type: 'select', opts: roleNames }, { k: 'col', l: 'Row', type: 'num', w: 60 }, { k: 'sub', l: 'Step ID', w: 90 }, { k: 'next', l: 'Next (ID:label; ID)', w: 200 }];
  ET[key] = { get: () => flowRows(p), cols };
  return `<p class="note">${t('One row per shape. Column is the row from top to bottom. Next lists the shapes it points to, with an optional label after a colon, for example E1:Yes; T5:No.')}</p>` + etable(key, flowRows(p), cols);
}
function flowFromRows(rows) {
  const nodes = rows.filter(r => r.id).map(r => ({ id: String(r.id).trim(), type: r.type || 'task', text: r.text || '', role: r.role || '', col: +r.col || 0, sub: r.sub || '' }));
  const edges = []; rows.filter(r => r.id).forEach(r => String(r.next || '').split(';').map(x => x.trim()).filter(Boolean).forEach(x => { const [to, ...lb] = x.split(':'); edges.push({ from: String(r.id).trim(), to: to.trim(), label: lb.join(':').trim() }); }));
  return { nodes, edges };
}
function flowDrawio(p) {
  const g = flowGeom(p); const { f, lanes, LWd, TOP, HDR, W, H, pos } = g; const x = v => esc(v).replace(/\n/g, '&#xa;');
  let c = '<mxCell id="0"/><mxCell id="1" parent="0"/>';
  c += `<mxCell id="pool" value="${x(p.id + ' ' + p.name)}" style="rounded=0;whiteSpace=wrap;html=1;fillColor=#0b2545;fontColor=#ffffff;fontStyle=1;align=left;spacingLeft=10;strokeColor=#0b2545;" vertex="1" parent="1"><mxGeometry x="0" y="0" width="${W}" height="${TOP}" as="geometry"/></mxCell>`;
  lanes.forEach((r, i) => { c += `<mxCell id="lane${i}" value="${x(r)}" style="swimlane;startSize=${HDR};html=1;whiteSpace=wrap;fillColor=#e8eef6;swimlaneFillColor=${i % 2 ? '#f7f9fb' : '#ffffff'};strokeColor=#c9d1da;fontStyle=1;" vertex="1" parent="1"><mxGeometry x="${i * LWd}" y="${TOP}" width="${LWd}" height="${H - TOP}" as="geometry"/></mxCell>`; });
  Object.values(pos).forEach(({ n, x: nx, y, w, h }) => { const st = n.type === 'decision' ? 'rhombus;whiteSpace=wrap;html=1;fillColor=#fff4d6;strokeColor=#d6a100;' : n.type === 'start' ? 'rounded=1;arcSize=50;whiteSpace=wrap;html=1;fillColor=#d9f2e4;strokeColor=#0e9f5d;' : n.type === 'end' ? 'rounded=1;arcSize=50;whiteSpace=wrap;html=1;fillColor=#fde0de;strokeColor=#d93a32;' : `rounded=1;whiteSpace=wrap;html=1;fillColor=#ffffff;strokeColor=${roleColor(n.role)};strokeWidth=2;`;
    c += `<mxCell id="n_${x(n.id)}" value="${x((n.sub ? n.sub + '\n' : '') + (n.text || ''))}" style="${st}fontSize=11;" vertex="1" parent="1"><mxGeometry x="${Math.round(nx)}" y="${Math.round(y)}" width="${w}" height="${h}" as="geometry"/></mxCell>`; });
  f.edges.forEach((e, i) => { if (!pos[e.from] || !pos[e.to]) return; c += `<mxCell id="e${i}" value="${x(e.label || '')}" style="edgeStyle=orthogonalEdgeStyle;rounded=0;html=1;endArrow=block;endFill=1;strokeColor=#3b4656;fontSize=10;fontStyle=1;fontColor=#0064b1;" edge="1" parent="1" source="n_${x(e.from)}" target="n_${x(e.to)}"><mxGeometry relative="1" as="geometry"/></mxCell>`; });
  const xml = `<mxfile host="app.diagrams.net"><diagram name="${x(p.id)}"><mxGraphModel dx="1200" dy="800" grid="1" gridSize="10" guides="1" tooltips="1" connect="1" arrows="1" fold="1" page="0" pageScale="1" math="0" shadow="0"><root>${c}</root></mxGraphModel></diagram></mxfile>`;
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([xml], { type: 'application/xml' })); a.download = `${p.id} flowchart.drawio`; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
}

/* ---------- Weekly KPI from the uploaded stock and Min/Opt file ---------- */

/* ---------- PRC001 update (applied once by an administrator) ---------- */
const PRC001_V = 2;
function prc001Update(p0) {
  const p = clone(p0); const R = id => p.reports.find(r => r.id === id); const A = id => p.alerts.find(a => a.id === id); const C = id => p.checks.find(c => c.id === id); const SB = id => p.subs.find(s => s.id === id);
  const r1 = R('PRC001.R1'); if (r1) Object.assign(r1, { kind: 'aor', statuses: L.AOR_STATUS.slice(), decisions: L.AOR_STATUS.slice(), perLocation: true, perCategory: true, dueTime: '10:00', remindTime: '09:00', poRole: 'Data Entry Officer', soRole: 'Data Entry Officer', dueRule: 'Per the order schedule (store, category, day, time), default 10:00' });
  const r2 = R('PRC001.R2'); if (r2) r2.matchDecision = 'To be ordered';
  if (!R('PRC001.R3')) p.reports.push({ id: 'PRC001.R3', name: 'Weekly stock and Min/Opt report', preparedBy: 'Purchase Manager', reviewedBy: 'Senior Supply Chain Manager', frequency: 'Weekly', dueRule: 'Every Saturday 10:00, reminder 09:00', remindBeforeDays: 0, escalateTo: 'Senior Supply Chain Manager', escalateAfterDays: 0, format: 'Excel', source: 'Vdolphin', dueTime: '10:00', remindTime: '09:00', schedule: 'weekly', dayOfWeek: 6, dayOfMonth: null, perLocation: false, perCategory: true, kind: 'kpi_stock' });
  const a4 = A('PRC001.A4'); if (a4) Object.assign(a4, { kind: 'aor_status', status: 'OOS', classFilter: 'A', trigger: 'Class A item out of stock at the supplier', threshold: 'Any Class A AOR line with status OOS', notify: 'Commercial Director' });
  const a5 = A('PRC001.A5'); if (a5) Object.assign(a5, { enabled: false, kind: 'manual' });
  const a6 = A('PRC001.A6'); if (a6) Object.assign(a6, { kind: 'aor_status', status: 'No truck available', classFilter: '', trigger: 'No truck available', threshold: 'Any AOR line with status No truck available', notify: 'Purchase Manager' });
  if (!A('PRC001.A10')) p.alerts.push({ id: 'PRC001.A10', trigger: 'Truck orders not passed on time', threshold: 'PO or SO transport missing at the orders time of the schedule', notify: 'Purchase Manager', escalateTo: 'Senior Supply Chain Manager', escalateAfter: '2 hours', severity: 'High', enabled: true, escalateMinutes: 120, kind: 'orders_late' });
  if (!A('PRC001.A11')) p.alerts.push({ id: 'PRC001.A11', trigger: 'Weekly stock report not uploaded', threshold: 'Not uploaded by Saturday 10:00', notify: 'Senior Supply Chain Manager', escalateTo: 'Senior Supply Chain Manager', escalateAfter: '1 day', severity: 'Medium', enabled: true, escalateMinutes: 1440, kind: 'report_late', reportId: 'PRC001.R3' });
  const c1 = C('PRC001.C1'); if (c1) c1.passRule = 'One AOR per store and category on each day of the order schedule, uploaded before its time';
  const c2 = C('PRC001.C2'); if (c2) Object.assign(c2, { what: 'Every AOR line has a valid status', passRule: 'Each line is To be ordered, OOS, No truck available or Not priority; lines To be ordered have a Truck #' });
  const c3 = C('PRC001.C3'); if (c3) c3.passRule = 'Every AOR line To be ordered is found in the Daily Purchases Report, pack rounding allowed';
  if (!C('PRC001.C6')) p.checks.push({ id: 'PRC001.C6', what: 'Truck orders passed on time', evidence: 'Truck orders (PO and SO transport per truck)', passRule: 'Every truck has its PO in Vdolphin and its SO transport recorded before the orders time', frequency: 'Weekly', severity: 'High', notify: 'Purchase Manager', enabled: true, reportId: 'PRC001.R1', method: 'orders_on_time' });
  if (!C('PRC001.C7')) p.checks.push({ id: 'PRC001.C7', what: 'Weekly stock report uploaded on time', evidence: 'PRC001.R3', passRule: 'One report per category every Saturday before 10:00', frequency: 'Monthly', severity: 'Medium', notify: 'Senior Supply Chain Manager', enabled: true, reportId: 'PRC001.R3', method: 'upload_on_time' });
  const ren = { 'PRC001.01': 'Run the AOR (query 128) for the store and category of the schedule', 'PRC001.02': 'Set the Status of each line: To be ordered, OOS, No truck available, Not priority', 'PRC001.03': 'Calculate the load and request trucks from the transport sister company', 'PRC001.04': 'Set the Truck # on each line To be ordered', 'PRC001.05': 'Upload the AOR in the app before the schedule time', 'PRC001.06': 'Create one PO per truck in Vdolphin and record the PO number in the app' };
  Object.entries(ren).forEach(([id, n]) => { const s = SB(id); if (s) s.name = n; });
  if (SB('PRC001.05')) Object.assign(SB('PRC001.05'), { system: 'Other', notes: 'The app sends OOS Class A to the Commercial Director, No truck available to the Purchase Manager and the trucks to data entry' });
  if (!SB('PRC001.12')) p.subs.push({ id: 'PRC001.12', step: 0, name: 'Create one SO transport per truck at the transport company and record its number', role: 'Data Entry Officer', site: '', volume: null, stdTime: null, system: 'Other', output: 'SO transport number', notes: 'Handoff to Logistics' });
  if (!SB('PRC001.13')) p.subs.push({ id: 'PRC001.13', step: 0, name: 'Upload the weekly stock and Min/Opt report; the app calculates the KPIs', role: 'Purchase Manager', site: '', volume: null, stdTime: null, system: 'Vdolphin', output: 'KPI week', notes: 'Every Saturday 10:00' });
  const order = ['PRC001.01', 'PRC001.02', 'PRC001.03', 'PRC001.04', 'PRC001.05', 'PRC001.06', 'PRC001.12', 'PRC001.07', 'PRC001.08', 'PRC001.09', 'PRC001.10', 'PRC001.11', 'PRC001.13'];
  p.subs.sort((a, b) => (order.indexOf(a.id) + 1 || 99) - (order.indexOf(b.id) + 1 || 99)).forEach((s, i) => { s.step = i + 1; });
  if (p.kpiCalc) Object.assign(p.kpiCalc, { excludeDecision: 'OOS', feedRole: 'Purchase Manager', feedReport: 'PRC001.R3' });
  p.kpis.forEach(k => { k.formula = String(k.formula || '').replace('marked Removed supplier out of stock', 'with status OOS'); k.source = 'Weekly stock and Min/Opt report (PRC001.R3), calculated by the app'; });
  p.control = 'AOR uploaded per store and category before the order schedule time; reminder to the coordinator one hour before; alert to the Purchase Manager if late';
  p.escalation = 'AOR still not uploaded 2 hours after its time → Senior Supply Chain Manager; OOS Class A item → Commercial Director; No truck available → Purchase Manager; PO or SO transport missing at the orders time → Purchase Manager; Supplier did not deliver on the agreed date → Purchase Manager';
  p.evidence = 'Truck orders with PO and SO transport numbers; Daily Purchases Report matched with the AOR lines To be ordered; weekly stock report for the KPIs';
  const PLC = 'Procurement & Logistics Coordinator', PM = 'Purchase Manager', CD = 'Commercial Director', DEO = 'Data Entry Officer', WHK = 'Warehouse Keeper', ACC = 'Accountant';
  p.flow = { lanes: [PLC, CD, PM, DEO, WHK, ACC], nodes: [
    { id: 'S', type: 'start', text: 'Order day in the schedule', role: PLC, col: 0 },
    { id: 'T1', type: 'task', text: 'Run the AOR for the store and category', role: PLC, col: 1, sub: 'PRC001.01' },
    { id: 'T2', type: 'task', text: 'Set the Status of each line', role: PLC, col: 2, sub: 'PRC001.02' },
    { id: 'T3', type: 'task', text: 'Request trucks and set the Truck #', role: PLC, col: 3, sub: 'PRC001.03' },
    { id: 'T5', type: 'task', text: 'Upload the AOR before the schedule time', role: PLC, col: 4, sub: 'PRC001.05' },
    { id: 'D1', type: 'decision', text: 'Status of the line?', role: PLC, col: 5 },
    { id: 'CD', type: 'task', text: 'Informed of OOS Class A, decides the action', role: CD, col: 5 },
    { id: 'PM', type: 'task', text: 'Finds a truck or moves the order', role: PM, col: 6 },
    { id: 'T6', type: 'task', text: 'One PO per truck in Vdolphin', role: DEO, col: 7, sub: 'PRC001.06' },
    { id: 'T12', type: 'task', text: 'One SO transport per truck', role: DEO, col: 8, sub: 'PRC001.12' },
    { id: 'D2', type: 'decision', text: 'All done before the orders time?', role: DEO, col: 9 },
    { id: 'AL', type: 'task', text: 'Late alert, then escalation', role: PM, col: 9 },
    { id: 'T7', type: 'task', text: 'Send the POs and follow the delivery', role: PLC, col: 10, sub: 'PRC001.07' },
    { id: 'T9', type: 'task', text: 'Receive the goods', role: WHK, col: 11, sub: 'PRC001.09' },
    { id: 'T10', type: 'task', text: 'Enter the reception', role: DEO, col: 12, sub: 'PRC001.10' },
    { id: 'T11', type: 'task', text: 'Validate the reception against the invoice', role: ACC, col: 13, sub: 'PRC001.11' },
    { id: 'E', type: 'end', text: 'Stock in Min and Max', role: ACC, col: 14 },
    { id: 'W1', type: 'start', text: 'Every Saturday', role: PM, col: 11 },
    { id: 'W2', type: 'task', text: 'Upload the weekly stock report, app calculates the KPIs', role: PM, col: 12, sub: 'PRC001.13' },
    { id: 'W3', type: 'end', text: 'KPIs published', role: PM, col: 13 }],
    edges: [{ from: 'S', to: 'T1' }, { from: 'T1', to: 'T2' }, { from: 'T2', to: 'T3' }, { from: 'T3', to: 'T5' }, { from: 'T5', to: 'D1' },
      { from: 'D1', to: 'CD', label: 'OOS Class A' }, { from: 'D1', to: 'PM', label: 'No truck' }, { from: 'D1', to: 'T6', label: 'To be ordered' },
      { from: 'T6', to: 'T12' }, { from: 'T12', to: 'D2' }, { from: 'D2', to: 'AL', label: 'No' }, { from: 'D2', to: 'T7', label: 'Yes' }, { from: 'T7', to: 'T9' }, { from: 'T9', to: 'T10' }, { from: 'T10', to: 'T11' }, { from: 'T11', to: 'E' },
      { from: 'W1', to: 'W2' }, { from: 'W2', to: 'W3' }] };
  if (p.raci && !p.raci['Commercial Director']) p.raci['Commercial Director'] = 'I';
  p.v = PRC001_V; return p;
}
let migrating = false;
async function runMigrations() {
  if (!S.admin || migrating || !S.ready) return; const p = S.data.processes.PRC001; migrating = true;
  try {
    if (p && (p.v || 0) === 2) { const n = clone(p); n.kpis.forEach(k => { k.formula = String(k.formula || '').replace(/excluding items (with status OOS|marked Removed supplier out of stock) in the AOR during the week/, 'excluding items with status Supplier OOS in the weekly file or OOS in the AOR during the week'); }); n.v = 3; await put('processes/PRC001', n); S.data.processes.PRC001 = n; await logChange('PRC001', 'KPI formulas: items with status Supplier OOS in the weekly stock file are left out', 'PRC001 design'); }
    if (p && (p.v || 0) < 2) { let n = prc001Update(p); n.kpis.forEach(k => { k.formula = String(k.formula || '').replace(/excluding items (with status OOS|marked Removed supplier out of stock) in the AOR during the week/, 'excluding items with status Supplier OOS in the weekly file or OOS in the AOR during the week'); }); n.v = 3; await put('processes/PRC001', n); S.data.processes.PRC001 = n; await logChange('PRC001', 'Process updated: AOR with Status and Truck #, order schedule, truck orders (PO and SO transport), weekly stock report for the KPIs, swimlane flowchart', 'PRC001 design'); toast(t('PRC001 updated.')); }
    for (const [id, c] of Object.entries(S.data.categories || {})) if (!c.code && CAT_CODE[c.name]) await put('categories/' + id, { ...c, code: CAT_CODE[c.name] });
    const ok = await migrateFoundation(); await purgeLines(); S.migrated = ok !== false;
    if (ok !== false) { const seenUp = {}; for (const [id, f] of Object.entries(S.data.followups || {})) { if (!f.uploadId || S.data.uploads[f.uploadId]) continue; if (seenUp[f.uploadId] == null) { const g = await S.db.doc('uploads/' + f.uploadId).get(); seenUp[f.uploadId] = g.exists; } if (!seenUp[f.uploadId]) { await S.db.doc('followups/' + id).delete(); delete S.data.followups[id]; } } }
    if (ok !== false && !(S.data.settings || {}).migAll) { for (const id of ['PRC001R2__all_all', 'PRC001R3__all_Metallurgie']) { const g = await S.db.doc('plan/' + id).get(); const x = g.exists ? g.data() : null; if (x && !x.person) { await S.db.doc('plan/' + id).delete(); delete S.data.plan[id]; } } S.data.settings = { ...(S.data.settings || DEFAULTS), migAll: true }; await put('settings/app', S.data.settings); } await ensureDay(today());
  } catch (e) { console.error(e); }
  migrating = false; if (S.migrated == null) S.migrated = false;
}

/* ---------- upload previews for the AOR and the weekly KPI file ---------- */
function kpiPreview(u, r) {
  let k; try { k = L.parseKpiStock(u.table); } catch (e) { return `<div class="warnbox">${esc(e.message)}</div>`; }
  const code = catCode(u.cat); const bad = k.cats.filter(c => c !== code);
  return `<div class="pv"><h3>${esc(u.fileName)} · ${k.lines} ${t('items')} · ${k.agencies.length} ${t('stores')}</h3><p class="note">${esc(k.agencies.join(', '))}</p>
    ${bad.length ? `<div class="warnbox">${t('The file has the category codes')} ${esc(k.cats.join(', '))} ${t('but you chose')} ${esc(u.cat)} (${esc(code)}).</div>` : `<p class="okline">${ico('check', 16)} ${t('Category')} ${esc(u.cat || '')} (${esc(code)})</p>`}
    ${k.hasStatus ? `<p class="okline">${ico('check', 16)} ${k.excluded.size} ${t('items with status Supplier OOS are left out of the KPIs')}</p>` : `<div class="warnbox">${t('The file has no Status column. Only the AOR lines with status OOS during the week will be left out.')}</div>`}
    <p class="note">${t('Week')} ${L.isoWeek(u.date).week}. ${t('The KPIs are calculated when you save. Items left out: status Supplier OOS in this file, plus the AOR lines with status OOS during the week.')}</p>
    <button class="btn blue" data-act="uSave">${t('Calculate and save')}</button></div>`;
}

/* ---------- alert details ---------- */
async function alertDlg(id) {
  const a = S.data.alerts[id]; if (!a) return; const p = S.data.processes[a.processId] || { alerts: [] }; const def = (p.alerts || []).find(x => x.id === a.alertId) || {};
  const lp = L.localParts(new Date(a.at)); const cat = a.category || (String(a.details || '').includes(' · ') ? a.details.split(' · ')[0] : '');
  let items = '';
  const rule = ((p.rules || []).find(x => x.id === a.ruleId) || (p.rules || []).find(x => x.action === 'alert' && x.alertId === a.alertId));
  if (rule) {
    const r = reportsAll()[rule.reportId]; const up = (a.uploadId && S.data.uploads[a.uploadId]) || (r && uploadFor(r, a.date, a.location, cat));
    if (up) { let ls = []; try { ls = (await linesObjOf(up)).filter(o => L.matchConds(o, rule.when, r.tpl)).map(o => [o.item, o.store, o.qty, o.status, o.class, o.desc, o.supplier, o.truck, o.load, o.weight, o.pct]); } catch (e) {}
      S.alertLines = { name: `${a.alertId} ${a.location} ${cat} ${a.date}`, ls };
      items = `<div class="row" style="justify-content:space-between;align-items:center;margin-top:14px"><h4 style="margin:0">${ls.length} ${t('items')}</h4><button class="btn sm alt" data-act="aXlsx">${ico('upload')}${t('Download Excel')}</button></div>
      <div class="scroll" style="max-height:46vh;overflow:auto;margin-top:8px"><table><thead><tr><th>${t('Item code')}</th><th>${t('Description')}</th><th>${t('Class')}</th><th>${t('Supplier')}</th><th class="n">${t('% of Optimal')}</th></tr></thead><tbody>${ls.map(l => `<tr><td>${esc(l[0])}</td><td>${esc(l[5])}</td><td>${esc(l[4])}</td><td>${esc(l[6] || '')}</td><td class="n">${l[10] != null ? Math.round(l[10] * 100) + '%' : ''}</td></tr>`).join('')}</tbody></table></div>`; }
  }
  if (!items && def.kind === 'orders_late') {
    const fus = Object.values(S.data.followups || {}).filter(f => a.uploadId ? f.uploadId === a.uploadId : (f.date === a.date && f.store === a.location && (!cat || f.category === cat))).sort((x, y) => (x.label || '').localeCompare(y.label || ''));
    if (fus.length) {
      const head = ['Task', 'Store', 'Category', 'Truck #', 'Supplier', 'Person', 'Deadline', 'Number', 'Done at', 'State'];
      const rows = fus.map(f => { const v = f.value || {}; const st = fuState(f); return [f.title, f.store, f.category, (f.group || {}).truck || '', (f.group || {}).supplier || '', staffName(fuWho(f)) || f.role || '', f.due || '', v.no || '', v.at ? L.localParts(new Date(v.at)).time : '', (STATE[st] || {}).label || st]; });
      S.alertLines = { name: `${a.alertId} ${a.location} ${cat} ${a.date}`, head, rows };
      const open = fus.filter(f => !isClosedFu(f)).length;
      items = `<div class="row" style="justify-content:space-between;align-items:center;margin-top:14px"><h4 style="margin:0">${fus.length} ${t('follow up tasks')} · ${open} ${t('open')}</h4><button class="btn sm alt" data-act="aXlsx">${ico('upload')}${t('Download Excel')}</button></div>
      <div class="scroll" style="max-height:46vh;overflow:auto;margin-top:8px"><table><thead><tr><th>${t('Task')}</th><th>${t('Truck #')}</th><th>${t('Supplier')}</th><th>${t('Person')}</th><th>${t('Number')}</th><th>${t('State')}</th></tr></thead><tbody>${fus.map(f => `<tr><td>${esc(t(f.title))}</td><td>${esc((f.group || {}).truck || '')}</td><td>${esc((f.group || {}).supplier || '')}</td><td>${esc(staffName(fuWho(f)) || t(f.role || ''))}</td><td>${esc((f.value || {}).no || '')}</td><td>${stateChip(fuState(f))}</td></tr>`).join('')}</tbody></table></div>`;
    }
  }
  openDlg(`<div class="row" style="justify-content:space-between;align-items:flex-start"><div><span class="chip ${sevClass(a.severity)}">${esc(t(a.severity))}</span> <span class="chip ${a.status === 'open' ? 'c-r' : 'c-g'}">${esc(t(a.status === 'open' ? 'Open' : 'Closed'))}</span><h3 style="margin:8px 0 2px">${esc(a.text)}</h3><div class="note">${esc(a.alertId)} · ${esc(a.processId)} ${esc(a.processName || '')}</div></div></div>
    <div class="kv" style="margin-top:10px"><div>${t('Store')}</div><div>${esc(a.location || '·')}${cat ? ' · ' + esc(cat) : ''}</div><div>${t('Raised')}</div><div>${esc(fmtDate(lp.date))} ${esc(lp.time)}</div>
    <div>${t('Sent to')}</div><div>${alertWho(a)}</div><div>${t('Escalation')}</div><div>${a.escalated ? `${t('Escalated to')} ${esc(alertEscWho(a))}` : a.escalateAt ? `${esc(alertEscWho(a))} ${t('if still open on')} ${esc(fmtDate(L.localParts(new Date(a.escalateAt)).date))} ${esc(L.localParts(new Date(a.escalateAt)).time)}` : esc(a.escalateTo || '·')}</div>
    ${def.threshold ? `<div>${t('Rule')}</div><div>${esc(def.threshold)}</div>` : ''}${a.status !== 'open' ? `<div>${t('What was done')}</div><div>${esc(a.comment || '')}</div>` : ''}</div>
    ${items || (a.details ? `<p style="white-space:pre-wrap;margin-top:12px">${esc(a.details)}</p>` : '')}
    <div class="row" style="margin-top:16px;justify-content:flex-end"><button class="btn alt" data-act="closeDlg">${t('Back')}</button>${a.status === 'open' ? `<button class="btn blue" data-act="aClose" data-id="${esc(id)}">${t('Close the alert')}</button>` : ''}</div>`);
}
function alertXlsx() { const x = S.alertLines; if (!x) return; if (x.head) { const wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([x.head].concat(x.rows)), 'Lines'); XLSX.writeFile(wb, x.name.replace(/[^\w .-]/g, '') + '.xlsx'); return; } const aoa = [['Item Code', 'Description', 'Class', 'Supplier', 'Status', '% of Optimal']].concat(x.ls.map(l => [l[0], l[5], l[4], l[6] || '', l[3], l[10] != null ? Math.round(l[10] * 100) / 100 : ''])); const wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(aoa), 'Items'); XLSX.writeFile(wb, x.name.replace(/[^\w .-]/g, '') + '.xlsx'); }

/* ---------- delete one upload, reset all recorded data ---------- */
async function deleteUpload(id) {
  const u = S.data.uploads[id]; if (!u) return; const r = reportsAll()[u.reportId] || {};
  const ords = Object.entries(S.data.followups || {}).filter(([, o]) => o.uploadId === id); const withNo = ords.filter(([, o]) => o.value && o.value.no).length;
  const als = Object.entries(S.data.alerts || {}).filter(([aid, a]) => a.uploadId === id || (a.ruleId && a.processId === u.processId && a.date === u.date && a.location === u.location && (a.category || '') === (u.category || '')));
  const msg = `${u.reportId} · ${fmtDate(u.date)} · ${slotText(u.location, u.category)}. ${t('The report goes back to not uploaded.')}${ords.length ? ` ${ords.length} ${t('follow up tasks are deleted')}${withNo ? ` (${withNo} ${t('with numbers already typed')})` : ''}.` : ''}${als.length ? ` ${als.length} ${t('alerts are deleted')}.` : ''}${r.kind === 'kpi_stock' ? ' ' + t('The KPI week of this upload is deleted.') : ''}`;
  if (!(await confirmDlg(t('Delete the upload'), msg))) return;
  try {
    for (let i = 0; i < (u.parts || 1); i++) { try { await S.db.doc('uploadlines/' + id + (i ? '~' + i : '')).delete(); } catch (e) {} }
    for (const [oid] of ords) { await S.db.doc('followups/' + oid).delete(); delete S.data.followups[oid]; }
    for (const [aid] of als) await S.db.doc('alerts/' + aid).delete();
    if (r.kind === 'kpi_stock') { const iw = L.isoWeek(u.date);
      for (const [wid, w] of Object.entries(S.data.kpiweeks || {})) if (w.uploadId === id || (w.processId === u.processId && w.source !== 'history' && w.year === iw.year && w.week === iw.week && weekCat(w) === (u.category || weekCat(w)))) await deleteWeek(wid); }
    await S.db.doc('uploads/' + id).delete(); delete S.data.uploads[id];
    await logChange(u.processId, `Upload deleted by the manager: ${u.reportId} ${u.date} ${slotText(u.location, u.category)}`, 'Reset');
    if ($('#dlg').open) $('#dlg').close(); toast(t('Deleted')); render();
  } catch (e) { fail(e); }
}
async function resetAll() {
  const v = await ask(t('Delete all recorded data'), [{ name: 'w', label: t('Type DELETE to confirm'), required: true }], t('Delete')); if (!v || String(v.w).trim().toUpperCase() !== 'DELETE') return;
  const prog = $('#resetProg'); let n = 0;
  try {
    for (const c of ['uploads', 'uploadlines', 'orders', 'followups', 'days', 'taskx', 'alerts', 'outbox', 'kpidetail', 'kpiweeks', 'botruns', 'manualchecks']) {
      const snap = await S.db.collection(c).get();
      for (const d of snap.docs) { await S.db.doc(c + '/' + d.id).delete(); n++; if (prog && n % 10 === 0) prog.textContent = `${n}`; }
    }
    await logChange('', `All recorded data deleted by the manager (${n} records)`, 'Reset');
    toast(`${t('Deleted')}: ${n}`); render();
  } catch (e) { fail(e); }
}

/* ---------- KPI average per person and period ---------- */
function personAssign(u, depth) {
  depth = depth || 0; let a = planAll().filter(x => x.person === u.id && x.store && x.category).map(x => ({ store: x.store, cat: x.category }));
  if (!a.length && roleMatch(u, 'Procurement & Logistics Coordinator')) { const ls = u.locations && u.locations.length ? u.locations : agencyList(); const cs = userCats(u).length ? userCats(u) : categoryList(); ls.forEach(l => cs.forEach(c => a.push({ store: l, cat: c }))); }
  if (!a.length && depth < 3) usersArr().filter(x => x.reportsTo === u.id && x.active !== false).forEach(x => personAssign(x, depth + 1).forEach(y => a.push(y)));
  const m = new Map(); a.forEach(x => m.set(x.store + '|' + x.cat, x)); return [...m.values()].sort((x, y) => (x.cat + x.store).localeCompare(y.cat + y.store));
}
function personKpi(p, u, from, to) {
  const as = personAssign(u); const key = new Set(as.map(x => x.store + '|' + x.cat)); const classes = Object.keys((p.kpiCalc || {}).classKpi || {}).sort();
  const weeks = Object.values(S.data.kpiweeks).filter(w => w.processId === p.id && w.source !== 'history' && w.date >= from && w.date <= to).sort((a, b) => a.key.localeCompare(b.key));
  const cats = [...new Set(as.map(x => x.cat))]; const sum = {}; const byStore = {};
  weeks.forEach(w => { const c = weekCat(w); if (!cats.includes(c)) return; const wk = {};
    w.rows.forEach(r => { if (!key.has(r.agency + '|' + c)) return; const k = wk[r.cls] = wk[r.cls] || { i: 0, t: 0 }; k.i += r.inRange; k.t += r.total;
      const bs = byStore[r.agency + '|' + c] = byStore[r.agency + '|' + c] || { store: r.agency, cat: c, cls: {}, over: { o: 0, t: 0 }, weeks: new Set() }; const z = bs.cls[r.cls] = bs.cls[r.cls] || { i: 0, t: 0, rates: [] }; z.i += r.inRange; z.t += r.total; if (r.total) z.rates.push(r.inRange / r.total); bs.weeks.add(w.week); });
    const ov = { o: 0, t: 0 }; (w.k4 || []).forEach(k => { if (!key.has(k.agency + '|' + c)) return; ov.o += k.over; ov.t += k.total; const bs = byStore[k.agency + '|' + c]; if (bs) { bs.over.o += k.over; bs.over.t += k.total; } });
    const sc = sum[c] = sum[c] || { cls: {}, over: [], weeks: [] }; sc.weeks.push(w.week);
    classes.forEach(cl => { if (wk[cl] && wk[cl].t) (sc.cls[cl] = sc.cls[cl] || []).push(wk[cl].i / wk[cl].t); }); if (ov.t) sc.over.push(ov.o / ov.t); });
  const avg = a => a && a.length ? a.reduce((x, y) => x + y, 0) / a.length : null;
  const summary = cats.map(c => { const sc = sum[c] || { cls: {}, over: [], weeks: [] }; const o = { cat: c, weeks: sc.weeks.length }; classes.forEach(cl => { o[cl] = avg(sc.cls[cl]); }); o.over = avg(sc.over); return o; });
  const stores = Object.values(byStore).map(b => { const o = { store: b.store, cat: b.cat, weeks: b.weeks.size }; classes.forEach(cl => { o[cl] = b.cls[cl] ? avg(b.cls[cl].rates) : null; }); o.over = b.over.t ? b.over.o / b.over.t : null; return o; }).sort((a, b) => (a.cat + a.store).localeCompare(b.cat + b.store));
  // tasks of the person in the period: on time and right first time
  let exp = 0, ok = 0, late = 0, miss = 0, appr = 0, rft = 0; const st = settings();
  const since = [(u.createdAt || '').slice(0, 10), (S.data.settings && S.data.settings.goLive) || ''].filter(Boolean).sort().pop() || '';
  const fus = { n: 0, ok: 0 };
  for (let d = from; d <= to && d <= today(); d = L.addDays(d, 1)) { if ((st.holidays || []).includes(d) || (since && d < since)) continue;
    allTasks(d).filter(tk => tk.date === d && holds(tk, u) && tk.state !== 'cancelled').forEach(tk => {
      if (['todo'].includes(tk.state) && d === today()) return; exp++;
      if (['done', 'late_done', 'waiting', 'returned'].includes(tk.state)) { if (tk.onTime) ok++; else late++; } else miss++;
      if (tk.approval && ['done', 'late_done'].includes(tk.state)) { appr++; if (!tk.returns) rft++; }
      if (tk.kind === 'followup') { fus.n++; if (tk.state === 'done') fus.ok++; } }); }
  return { as, weeks, classes, summary, stores, rep: { exp, ok, late, miss }, rft: { n: appr, ok: rft }, orders: fus };
}
function np_before(due) { const np = nowParts(); return !!due && np.time <= due; }
function personKpiCard(p) {
  if (!p.kpiCalc) return ''; const sel = S.kpiPer = S.kpiPer || {}; const sc = scopeIds(); const us = usersArr().filter(x => x.active !== false && personAssign(x).length && (fullView() || sc.has(x.id)));
  const u = us.find(x => x.id === sel.u) || us[0]; const to = sel.to || today(); const from = sel.from || (to.slice(0, 8) + '01');
  const head = `<div class="card" id="kpPer" style="margin-top:26px"><div class="row" style="justify-content:space-between;align-items:flex-end"><div><h2 style="margin:0">${t('Average by person')}</h2><p class="note" style="margin:4px 0 0">${t('Average of the weekly KPIs over the period, for the stores and categories the person is in charge of in the order schedule.')}</p></div>
    <div class="row"><label class="f">${t('Person')}<select id="kpU">${us.map(x => `<option value="${esc(x.id)}" ${u && x.id === u.id ? 'selected' : ''}>${esc(x.name)}</option>`).join('')}</select></label><label class="f">${t('From')}<input type="date" id="kpFrom" value="${from}"></label><label class="f">${t('To')}<input type="date" id="kpTo" value="${to}"></label><button class="btn blue" data-act="kpPer">${t('Show')}</button>${u ? `<button class="btn alt" data-act="kpXlsx">${ico('upload')}${t('Excel')}</button>` : ''}</div></div>`;
  if (!u) return head + `<p class="note" style="margin-top:12px">${t('No person is in charge of a store and category yet. Set the coordinators in the Order schedule.')}</p></div>`;
  const R = personKpi(p, u, from, to); S.kpiPerLast = { p, u, from, to, R };
  const kd = cl => kpiDef(p, cl);
  const cell = (k, v) => { const b = v == null ? '' : L.band(k, v); return `<td class="n ${b ? 'c-' + b : ''}">${v == null ? '·' : pct(v)}</td>`; };
  const ovK = p.kpis.find(k => k.id === p.kpiCalc.overKpi);
  const tbl = (rows, first) => `<div class="scroll tbl" style="margin-top:10px"><table><thead><tr>${first.map(f => `<th>${t(f)}</th>`).join('')}${R.classes.map(cl => `<th class="n">${t('Class')} ${cl}<div class="note">${esc((kd(cl) || {}).id || '')}</div></th>`).join('')}<th class="n">${t('Overstock')}<div class="note">${esc(p.kpiCalc.overKpi || '')}</div></th><th class="n">${t('Weeks')}</th></tr></thead><tbody>
    ${rows.map(r => `<tr>${first.map(f => `<td>${f === 'Category' ? `<b>${esc(r.cat)}</b>` : esc(r.store)}</td>`).join('')}${R.classes.map(cl => cell(kd(cl), r[cl])).join('')}${cell(ovK, r.over)}<td class="n">${r.weeks}</td></tr>`).join('')}</tbody></table></div>`;
  return head + `<div class="grid g4" style="margin-top:14px">
      <div class="card stat"><div class="ic">${ico('users')}</div><div><b style="font-size:18px">${esc(u.name)}</b><span>${esc(u.role || '')} · ${R.as.length} ${t('store and category lines')}</span></div></div>
      <div class="card stat"><div class="ic">${ico('kpi')}</div><div><b>${R.weeks.length}</b><span>${t('KPI weeks in the period')}</span></div></div>
      <div class="card stat ${R.rep.exp && R.rep.ok === R.rep.exp ? 'ok' : R.rep.miss ? 'warn' : ''}"><div class="ic">${ico('reports')}</div><div><b>${R.rep.exp ? pct(R.rep.ok / R.rep.exp) : '·'}</b><span>${t('Tasks on time')} (${R.rep.ok}/${R.rep.exp}, ${R.rep.late} ${t('late')}, ${R.rep.miss} ${t('missing')})</span></div></div>
      <div class="card stat"><div class="ic">${ico('check')}</div><div><b>${R.rft.n ? pct(R.rft.ok / R.rft.n) : '·'}</b><span>${t('Right first time')} (${R.rft.ok}/${R.rft.n}) · ${t('Follow ups on time')} ${R.orders.ok}/${R.orders.n}</span></div></div></div>
    <h3 style="margin-top:16px">${t('By category')} · ${esc(fmtDate(from))} ${t('to')} ${esc(fmtDate(to))}</h3>${tbl(R.summary, ['Category'])}
    <h3 style="margin-top:16px">${t('By store')}</h3>${R.stores.length ? tbl(R.stores, ['Category', 'Store']) : `<p class="note">${t('No KPI week in the period for these stores and categories.')}</p>`}
    <p class="note">${t('Each week, the KPI is calculated on all the items of the stores of the person, then the weeks are averaged.')}</p></div>`;
}
function personKpiXlsx() {
  const x = S.kpiPerLast; if (!x) return; const { p, u, from, to, R } = x; const cl = R.classes; const f = v => v == null ? '' : Math.round(v * 1000) / 1000;
  const wb = XLSX.utils.book_new();
  const s1 = [[`KPI average: ${u.name} (${u.role || ''})`], [`Period ${fmtDate(from)} to ${fmtDate(to)}`, `${R.weeks.length} weeks`], [], ['Category'].concat(cl.map(c => 'Class ' + c), ['Overstock', 'Weeks'])].concat(R.summary.map(r => [r.cat].concat(cl.map(c => f(r[c])), [f(r.over), r.weeks])));
  s1.push([], ['Reports expected', R.rep.exp], ['On time', R.rep.ok], ['Late', R.rep.late], ['Missing', R.rep.miss], ['Follow ups', R.orders.n], ['Follow ups on time', R.orders.ok], ['Approved tasks', R.rft.n], ['Right first time', R.rft.ok]);
  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(s1), 'Summary');
  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([['Category', 'Store'].concat(cl.map(c => 'Class ' + c), ['Overstock', 'Weeks'])].concat(R.stores.map(r => [r.cat, r.store].concat(cl.map(c => f(r[c])), [f(r.over), r.weeks])))), 'By store');
  XLSX.writeFile(wb, `KPI ${u.name} ${from} to ${to}.xlsx`.replace(/[^\w .-]/g, ''));
}

async function deleteWeek(wid) {
  const w = S.data.kpiweeks[wid]; if (!w) return;
  for (const ag of [...new Set((w.rows || []).map(x => x.agency))]) { try { await S.db.doc(`kpidetail/${w.processId}_${w.key}_${slug(ag)}`).delete(); } catch (e) {} }
  await S.db.doc('kpiweeks/' + wid).delete(); delete S.data.kpiweeks[wid];
}
async function deleteWeekAsk(wid) {
  const w = S.data.kpiweeks[wid]; if (!w) return;
  if (!(await confirmDlg(t('Delete this KPI week'), `${w.processId} · ${weekCat(w)} · ${t('Week')} ${w.week} ${w.year}. ${t('The week disappears from the dashboard, the KPI page and the averages. Upload the weekly report again to recalculate it.')}`))) return;
  try { const up = w.uploadId && S.data.uploads[w.uploadId]; await deleteWeek(wid); if (up) { await S.db.doc('uploads/' + w.uploadId).delete(); for (let i = 0; i < (up.parts || 1); i++) { try { await S.db.doc('uploadlines/' + w.uploadId + (i ? '~' + i : '')).delete(); } catch (e) {} } }
    await logChange(w.processId, `KPI week deleted by the manager: ${weekCat(w)} week ${w.week} ${w.year}`, 'Reset'); S.kpiSel.w = null; toast(t('Deleted')); render(); } catch (e) { fail(e); }
}

/* ---------- access: each person sees his own work, a manager sees his team ---------- */
const fullView = () => S.admin && !S.viewAs;
function scopeIds() { const me = myStaff(); const out = new Set(); if (!me) return out; out.add(me.id); let grow = true; while (grow) { grow = false; usersArr().forEach(u => { if (u.reportsTo && out.has(u.reportsTo) && !out.has(u.id)) { out.add(u.id); grow = true; } }); } return out; }
const scopeUsers = () => { const sc = scopeIds(); return usersArr().filter(u => sc.has(u.id)); };
const prepares = (u, r) => roleMatch(u, r.preparedBy) || planFor(r.id).some(x => x.person === u.id);
const uniqSlots = ls => { const m = new Map(); ls.forEach(s => m.set(s.loc + '|' + s.cat, s)); return [...m.values()]; };
const isManager = () => { const me = myStaff(); return !!me && usersArr().some(u => u.reportsTo === me.id); };
function storesOf(u) { const fromPlan = planAll().filter(x => [x.person, x.reviewer].concat(Object.values(x.people || {})).includes(u.id)).map(x => x.store).filter(Boolean); return new Set(fromPlan.concat(u.locations && u.locations.length ? u.locations : agencyList())); }
function inScopeAlert(a) { return scopeUsers().some(u => alertFor(a, u) || (Array.isArray(a.escTo) && a.escTo.includes(u.id))); }
function inScopeUpload(h) { const r = reportsAll()[h.reportId]; if (!r) return false; return scopeUsers().some(u => prepares(u, r) && (!h.location || (slotsOf(r, u).length ? slotsOf(r, u) : freeSlots(r, u)).some(s => s.loc === h.location && (!h.category || !s.cat || s.cat === h.category)))); }
function canSee(v) {
  if (fullView()) return true; const me = myStaff(); if (!me) return v === 'home';
  if (['users', 'master', 'admin'].includes(v)) return false;
  if (v === 'bots') return isManager();
  return true;
}
function accessGate(v, rest) {
  if (fullView() || !S.ready) return null;
  const me = myStaff();
  if (!me) return loginView();
  if (!canSee(v === 'p' ? 'chain' : v === 'u' ? 'org' : v)) return `<div class="empty">${t('This page is for the manager only.')} <a href="#home">${t('Back to my day')}</a></div>`;
  if (v === 'u' && rest && !scopeIds().has(rest)) return `<div class="empty">${t('You can open your own page and the pages of your team.')} <a href="#u-${esc(me.id)}">${t('My page')}</a></div>`;
  return null;
}
function viewMyHome() {
  const me = myStaff(); const d = today(); const ts = tasksOf(me, d); const late = ts.filter(x => x.state === 'late').length; const done = ts.filter(x => x.state === 'done' || x.state === 'late_done').length;
  const team = scopeUsers().filter(u => u.id !== me.id); const al = Object.entries(S.data.alerts).map(([id, a]) => ({ id, ...a })).filter(a => a.status === 'open' && inScopeAlert(a));
  const hr = +nowParts().time.slice(0, 2); const hello = hr < 12 ? t('Good morning') : hr < 17 ? t('Good afternoon') : t('Good evening');
  return `<div class="pagehead"><div><h1>${hello}, ${esc(String(me.name || '').split(' ')[0])}</h1><p>${esc(me.role || '')} · ${esc(fmtDate(d))}</p></div><a class="btn alt" href="#u-${esc(me.id)}">${t('My page')}</a></div>
  <div class="grid g4" style="margin-bottom:18px"><div class="card stat"><div class="ic">${ico('tasks')}</div><div><b>${ts.length}</b><span>${t('Tasks today')}</span></div></div>
    <div class="card stat ok"><div class="ic">${ico('check')}</div><div><b>${done}</b><span>${t('done')}</span></div></div>
    <div class="card stat ${late ? 'warn' : ''}"><div class="ic">${ico('alerts')}</div><div><b>${late}</b><span>${t('Late')}</span></div></div>
    <div class="card stat"><div class="ic">${ico('alerts')}</div><div><b>${al.length}</b><span>${t('Open alerts')}</span></div></div></div>
  ${S.uid && !S.viewAs && pwOwner(me.id) === 'manager' ? `<div class="card info" style="margin-bottom:16px"><div class="row" style="justify-content:space-between;align-items:center"><span>${t('You are using the password given by the manager. You can choose your own password.')}</span><button class="btn sm blue" data-act="pwChange">${t('Change my password')}</button></div></div>` : ''}
  <div class="card"><h2>${t('My tasks today')}</h2>${taskList(ts)}</div>
  ${team.length ? `<div class="card" style="margin-top:16px"><h2>${t('My team today')}</h2><div class="scroll tbl"><table><thead><tr><th>${t('Person')}</th><th class="n">${t('Tasks')}</th><th class="n">${t('done')}</th><th class="n">${t('Late')}</th><th></th></tr></thead><tbody>${team.map(u => { const x = tasksOf(u, d); return `<tr><td><b>${esc(u.name)}</b><div class="note">${esc(u.role || '')}</div></td><td class="n">${x.length}</td><td class="n">${x.filter(y => y.state === 'done' || y.state === 'late_done').length}</td><td class="n">${x.filter(y => y.state === 'late').length}</td><td><a href="#tasks" data-act="tkUser" data-id="${esc(u.id)}">${t('Open')}</a></td></tr>`; }).join('')}</tbody></table></div></div>` : ''}`;
}

/* ---------- username and password sign in ---------- */
const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
async function pwHash(pw, salt, iter) { const enc = new TextEncoder(); const key = await crypto.subtle.importKey('raw', enc.encode(pw), 'PBKDF2', false, ['deriveBits']); return hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: enc.encode(salt), iterations: iter, hash: 'SHA-256' }, key, 256)); }
async function pwMake(pw) { const salt = hex(crypto.getRandomValues(new Uint8Array(16))); const iter = 150000; return { salt, iter, hash: await pwHash(pw, salt, iter), setAt: new Date().toISOString() }; }
let loginFails = 0;
function loginView() {
  if (window.__srv) { if (!S.loaded.has('links') || !S.loaded.has('staff')) return `<div class="empty">${t('Loading')}…</div>`; setTimeout(() => window.__srv.logout(), 10); return ''; }
  setTimeout(() => { const f = $('#loginF'); if (!f || f.dataset.on) return; f.dataset.on = '1'; f.onsubmit = async e => { e.preventDefault(); const err = $('#loginErr');
    if (loginFails >= 5) { err.textContent = t('Too many tries. Close the app and try again later.'); return; }
    const un = String(f.elements.namedItem('un').value || '').trim().toLowerCase(); const pw = String(f.elements.namedItem('pw').value || '');
    const hit = Object.entries(S.data.staff).find(([, s]) => String(s.username || '').toLowerCase() === un && s.active !== false);
    let ok = false; const cur = hit && currentPw(hit[0]); if (cur) { try { ok = (await pwHash(pw, cur.salt, cur.iter)) === cur.hash; } catch (x) { console.error(x); } }
    if (!ok) { loginFails++; err.textContent = t('Wrong username or password.'); return; }
    if (!S.uid) { err.textContent = t('Sign in to Claude first.'); return; }
    try { const old = S.data.links[S.uid] || {}; const doc = { staffId: hit[0], at: new Date().toISOString(), account: (S.me && (S.me.email || S.me.name)) || '', out: false }; if (old.pw && old.staffId === hit[0]) doc.pw = old.pw; await put('links/' + S.uid, doc); S.data.links[S.uid] = doc; location.hash = '#home'; render(); } catch (x) { fail(x); } }; }, 50);
  return `<div class="login"><div class="card"><img src="logo.png" alt="Sonecomx" style="height:46px;display:block;margin:0 auto 10px"><h2 style="text-align:center">${t('Sign in')}</h2><p class="note" style="text-align:center">${t('Use the username and password given by the supply chain manager.')}</p>
    <form id="loginF" class="form" style="grid-template-columns:1fr"><label class="f">${t('Username')}<input name="un" autocomplete="username" required></label><label class="f">${t('Password')}<input name="pw" type="password" autocomplete="current-password" required></label>
    <p class="note" id="loginErr" style="color:var(--red);min-height:1em;margin:0"></p><button class="btn blue" style="justify-content:center">${t('Sign in')}</button></form></div></div>`;
}

function signInCell(u) {
  const ls = Object.entries(S.data.links || {}).filter(([, l]) => l.staffId === u.id && !l.out); const ow = pwOwner(u.id);
  return `${ow === 'own' ? `<span class="chip c-g">${t('Own password')}</span>` : ow === 'manager' ? `<span class="chip c-b">${t('Password from manager')}</span>` : `<span class="chip c-a">${t('No password')}</span>`}${ls.map(([uid, l]) => `<div class="note" style="margin-top:4px">${esc(l.account || t('Claude account'))} · ${esc(l.at ? fmtDate(l.at.slice(0, 10)) : '')}${S.admin ? ` <a href="#" data-act="unlink" data-id="${esc(uid)}">${t('Sign out')}</a>` : ''}</div>`).join('')}`;
}

/* the latest password wins: the one set by the manager in Users, or the one the person chose himself */
function currentPw(staffId) {
  const s = S.data.staff[staffId] || {}; let best = s.pw ? { ...s.pw, by: 'manager' } : null;
  Object.values(S.data.links || {}).forEach(l => { if (l.staffId === staffId && l.pw && (!best || (l.pw.setAt || '') > (best.setAt || ''))) best = { ...l.pw, by: 'own' }; });
  return best;
}
const pwOwner = id => { const c = currentPw(id); return c ? c.by : ''; };
function pwChangeDlg() {
  const me = myStaff(); if (!me || !S.uid) return;
  openDlg(`<h3>${t('Change my password')}</h3><form id="pwF" class="form" style="grid-template-columns:1fr">
    <label class="f">${t('Current password')}<input name="o" type="password" autocomplete="current-password" required></label>
    <label class="f">${t('New password')}<input name="n" type="password" autocomplete="new-password" required></label>
    <label class="f">${t('New password again')}<input name="n2" type="password" autocomplete="new-password" required></label>
    <p class="note" id="pwErr" style="color:var(--red);margin:0"></p>
    <div class="row"><button class="btn blue">${t('Save')}</button><button type="button" class="btn alt" data-act="closeDlg">${t('Cancel')}</button></div></form>`);
  $('#pwF').onsubmit = async e => { e.preventDefault(); const f = e.target; const v = k => String(f.elements.namedItem(k).value || ''); const err = $('#pwErr');
    if (window.__srv) { if (v('n') !== v('n2')) { err.textContent = t('The two new passwords are not the same.'); return; } try { await window.__srv.changePassword(v('o'), v('n')); $('#dlg').close(); toast(t('Your password is changed.')); render(); } catch (x) { err.textContent = t(x.message); } return; }
    const cur = currentPw(me.id); if (!cur || (await pwHash(v('o'), cur.salt, cur.iter)) !== cur.hash) { err.textContent = t('The current password is wrong.'); return; }
    if (v('n').length < 6) { err.textContent = t('The password needs at least 6 characters.'); return; }
    if (v('n') !== v('n2')) { err.textContent = t('The two new passwords are not the same.'); return; }
    try { const l = { ...(S.data.links[S.uid] || { staffId: me.id }), pw: await pwMake(v('n')) }; await put('links/' + S.uid, l); S.data.links[S.uid] = l; $('#dlg').close(); toast(t('Your password is changed.')); render(); } catch (x) { fail(x); } };
}

/* ======================================================================
   FOUNDATION: plan, saved tasks, approvals, templates, rules, follow ups
   ====================================================================== */
const DAYS = [[1, 'Mon'], [2, 'Tue'], [3, 'Wed'], [4, 'Thu'], [5, 'Fri'], [6, 'Sat']];
const wdOf = d => new Date(d + 'T12:00:00Z').getUTCDay();
const CAT_CODE = { Metallurgie: 'M', Electromenager: 'E', Alimentaire: 'A', Quincaillerie: 'Q' };
const catCode = n => ((Object.values(S.data.categories || {}).find(c => c.name === n) || {}).code) || CAT_CODE[n] || String(n || '').slice(0, 1).toUpperCase();
function whMap() { const m = {}; const ws = Object.values(S.data.warehouses || {}); (ws.length ? ws.map(w => [w.code, w.agency]) : SON_LISTS.warehouses.map(w => [w[0], w[2]])).forEach(([c, a]) => { m[String(c).toUpperCase()] = a; }); return m; }
const staffName = id => (S.data.staff[id] || {}).name || '';
const round2 = v => Math.round((v || 0) * 100) / 100;
const daysText = ds => DAYS.filter(d => (ds || []).includes(d[0])).map(d => t(d[1])).join(' ');
const isLate = (date, due) => { const np = nowParts(); return date < np.date || (date === np.date && !!due && np.time > due); };
const csv = v => String(v || '').split(',').map(x => x.trim()).filter(Boolean);
const STATE = { todo: ['', 'To do'], late: ['c-r', 'Late'], waiting: ['c-b', 'Waiting for approval'], returned: ['c-a', 'Returned'], done: ['c-g', 'Done on time'], late_done: ['c-a', 'Done late'], cancelled: ['', 'Cancelled'] };
const stateChip = s => `<span class="chip ${(STATE[s] || STATE.todo)[0]}">${esc(t((STATE[s] || STATE.todo)[1]))}</span>`;
const isClosed = s => s === 'done' || s === 'late_done';
async function mailTo(key, to, subject, body, meta) {
  if (meta && meta.test) { to = settings().adminEmail ? [settings().adminEmail] : []; subject = '[TEST] ' + subject; }
  try { await put('outbox/' + key.replace(/[^A-Za-z0-9_.:@+~-]/g, '_').slice(0, 180), { to: to || [], roles: [], location: '', subject, body, status: settings().emailOn ? 'pending' : 'off', createdAt: new Date().toISOString(), ...(meta || {}) }); } catch (e) { fail(e); }
}

/* ---------- plan ---------- */
const planAll = () => Object.entries(S.data.plan || {}).map(([id, x]) => ({ id, ...x }));
const planRows = () => planAll().filter(x => x.active !== false);
const planFor = rid => planRows().filter(x => x.reportId === rid);
const aorReport = () => Object.values(reportsAll()).find(r => r.tpl && (r.tpl.scope || {}).store && (r.tpl.scope || {}).category && S.data.processes[r.processId] && ['active', 'test'].includes(pmode(S.data.processes[r.processId])));
function ruleKeys(rid) { const p = S.data.processes[(reportsAll()[rid] || {}).processId]; const out = { people: {}, times: {} }; ((p && p.rules) || []).filter(x => x.reportId === rid && x.action === 'task').forEach(x => { if (x.assignKey) out.people[x.assignKey] = x.assignLabel || x.assignKey; if (x.dueKey) out.times[x.dueKey] = x.dueLabel || x.dueKey; }); return out; }
const inUserScope = (u, store, cat) => (!store || !u.locations || !u.locations.length || u.locations.includes(store)) && (!cat || !userCats(u).length || userCats(u).includes(cat));

/* slots: one expected upload of a report (store, category) on a date; from the plan when it has lines */
function slotsOf(r, u, date) {
  const pl = planFor(r.id);
  return pl.filter(x => (!date || (x.days || []).includes(wdOf(date))) && (!u || x.person === u.id))
    .sort((a, b) => (a.due || '').localeCompare(b.due || '') || (a.store || '').localeCompare(b.store || '') || (a.category || '').localeCompare(b.category || ''))
    .map(x => ({ loc: x.store || '', cat: x.category || '', due: x.due || r.dueTime, days: x.days || [], pid: x.id, person: x.person || '', reviewer: x.reviewer || '', approval: x.approval != null ? !!x.approval : !!(r.tpl && r.tpl.approval) }));
}
/* stores and categories a person may upload for when the report has no plan line yet (upload form only, never a task) */
function freeSlots(r, u) {
  const st = settings(); const cats = categoryList(); const allCats = cats.length ? cats : [''];
  const mk = (locs, cs) => { const out = []; locs.forEach(l => cs.forEach(c => out.push({ loc: l, cat: c, approval: !!(r.tpl && r.tpl.approval) }))); return out; };
  const locsOf = x => r.perLocation ? ((x && x.locations && x.locations.length) ? x.locations.filter(l => st.locations.includes(l)) : st.locations) : [''];
  const catsOf = x => perCat(r) ? ((x && userCats(x).length) ? userCats(x).filter(c => cats.includes(c)) : allCats) : [''];
  if (u) return mk(locsOf(u), catsOf(u));
  if (!perCat(r)) return mk(locsOf(null), ['']);
  const users = usersArr().filter(x => x.active !== false && roleMatch(x, r.preparedBy));
  if (!users.length) return mk(locsOf(null), allCats);
  const seen = new Map(); users.forEach(x => mk(locsOf(x), catsOf(x)).forEach(s => seen.set(s.loc + '|' + s.cat, s)));
  return [...seen.values()];
}

/* ---------- saved tasks: day snapshot + changes ---------- */
function buildDay(date) {
  const st = settings(); const out = []; if ((st.holidays || []).includes(date)) return out;
  activeProcs().forEach(p => p.reports.forEach(r0 => { const r = { ...r0, processId: p.id }; if (!L.isDue(r, date, st.workdays)) return;
    slotsOf(r, null, date).forEach(sl => {
      const as = sl.person && S.data.staff[sl.person] ? [sl.person] : [];
      out.push({ id: `${r.id}|${sl.loc}|${sl.cat}`, kind: 'report', processId: p.id, reportId: r.id, title: r.name, store: sl.loc, category: sl.cat, due: sl.due || r.dueTime || '', assignees: as, role: r.preparedBy, reviewer: sl.reviewer || '', reviewerRole: r.reviewedBy || '', approval: !!sl.approval, planId: sl.pid || '' });
    }); }));
  return out;
}
const dayDoc = d => S.data.days[d];
const dayTasks = d => (dayDoc(d) && dayDoc(d).tasks) || buildDay(d);
const xid = (d, id) => `${d}__${slug(id)}`;
const taskX = (d, id) => S.data.taskx[xid(d, id)] || {};
let ensuring = false;
async function ensureDay(d) {
  if (!['plan', 'days', 'uploads', 'taskx', 'followups'].every(k => S.loaded.has(k))) { if (S.ready && !S.loadingDay) { S.loadingDay = true; await ensureLoaded(['plan', 'days', 'uploads', 'taskx', 'followups'], 3000); S.loadingDay = false; } }
  if (!S.ready || !S.canWrite || ensuring || !S.uid) return; if (d > today()) return; if (!['plan', 'days', 'uploads'].every(k => S.loaded.has(k))) return; if (S.admin ? !S.migrated : ((S.data.processes.PRC001 || { v: 9 }).v || 0) < 4) return; ensuring = true;
  try { const built = buildDay(d); const cur = dayDoc(d);
    if (!cur) { if (built.length) { const doc = { date: d, createdAt: new Date().toISOString(), tasks: built }; await put('days/' + d, doc); S.data.days[d] = doc; } }
    else if (S.admin) { let changed = false; const byId = new Map(built.map(x => [x.id, x]));
      const kept = cur.tasks.filter(x => { if (byId.has(x.id) || x.kind !== 'report') return true; const r = reportsAll()[x.reportId]; const keep = (r && uploadFor(r, d, x.store, x.category)) || S.data.taskx[xid(d, x.id)]; if (!keep) changed = true; return !!keep; });
      const tasks = kept.map(x => { const nb = byId.get(x.id); if (!nb || x.kind !== 'report') return x; const r = reportsAll()[x.reportId]; if (r && uploadFor(r, d, x.store, x.category)) return x; const keys = ['due', 'approval', 'reviewer', 'assignees', 'planId']; if (keys.some(k => JSON.stringify(x[k]) !== JSON.stringify(nb[k]))) { changed = true; return { ...x, ...Object.fromEntries(keys.map(k => [k, nb[k]])) }; } return x; });
      const have = new Set(tasks.map(x => x.id)); const add = built.filter(x => !have.has(x.id)); if (add.length || changed) { const doc = { ...cur, tasks: tasks.concat(add) }; await put('days/' + d, doc); S.data.days[d] = doc; } }
  } catch (e) { console.error(e); } ensuring = false;
}
function reportTaskState(tk, d) {
  const x = taskX(d, tk.id); if (x.cancelled) return { state: 'cancelled', x };
  const r = reportsAll()[tk.reportId]; const up = r && uploadFor(r, d, tk.store, tk.category);
  if (!up) return { state: isLate(d, tk.due) ? 'late' : 'todo', x };
  const ap = up.approval; const onTime = up.firstOnTime != null ? up.firstOnTime : up.onTime;
  if (tk.approval && ap) { if (ap.status === 'waiting') return { state: 'waiting', up, x, onTime }; if (ap.status === 'returned') return { state: 'returned', up, x, onTime }; }
  return { state: onTime ? 'done' : 'late_done', up, x, onTime };
}
function fuState(f) {
  if (f.cancelled) return 'cancelled';
  if (f.value && f.value.no) { if (f.approval && (!f.ap || f.ap.status === 'waiting')) return 'waiting'; if (f.ap && f.ap.status === 'returned') return 'returned'; return f.value.onTime ? 'done' : 'late_done'; }
  return isLate(f.date, f.due) ? 'late' : 'todo';
}
function oneoffState(o) {
  if (o.cancelled) return 'cancelled';
  if (o.done) { if (o.approval && (!o.ap || o.ap.status === 'waiting')) return 'waiting'; if (o.ap && o.ap.status === 'returned') return 'returned'; return o.done.onTime ? 'done' : 'late_done'; }
  return isLate(o.date, o.due) ? 'late' : 'todo';
}
/* every task of a date, with its state and who holds it */
function allTasks(d) {
  const out = [];
  dayTasks(d).forEach(tk => { const s = reportTaskState(tk, d); const who = s.x.reassignedTo ? [s.x.reassignedTo] : tk.assignees;
    out.push({ ...tk, date: d, state: s.state, up: s.up, x: s.x, holders: who, onTime: s.onTime, returns: (s.up && s.up.returns) || 0,
      act: `data-act="goUpload" data-r="${esc(tk.reportId)}" data-loc="${esc(tk.store)}" data-cat="${esc(tk.category || '')}" data-d="${d}"` }); });
  Object.entries(S.data.followups || {}).forEach(([id, f]) => { if (!(f.date === d || (d === today() && f.date < d && !['done', 'late_done', 'cancelled'].includes(fuState(f))))) return;
    const st = fuState(f); out.push({ id, kind: 'followup', fu: f, processId: f.processId, reportId: f.reportId, title: f.title, store: f.store, category: f.category, where: f.label, date: f.date, due: f.due, state: st, holders: fuWho(f) ? [fuWho(f)] : [], role: f.role, reviewer: f.reviewer || '', reviewerRole: f.reviewerRole || '', approval: !!f.approval, onTime: f.value ? f.value.onTime : null, returns: f.returns || 0, act: `data-act="goOrders" data-d="${f.date}" data-s="${esc(f.store)}"` }); });
  Object.entries(S.data.taskx || {}).forEach(([id, o]) => { if (o.kind !== 'oneoff') return; if (!(o.date === d || (d === today() && o.date < d && !['done', 'late_done', 'cancelled'].includes(oneoffState(o))))) return;
    out.push({ id, kind: 'oneoff', oo: o, processId: o.processId || '', title: o.title, store: o.store || '', category: o.category || '', date: o.date, due: o.due, state: oneoffState(o), holders: [o.reassignedTo || o.person], reviewer: o.reviewer || '', reviewerRole: '', approval: !!o.approval, onTime: o.done ? o.done.onTime : null, returns: o.returns || 0, act: `data-act="ooOpen" data-id="${esc(id)}"` }); });
  return out;
}
const holds = (tk, u) => (tk.holders || []).includes(u.id);
function reviews(tk, u) { if (!tk.approval) return false; if (tk.reviewer) return tk.reviewer === u.id; return !!tk.reviewerRole && roleMatch(u, tk.reviewerRole) && inUserScope(u, tk.store, tk.category); }
function tasksOf(u, d) {
  const ts = allTasks(d).filter(tk => holds(tk, u)).map(tk => ({ ...tk, where: tk.where || [tk.store, tk.category].filter(Boolean).join(' · ') }));
  allTasks(d).filter(tk => tk.state === 'waiting' && reviews(tk, u)).forEach(tk => ts.push({ ...tk, kind: 'approve', title: `${t('Approve')}: ${tk.title}`, where: [tk.store, tk.category, staffName((tk.holders || [])[0])].filter(Boolean).join(' · '), state: 'todo', act: `data-act="apOpen" data-k="${esc(apKey(tk))}"` }));
  Object.entries(S.data.alerts || {}).map(([id, a]) => ({ id, ...a })).filter(a => a.status === 'open' && a.date <= d && alertFor(a, u))
    .forEach(a => ts.push({ kind: 'alert', id: a.id, processId: a.processId, title: a.text, where: [a.location, a.category].filter(Boolean).join(' · '), due: '', state: 'todo', act: `data-act="aView" data-id="${esc(a.id)}"` }));
  const rank = { late: 0, returned: 1, todo: 2, waiting: 3, late_done: 4, done: 5, cancelled: 6 };
  return ts.sort((a, b) => (rank[a.state] - rank[b.state]) || (a.due || '99').localeCompare(b.due || '99') || (a.where || '').localeCompare(b.where || '', undefined, { numeric: true }));
}
const TK = { report: ['reports', 'Report'], followup: ['orders', 'Follow up'], approve: ['check', 'Approval'], alert: ['alerts', 'Alert'], oneoff: ['tasks', 'Task'] };
const canManage = tk => { if (S.admin) return true; const me = myStaff(); if (!me) return false; const team = scopeIds(); return (tk.holders || []).some(h => h !== me.id && team.has(h)); };
function taskList(ts, opts) {
  opts = opts || {}; if (!ts.length) return `<p class="note">${t('Nothing to do on this day.')}</p>`;
  return `<div class="tasks">${ts.map(x => { const open = !['done', 'late_done', 'cancelled'].includes(x.state); const mg = !opts.compact && open && ['report', 'followup', 'oneoff'].includes(x.kind) && canManage(x);
    return `<div class="task s-${x.state}"><div class="tk-ic">${ico((TK[x.kind] || TK.report)[0], 18)}</div><div class="tk-b"><b>${esc(x.title)}</b><div class="note">${esc(x.processId || '')}${x.where ? ' · ' + esc(x.where) : ''}${x.x && x.x.reassignedTo ? ' · ' + t('reassigned') : ''}${x.returns ? ' · ' + x.returns + ' ' + t('returns') : ''}</div>${x.up && x.up.approval && x.up.approval.status === 'returned' ? `<div class="mini" style="color:var(--ai)">${t('Returned')}: ${esc(x.up.approval.comment || '')}</div>` : ''}</div>
    <div class="tk-r">${x.due ? `<span class="note">${t('by')} ${esc(x.due)}</span>` : ''}${stateChip(x.state)}${!opts.compact && open ? `<a class="btn sm alt" ${x.act}>${t('Open')}</a>` : ''}${mg ? `<button class="btn sm alt" data-act="tkMove" data-k="${esc(tkKey(x))}">${t('Reassign')}</button><button class="btn sm alt" data-act="tkCancel" data-k="${esc(tkKey(x))}">${t('Cancel')}</button>` : ''}</div></div>`; }).join('')}</div>`;
}
const tkKey = x => `${x.kind}|${x.date}|${x.id}`;
const apKey = x => `${x.kind}|${x.date}|${x.id}`;
function findTask(k) { const [kind, d, ...rest] = k.split('|'); const id = rest.join('|'); return allTasks(d).find(x => x.kind === kind && x.id === id); }
async function taskReassign(k) {
  const tk = findTask(k); if (!tk) return; const sc = scopeIds(); const us = usersArr().filter(u => u.active !== false && (S.admin || sc.has(u.id)));
  const v = await ask(t('Reassign the task'), [{ name: 'to', label: t('Give to'), type: 'select', options: us.map(u => [u.id, `${u.name} · ${u.role || ''}`]) }, { name: 'why', label: t('Reason'), type: 'textarea', required: true }], t('Save')); if (!v) return;
  const rec = { by: (myStaff() || {}).id || S.uid, at: new Date().toISOString(), why: v.why, to: v.to };
  try {
    if (tk.kind === 'report') { const x = taskX(tk.date, tk.id); await put('taskx/' + xid(tk.date, tk.id), { ...x, kind: 'change', date: tk.date, taskId: tk.id, reassignedTo: v.to, history: (x.history || []).concat([{ ...rec, what: 'reassigned' }]) }); }
    else if (tk.kind === 'followup') { const f = S.data.followups[tk.id]; await put('followups/' + tk.id, { ...f, assignee: v.to, history: (f.history || []).concat([{ ...rec, what: 'reassigned' }]) }); }
    else if (tk.kind === 'oneoff') { const o = S.data.taskx[tk.id]; await put('taskx/' + tk.id, { ...o, reassignedTo: v.to, history: (o.history || []).concat([{ ...rec, what: 'reassigned' }]) }); }
    toast(t('Saved')); render();
  } catch (e) { fail(e); }
}
async function taskCancel(k) {
  const tk = findTask(k); if (!tk) return; const v = await ask(t('Cancel the task'), [{ name: 'why', label: t('Reason'), type: 'textarea', required: true }], t('Cancel the task')); if (!v) return;
  const rec = { by: (myStaff() || {}).id || S.uid, at: new Date().toISOString(), why: v.why };
  try {
    if (tk.kind === 'report') { const x = taskX(tk.date, tk.id); await put('taskx/' + xid(tk.date, tk.id), { ...x, kind: 'change', date: tk.date, taskId: tk.id, cancelled: rec, history: (x.history || []).concat([{ ...rec, what: 'cancelled' }]) }); }
    else if (tk.kind === 'followup') { const f = S.data.followups[tk.id]; await put('followups/' + tk.id, { ...f, cancelled: rec }); }
    else if (tk.kind === 'oneoff') { const o = S.data.taskx[tk.id]; await put('taskx/' + tk.id, { ...o, cancelled: rec }); }
    toast(t('Saved')); render();
  } catch (e) { fail(e); }
}

/* ---------- approvals ---------- */
function approvalsFor(u) {
  const d0 = today(); const out = []; const seen = new Set();
  for (let i = 0; i < 14; i++) { const d = L.addDays(d0, -i); allTasks(d).filter(tk => tk.state === 'waiting' && (fullView() || (u && reviews(tk, u)))).forEach(tk => { const k = apKey(tk); if (!seen.has(k)) { seen.add(k); out.push(tk); } }); }
  return out.sort((a, b) => ((a.up && a.up.at) || '').localeCompare((b.up && b.up.at) || ''));
}
function viewApprovals() {
  const me = myStaff(); const list = approvalsFor(me);
  return `<div class="pagehead"><div><h1>${t('Approvals')}</h1><p>${t('Tasks done that wait for the reviewer. Approve, or return with a comment and a new deadline.')}</p></div></div>
  ${list.length ? `<div class="tasks">${list.map(tk => `<div class="task s-waiting"><div class="tk-ic">${ico('check', 18)}</div><div class="tk-b"><b>${esc(tk.title)}</b><div class="note">${esc(tk.processId)} · ${esc([tk.store, tk.category].filter(Boolean).join(' · '))} · ${esc(staffName((tk.holders || [])[0]) || tk.role || '')} · ${esc(fmtDate(tk.date))}${tk.up ? ' · ' + t('uploaded') + ' ' + esc(tk.up.localTime || '') : ''}${tk.returns ? ' · ' + tk.returns + ' ' + t('returns') : ''}</div>${tk.up ? `<div class="mini">${uploadSummary(tk.up)}</div>` : ''}</div>
    <div class="tk-r"><button class="btn sm blue" data-act="apOk" data-k="${esc(apKey(tk))}">${t('Approve')}</button><button class="btn sm alt" data-act="apBack" data-k="${esc(apKey(tk))}">${t('Return')}</button></div></div>`).join('')}</div>` : `<div class="empty">${t('Nothing waits for your approval.')}</div>`}`;
}
async function approve(k, ok) {
  const tk = findTask(k); if (!tk) return; let v = { comment: '', due: '' };
  if (!ok) { v = await ask(t('Return for correction'), [{ name: 'comment', label: t('What must be corrected'), type: 'textarea', required: true }, { name: 'due', label: t('New deadline (time)'), type: 'time' }], t('Return')); if (!v) return; }
  const ap = { status: ok ? 'approved' : 'returned', by: (myStaff() || {}).id || S.uid, byName: (myStaff() || {}).name || (S.me && S.me.name) || '', at: new Date().toISOString(), comment: v.comment || '', due: v.due || '' };
  try {
    if (tk.kind === 'report') { const up = S.data.uploads[tk.up.id]; const n = { ...up, approval: ap, returns: (up.returns || 0) + (ok ? 0 : 1), apHistory: (up.apHistory || []).concat([ap]) }; await put('uploads/' + up.id, n); S.data.uploads[up.id] = n;
      if (!ok) await mailTo('return_' + up.id + '_' + Date.now(), emailsForIds(tk.holders), `${tk.processId} ${t('Returned for correction')}: ${tk.title} ${[tk.store, tk.category].filter(Boolean).join(' ')}`, `${v.comment}\n\n${t('New deadline')}: ${v.due || tk.due}`, { kind: 'return', test: pmode(S.data.processes[tk.processId]) === 'test' }); }
    else if (tk.kind === 'followup') { const f = S.data.followups[tk.id]; await put('followups/' + tk.id, { ...f, ap, returns: (f.returns || 0) + (ok ? 0 : 1), value: ok ? f.value : null }); }
    else if (tk.kind === 'oneoff') { const o = S.data.taskx[tk.id]; await put('taskx/' + tk.id, { ...o, ap, returns: (o.returns || 0) + (ok ? 0 : 1), done: ok ? o.done : null, due: !ok && v.due ? v.due : o.due }); }
    if ($('#dlg').open) $('#dlg').close(); toast(ok ? t('Approved') : t('Returned')); render();
  } catch (e) { fail(e); }
}
const emailsForIds = ids => (ids || []).map(id => (S.data.staff[id] || {}).email).filter(Boolean);

/* ---------- one off tasks ---------- */
const canOneoff = () => S.admin || (settings().oneoffManagers && isManager());
function oneoffForm() {
  const sc = scopeIds(); const us = usersArr().filter(u => u.active !== false && (S.admin || sc.has(u.id)));
  openDlg(`<h3>${t('New task')}</h3><form id="ooF" class="form">
    <label class="f full">${t('Task')}<input name="title" required></label>
    <label class="f">${t('Person')}<select name="person" required>${us.map(u => `<option value="${esc(u.id)}">${esc(u.name)} · ${esc(u.role || '')}</option>`).join('')}</select></label>
    <label class="f">${t('Process')}<select name="processId"><option value=""></option>${activeProcs().map(p => `<option value="${p.id}">${esc(p.id + ' ' + p.name)}</option>`).join('')}</select></label>
    <label class="f">${t('Store')}<select name="store"><option value=""></option>${agencyList().map(a => `<option>${esc(a)}</option>`).join('')}</select></label>
    <label class="f">${t('Category')}<select name="category"><option value=""></option>${categoryList().map(a => `<option>${esc(a)}</option>`).join('')}</select></label>
    <label class="f">${t('Date')}<input type="date" name="date" value="${today()}" required></label>
    <label class="f">${t('Due time')}<input type="time" name="due" value="16:00"></label>
    <label class="f">${t('Reviewer')}<select name="reviewer"><option value="">${t('No approval')}</option>${usersArr().filter(u => u.active !== false).map(u => `<option value="${esc(u.id)}">${esc(u.name)}</option>`).join('')}</select></label>
    <label class="f full">${t('Details')}<textarea name="note"></textarea></label>
    <div class="row full"><button class="btn blue">${t('Create')}</button><button type="button" class="btn alt" data-act="closeDlg">${t('Cancel')}</button></div></form>`);
  $('#ooF').onsubmit = async e => { e.preventDefault(); const v = Object.fromEntries(new FormData(e.target));
    const id = `${v.date}__oneoff_${Date.now().toString(36)}`; const doc = { kind: 'oneoff', title: v.title.trim(), person: v.person, processId: v.processId || '', store: v.store || '', category: v.category || '', date: v.date, due: v.due || '', reviewer: v.reviewer || '', approval: !!v.reviewer, note: v.note || '', createdBy: (myStaff() || {}).id || S.uid, createdAt: new Date().toISOString() };
    try { await put('taskx/' + id, doc); const pr = S.data.staff[v.person]; if (pr && pr.email) await mailTo('oneoff_' + id, [pr.email], `${t('New task')}: ${doc.title}`, `${doc.note}\n\n${t('Due')}: ${fmtDate(doc.date)} ${doc.due}`, { kind: 'oneoff' }); $('#dlg').close(); toast(t('Saved')); render(); } catch (x) { fail(x); } };
}
function oneoffDlg(id) {
  const o = S.data.taskx[id]; if (!o) return; const me = myStaff(); const mine = me && (o.reassignedTo || o.person) === me.id; const st = oneoffState(o);
  openDlg(`<h3>${esc(o.title)}</h3><div class="kv"><div>${t('Person')}</div><div>${esc(staffName(o.reassignedTo || o.person))}</div><div>${t('Due')}</div><div>${esc(fmtDate(o.date))} ${esc(o.due || '')}</div><div>${t('Status')}</div><div>${stateChip(st)}</div>${o.store || o.category ? `<div>${t('Store')}</div><div>${esc([o.store, o.category].filter(Boolean).join(' · '))}</div>` : ''}${o.reviewer ? `<div>${t('Reviewer')}</div><div>${esc(staffName(o.reviewer))}</div>` : ''}<div>${t('Details')}</div><div style="white-space:pre-wrap">${esc(o.note || '')}</div>${o.done ? `<div>${t('Done')}</div><div>${esc(o.done.time || '')} · ${esc(o.done.note || '')}</div>` : ''}${o.ap && o.ap.status === 'returned' ? `<div>${t('Returned')}</div><div>${esc(o.ap.comment || '')}</div>` : ''}</div>
    ${(mine || S.admin) && ['todo', 'late', 'returned'].includes(st) ? `<form id="ooDone" class="form" style="grid-template-columns:1fr;margin-top:12px"><label class="f">${t('What was done')}<textarea name="note" required></textarea></label><div class="row"><button class="btn blue">${t('Mark done')}</button><button type="button" class="btn alt" data-act="closeDlg">${t('Close')}</button></div></form>` : `<div class="row" style="margin-top:12px"><button class="btn alt" data-act="closeDlg">${t('Close')}</button></div>`}`);
  const f = $('#ooDone'); if (f) f.onsubmit = async e => { e.preventDefault(); const np = nowParts(); const note = new FormData(e.target).get('note');
    const done = { at: new Date().toISOString(), time: np.time + (np.date !== o.date ? ' ' + fmtDate(np.date).slice(0, 5) : ''), by: (me || {}).id || S.uid, note, onTime: o.done && o.done.firstOnTime != null ? o.done.firstOnTime : !isLate(o.date, o.due) };
    try { await put('taskx/' + id, { ...o, done, ap: o.approval ? { status: 'waiting' } : null }); $('#dlg').close(); toast(t('Saved')); render(); } catch (x) { fail(x); } };
}

/* ---------- plan page ---------- */
function viewPlanOld() {
  const sel = S.planSel = S.planSel || {}; const d = sel.d || today(); const reps = Object.values(reportsAll()).filter(r => S.data.processes[r.processId] && ['active', 'test'].includes(pmode(S.data.processes[r.processId])));
  const rows = planAll().filter(x => (!sel.p || x.processId === sel.p) && planMatch(x, sel) && (fullView() || inScopePlan(x))).sort((a, b) => (a.reportId + (a.store || '') + (a.category || '')).localeCompare(b.reportId + (b.store || '') + (b.category || '')));
  const ts = allTasks(d).filter(x => x.kind === 'report' && (!sel.p || x.processId === sel.p) && (!sel.e || x.reportId === sel.e) && (!sel.c || x.category === sel.c) && (!sel.s || x.store === sel.s) && (!sel.u || (x.holders || []).includes(sel.u)) && (fullView() || (x.holders || []).some(h => scopeIds().has(h)))).sort((a, b) => (a.due || '').localeCompare(b.due || '') || (a.store || '').localeCompare(b.store || ''));
  const fus = Object.values(S.data.followups || {}).filter(f => f.date === d);
  const cnt = k => ts.filter(z => z.state === k).length;
  const ppl = id => id ? `<a href="#u-${esc(id)}">${esc(staffName(id))}</a>` : `<span class="chip c-r">${t('Not assigned')}</span>`;
  const pplOpts = (v, role) => `<option value="">${t('Not assigned')}</option>` + usersArr().filter(u => u.active !== false).sort((x, y) => (roleMatch(y, role) ? 1 : 0) - (roleMatch(x, role) ? 1 : 0)).map(u => `<option value="${esc(u.id)}" ${u.id === v ? 'selected' : ''}>${esc(u.name)}</option>`).join('');
  const rp = rid => reportsAll()[rid] || {};
  return `<div class="pagehead"><div><h1>${t('Plan')}</h1><p>${t('Who does what, where and by what time. Each morning the app creates the day\'s tasks from these lines.')}</p></div>
    <div class="row"><label class="f">${t('Process')}<select id="plP"><option value="">${t('All processes')}</option>${activeProcs().filter(p => p.reports.length).map(p => `<option value="${p.id}" ${sel.p === p.id ? 'selected' : ''}>${esc(p.id + ' ' + p.name)}</option>`).join('')}</select></label>${S.admin ? `<button class="btn blue" data-act="plAdd">${ico('plus')}${t('Add tasks')}</button>` : ''}</div></div>
<!--S1-->  <div class="grid g4" style="margin-bottom:18px">
    <div class="card stat"><div class="ic">${ico('reports')}</div><div><b>${ts.length}</b><span>${t('Planned tasks on the day')}</span></div></div>
    <div class="card stat ok"><div class="ic">${ico('check')}</div><div><b>${cnt('done')}</b><span>${t('Done on time')}</span></div></div>
    <div class="card stat ${cnt('late') ? 'warn' : ''}"><div class="ic">${ico('alerts')}</div><div><b>${cnt('late') + cnt('late_done')}</b><span>${t('Late')}</span></div></div>
    <div class="card stat"><div class="ic">${ico('orders')}</div><div><b>${fus.filter(f => isClosedFu(f)).length}/${fus.length}</b><span>${t('Follow ups done')}</span></div></div></div>
<!--S2-->  <div class="card"><div class="row" style="justify-content:space-between;align-items:center"><h2 style="margin:0">${t('Day board')}</h2><label class="f">${t('Date')}<input type="date" id="plDate" value="${d}"></label></div>
  ${ts.length ? `<div class="scroll tbl" style="margin-top:12px"><table><thead><tr><th>${t('Report')}</th><th>${t('Store')}</th><th>${t('Category')}</th><th>${t('Due')}</th><th>${t('Done by')}</th><th>${t('Follow ups')}</th><th>${t('Status')}</th></tr></thead><tbody>
    ${ts.map(z => { const f = fus.filter(x => x.uploadId === (z.up && z.up.id)); return `<tr><td><b>${esc(z.title)}</b><div class="note">${esc(z.reportId)}</div></td><td>${esc(z.store)}</td><td>${esc(z.category)}</td><td>${esc(z.due)}</td><td>${(z.holders || []).map(ppl).join(', ') || ppl('')}${z.up ? `<div class="note">${esc(z.up.localTime || '')}</div>` : ''}</td><td>${f.length ? `${f.filter(isClosedFu).length}/${f.length} <a href="#orders" data-act="goOrders" data-d="${d}" data-s="${esc(z.store)}">${t('Open')}</a>` : ''}</td><td>${stateChip(z.state)}${S.admin && z.up ? ` <a href="#" class="note" data-act="upDel" data-id="${esc(z.up.id)}">${t('Reset')}</a>` : ''}</td></tr>`; }).join('')}</tbody></table></div>` : `<div class="empty">${t('Nothing planned on this day.')}</div>`}</div>
<!--S3-->  <h2 style="margin-top:0">${t('Plan lines')}</h2>
  ${rows.length ? `<div class="scroll tbl"><table class="plan"><thead><tr><th>${t('Report')}</th><th>${t('Store')}</th><th>${t('Category')}</th>${DAYS.map(x => `<th class="c">${t(x[1])}</th>`).join('')}<th>${t('Done by')}</th><th>${t('Reviewer')}</th><th>${t('Other people and times')}</th>${S.admin ? '<th></th>' : ''}</tr></thead><tbody>
    ${rows.map(x => { const rk = ruleKeys(x.reportId); return `<tr class="${x.active === false ? 'off' : ''}"><td><b>${esc(rp(x.reportId).name || x.reportId)}</b><div class="note">${esc(x.reportId)}${x.approval ? ' · ' + t('approval') : ''}</div></td><td>${esc(x.store || '')}</td><td>${esc(x.category || '')}</td>${DAYS.map(dd => `<td class="c">${(x.days || []).includes(dd[0]) ? `<span class="slot">${esc(x.due || '')}</span>` : ''}</td>`).join('')}<td>${S.admin ? `<select class="plWho" data-id="${esc(x.id)}" data-k="person">${pplOpts(x.person, rp(x.reportId).preparedBy)}</select>` : ppl(x.person)}</td><td>${x.approval ? (S.admin ? `<select class="plWho" data-id="${esc(x.id)}" data-k="reviewer">${pplOpts(x.reviewer, rp(x.reportId).reviewedBy)}</select>` : x.reviewer ? ppl(x.reviewer) : ppl('')) : `<span class="note">${t('No approval')}</span>`}</td><td class="mini">${Object.entries(rk.people).map(([k, l]) => S.admin ? `<label class="mini">${esc(l)}<select class="plWho" data-id="${esc(x.id)}" data-k="pp_${esc(k)}">${pplOpts((x.people || {})[k], 'Data Entry Officer')}</select></label>` : `${esc(l)}: ${x.people && x.people[k] ? esc(staffName(x.people[k])) : t('Not assigned')}`).concat(Object.entries(rk.times).map(([k, l]) => S.admin ? `<label class="mini">${esc(l)}<b style="padding-top:6px">${esc((x.times || {})[k] || '')}</b></label>` : `${esc(l)}: ${esc((x.times || {})[k] || '')}`)).join(S.admin ? '' : '<br>')}</td>${S.admin ? `<td><button class="btn sm alt" data-act="plEdit" data-id="${esc(x.id)}">${t('Edit')}</button></td>` : ''}</tr>`; }).join('')}</tbody></table></div>
    <p class="note">${t('The time in a day is the deadline of the task. A line set to inactive is kept but creates no task.')}</p>` : `<div class="empty">${t('No plan line yet.')}</div>`}`;
}
/* ======== Assignments: one model for tasks, reviews, alerts, escalations and KPIs ========
   Tasks and reviews live in the plan lines (one line per report, store and category).
   Alerts, escalations and KPI owners live in the collection "assign":
   one doc per type, element, store and category; "all" works as a default and a precise line overrides it. */
const PL_TABS = [['day', 'Day board', 'home'], ['tasks', 'Tasks', 'tasks'], ['reports', 'Reports and evidence', 'approvals'], ['alerts', 'Alerts', 'alerts'], ['esc', 'Escalations', 'org'], ['kpis', 'KPIs', 'kpi'], ['lines', 'Plan lines', 'schedule']];
const AS_TYPE = { alerts: 'alert', esc: 'esc', kpis: 'kpi' };
const planId = (rid, store, cat) => `${slug(rid)}__${slug(store || 'all')}_${slug(cat || 'all')}`;
const asId = (type, item, store, cat) => `${type}__${slug(item)}__${slug(store || 'all')}_${slug(cat || 'all')}`;
const asGet = (type, item, store, cat) => (S.data.assign || {})[asId(type, item, store, cat)];
function asResolve(type, item, store, cat) {
  const tries = [[store, cat], [store, ''], ['', cat], ['', '']].filter(([s, c], i, arr) => arr.findIndex(([s2, c2]) => s2 === s && c2 === c) === i);
  for (const [s, c] of tries) { const x = asGet(type, item, s, c); if (x && (x.people || []).length) return { people: x.people.filter(id => S.data.staff[id]), own: s === (store || '') && c === (cat || '') }; }
  return { people: [], own: false };
}
function planMatch(x, sel) {
  if (sel.e && x.reportId !== sel.e && !ruleOfReport(sel.e, x.reportId)) return false;
  if (sel.c && x.category !== sel.c) return false; if (sel.s && x.store !== sel.s) return false;
  if (sel.u && ![x.person, x.reviewer].concat(Object.values(x.people || {})).includes(sel.u)) return false; return true;
}
const ruleOfReport = (ruleId, rid) => { const r = reportsAll()[rid]; const p = r && S.data.processes[r.processId]; return !!(p && (p.rules || []).some(ru => ru.id === ruleId && ru.reportId === rid)); };
const plProcs = sel => activeProcs().filter(p => !sel.p || p.id === sel.p);

/* the rows of each tab */
function asRows(tab, sel) {
  const out = [];
  plProcs(sel).forEach(p => {
    if (tab === 'tasks' || tab === 'reports') (p.reports || []).forEach(r0 => { const r = { ...r0, processId: p.id };
      out.push({ key: 'rep|' + r.id, id: r.id, rid: r.id, kind: tab === 'tasks' ? 'rep' : 'rev', label: r.name, sub: `${r.id} · ${tab === 'tasks' ? (r.preparedBy || '') : (r.reviewedBy || '')}` });
      if (tab === 'tasks') (p.rules || []).filter(ru => ru.reportId === r.id && ru.action === 'task' && ru.enabled !== false && ru.assignKey).forEach(ru => out.push({ key: 'rule|' + ru.id, id: ru.id, rid: r.id, kind: 'rule', pk: ru.assignKey, label: ru.title, sub: `${ru.id} · ${t('after')} ${r.id}` })); });
    if (tab === 'alerts' || tab === 'esc') (p.alerts || []).filter(a => a.enabled !== false).forEach(a => out.push({ key: 'as|' + a.id, id: a.id, kind: 'as', label: a.trigger, sub: tab === 'esc' ? `${a.id} · ${t('after')} ${a.escalateAfter || '·'}` : `${a.id} · ${t(a.severity || '')}` }));
    if (tab === 'kpis') (p.kpis || []).forEach(k => out.push({ key: 'as|' + k.id, id: k.id, kind: 'as', label: k.name, sub: k.id }));
  });
  return out.filter(x => !sel.e || x.id === sel.e || x.rid === sel.e);
}
function asElements(sel) { const out = []; plProcs(sel).forEach(p => { (p.reports || []).forEach(r => out.push([r.id, r.id + ' ' + r.name])); (p.rules || []).filter(ru => ru.action === 'task').forEach(ru => out.push([ru.id, ru.id + ' ' + ru.title])); (p.alerts || []).forEach(a => out.push([a.id, a.id + ' ' + a.trigger])); (p.kpis || []).forEach(k => out.push([k.id, k.id + ' ' + k.name])); }); return out; }

/* one cell: who, and whether it is set here or comes from the All line */
function asCell(tab, row, store, cat) {
  if (row.kind === 'rep' || row.kind === 'rule' || row.kind === 'rev') {
    const L = S.data.plan[planId(row.rid, store, cat)];
    if (!L) return { ids: [], none: row.kind === 'rep' ? 'add' : 'noline' };
    if (row.kind === 'rep') return { ids: L.person ? [L.person] : [], line: L, note: `${daysText(L.days || [])} ${L.due || ''}`.trim(), off: L.active === false };
    if (row.kind === 'rule') return { ids: (L.people || {})[row.pk] ? [L.people[row.pk]] : [], line: L, off: L.active === false };
    return L.approval ? { ids: L.reviewer ? [L.reviewer] : [], line: L } : { ids: [], line: L, none: 'noap' };
  }
  const own = asGet(AS_TYPE[tab], row.id, store, cat); if (own && (own.people || []).length) return { ids: own.people, own: true };
  const inh = asResolve(AS_TYPE[tab], row.id, store, cat); return { ids: inh.people, inherited: inh.people.length > 0 };
}
function asCellHtml(tab, row, store, cat, sel) {
  const c = asCell(tab, row, store, cat); const names = c.ids.map(id => esc(staffName(id))).join('<br>');
  const hit = !sel.u || c.ids.includes(sel.u); let body;
  if (c.none === 'add') body = S.admin ? `<span class="add">+</span>` : '';
  else if (c.none === 'noline') body = `<span class="note">·</span>`;
  else if (c.none === 'noap') body = `<span class="note">${t('No approval')}</span>`;
  else if (!c.ids.length) body = `<span class="na">${t('Not assigned')}</span>`;
  else body = `<span class="${c.inherited ? 'inh' : 'who'}">${names}</span>${c.note ? `<span class="nt">${esc(c.note)}</span>` : ''}`;
  return `<td class="cell ${hit ? '' : 'dim'} ${c.off ? 'off' : ''}" ${S.admin && c.none !== 'noline' ? `data-act="asCell" data-tab="${tab}" data-row="${esc(row.key)}" data-s="${esc(store)}" data-c="${esc(cat)}"` : ''}>${body}</td>`;
}
function asMatrixHtml(tab, sel) {
  const cat = sel.c != null ? sel.c : (categoryList()[0] || ''); const stores = agencyList().filter(s => !sel.s || s === sel.s);
  const withAll = !!AS_TYPE[tab]; const cols = (withAll && !sel.s ? [''] : []).concat(stores);
  const rows = asRows(tab, { ...sel, c: cat }); const help = {
    tasks: 'One line per report, store and category. Click a cell to give it to a person, set the days and the deadline. The PO and SO rows follow the AOR line of the same store.',
    reports: 'Who approves the uploaded report (the evidence) of each store and category.',
    alerts: 'Who receives each alert. The All stores column is the default; a store cell overrides it. An alert with nobody goes to no one.',
    esc: 'Who receives the alert when it is still open after the time of the escalation rule.',
    kpis: 'Who owns each KPI per store and category.' }[tab];
  return `<div class="row" style="justify-content:space-between;align-items:center;margin-bottom:10px"><p class="note" style="margin:0;max-width:760px">${t(help)} <span class="inh">${t('Grey')}</span> = ${t('from the All stores column')} · <span class="na">${t('Not assigned')}</span></p><button class="btn sm alt" data-act="asXlsx" data-tab="${tab}">${ico('upload')}${t('Download Excel')}</button></div>
  ${rows.length ? `<div class="scroll tbl mxw"><table class="mx"><thead><tr><th class="rh">${t(tab === 'kpis' ? 'KPI' : tab === 'alerts' || tab === 'esc' ? 'Alert' : 'Task')} · ${esc(cat || t('All categories'))}</th>${cols.map(s => `<th>${esc(s || t('All stores'))}</th>`).join('')}</tr></thead><tbody>
  ${rows.map(row => `<tr><th class="rh"><b>${esc(t(row.label))}</b><span class="note">${esc(row.sub)}</span>${S.admin ? `<a href="#" class="fill" data-act="asFill" data-tab="${tab}" data-row="${esc(row.key)}" data-c="${esc(cat)}">${t('Fill the row')}</a>` : ''}</th>${cols.map(s => asCellHtml(tab, row, s, cat, sel)).join('')}</tr>`).join('')}</tbody></table></div>` : `<div class="empty">${t('Nothing to assign with these filters.')}</div>`}`;
}
/* ======== Plan page: one place to see and give out the work ========
   Views: Who does what (matrix), People, Today, List. The rows come from each process (reports, rule tasks, alerts, KPIs),
   so a new process or a new alert appears here by itself. */
const PL_TYPES = [['tasks', 'Tasks'], ['reports', 'Reviews'], ['alerts', 'Alerts'], ['esc', 'Escalations'], ['kpis', 'KPIs']];
const PL_VIEWS = [['matrix', 'Who does what', 'raci'], ['people', 'People', 'users'], ['today', 'Today', 'home'], ['list', 'List', 'schedule']];
const PCOL = ['#0b5cad', '#b54708', '#067647', '#6941c6', '#c11574', '#0e7090', '#b42318', '#4e5ba6', '#3e7b27', '#9e4a00'];
const pcolor = id => { let h = 0; for (const c of String(id)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return PCOL[h % PCOL.length]; };
const pill = (id, faint) => `<span class="pp ${faint ? 'faint' : ''}" style="--c:${pcolor(id)}" title="${esc(staffName(id))}"><i>${esc(initials(staffName(id)))}</i><b>${esc(String(staffName(id)).split(' ')[0])}</b></span>`;
const plTypes = sel => (sel.types && sel.types.length ? sel.types : PL_TYPES.map(x => x[0]));
const typeLabel = tab => (PL_TYPES.find(x => x[0] === tab) || [tab, tab])[1];

/* every assignment that exists, as one flat list: used by People, gaps and hand over */
function plHoldings() {
  const out = []; const rp = rid => reportsAll()[rid] || {};
  planAll().forEach(L => { const r = rp(L.reportId); const p = S.data.processes[L.processId] || {}; const where = [L.store, L.category].filter(Boolean).join(' · ');
    out.push({ tab: 'tasks', kind: 'rep', who: L.person ? [L.person] : [], what: r.name || L.reportId, id: L.reportId, where, line: L.id, off: L.active === false });
    (p.rules || []).filter(ru => ru.reportId === L.reportId && ru.action === 'task' && ru.enabled !== false && ru.assignKey).forEach(ru => out.push({ tab: 'tasks', kind: 'rule', pk: ru.assignKey, who: (L.people || {})[ru.assignKey] ? [L.people[ru.assignKey]] : [], what: ru.title, id: ru.id, where, line: L.id, off: L.active === false }));
    if (L.approval) out.push({ tab: 'reports', kind: 'rev', who: L.reviewer ? [L.reviewer] : [], what: (r.name || L.reportId), id: L.reportId, where, line: L.id }); });
  Object.entries(S.data.assign || {}).forEach(([docId, x]) => { const tab = { alert: 'alerts', esc: 'esc', kpi: 'kpis' }[x.type]; if (!tab) return; const p = S.data.processes[x.processId] || {};
    const what = tab === 'kpis' ? ((p.kpis || []).find(k => k.id === x.item) || {}).name : ((p.alerts || []).find(a => a.id === x.item) || {}).trigger;
    out.push({ tab, kind: 'as', who: (x.people || []).filter(id => S.data.staff[id]), what: what || x.item, id: x.item, where: [x.store || t('All stores'), x.category || t('All categories')].join(' · '), doc: docId }); });
  return out;
}
function plGaps() {
  const h = plHoldings().filter(x => !x.off); const g = { tasks: h.filter(x => x.tab === 'tasks' && !x.who.length).length, reports: h.filter(x => x.tab === 'reports' && !x.who.length).length, alerts: 0, esc: 0 };
  activeProcs().forEach(p => (p.alerts || []).filter(a => a.enabled !== false).forEach(a => { ['alert', 'esc'].forEach(ty => { if (!Object.values(S.data.assign || {}).some(x => x.type === ty && x.item === a.id && (x.people || []).length)) g[ty === 'alert' ? 'alerts' : 'esc']++; }); }));
  return g;
}

function viewPlan() {
  const sel = S.planSel = S.planSel || {}; const view = sel.view || 'matrix'; const old = viewPlanOld();
  const cut = (a, b) => { const i = old.indexOf(a); const j = b ? old.indexOf(b) : old.length; return i < 0 ? '' : old.slice(i + a.length, j < 0 ? old.length : j); };
  const cats = categoryList(); const catV = sel.c != null ? sel.c : (view === 'matrix' ? (cats[0] || '') : '');
  const us = usersArr().filter(u => u.active !== false); const g = plGaps();
  const gap = (k, n, label) => `<a href="#" class="gap ${n ? 'bad' : 'ok'}" data-act="plGap" data-k="${k}"><b>${n}</b><span>${t(label)}</span></a>`;
  const head = `<div class="pagehead"><div><h1>${t('Plan')}</h1><p>${t('Who does what, where and by what time, in one place. Each morning the app creates the day\'s tasks from it.')}</p></div>
    <div class="row">${S.admin ? `<button class="btn blue" data-act="plAdd">${ico('plus')}${t('Add tasks')}</button>` : ''}</div></div>
    ${S.admin ? `<div class="gaps">${gap('tasks', g.tasks, 'tasks without a person')}${gap('reports', g.reports, 'reviews without a reviewer')}${gap('alerts', g.alerts, 'alerts that reach nobody')}${gap('esc', g.esc, 'escalations to nobody')}</div>` : ''}
    <div class="plbar"><div class="seg">${PL_VIEWS.map(([k, l, ic]) => `<a href="#" class="${view === k ? 'on' : ''}" data-act="plView" data-v="${k}">${ico(ic, 16)}${t(l)}</a>`).join('')}</div>
    <div class="flt"><select id="plP"><option value="">${t('All processes')}</option>${activeProcs().map(p => `<option value="${p.id}" ${sel.p === p.id ? 'selected' : ''}>${esc(p.id + ' ' + p.name)}</option>`).join('')}</select>
    <select id="plC">${view === 'matrix' ? `<option value="" ${catV === '' ? 'selected' : ''}>${t('All categories')}</option>` : `<option value="">${t('All categories')}</option>`}${cats.map(c => `<option ${catV === c ? 'selected' : ''}>${esc(c)}</option>`).join('')}</select>
    <select id="plS"><option value="">${t('All stores')}</option>${agencyList().map(s => `<option ${sel.s === s ? 'selected' : ''}>${esc(s)}</option>`).join('')}</select>
    <select id="plU"><option value="">${t('Everyone')}</option>${us.map(u => `<option value="${esc(u.id)}" ${sel.u === u.id ? 'selected' : ''}>${esc(u.name)}</option>`).join('')}</select>
    <input id="plQ" type="search" placeholder="${t('Search')}" value="${esc(sel.q || '')}"></div></div>`;
  let body = '';
  if (view === 'today') body = cut('<!--S1-->', '<!--S2-->') + cut('<!--S2-->', '<!--S3-->');
  else if (view === 'list') body = cut('<!--S3-->');
  else if (view === 'people') body = plPeopleHtml(sel);
  else body = plMatrixHtml({ ...sel, c: catV });
  return head + body + (sel.pick && sel.pick.length ? `<div class="pickbar"><b>${sel.pick.length}</b> ${t('cells selected')}<button class="btn blue sm" data-act="plPickGo">${t('Assign')}</button><button class="btn alt sm" data-act="plPickClear">${t('Clear')}</button></div>` : '');
}

function plMatrixHtml(sel) {
  const cat = sel.c || ''; const stores = agencyList().filter(s => !sel.s || s === sel.s); const types = plTypes(sel); const q = (sel.q || '').toLowerCase(); const picking = !!sel.picking;
  const chips = `<div class="row" style="gap:6px;align-items:center;flex-wrap:wrap">${PL_TYPES.map(([k, l]) => `<a href="#" class="tchip ${types.includes(k) ? 'on' : ''}" data-act="plType" data-t="${k}">${t(l)}</a>`).join('')}
    <span style="flex:1"></span>${S.admin ? `<button class="btn sm ${picking ? 'blue' : 'alt'}" data-act="plPicking">${t(picking ? 'Done selecting' : 'Select several cells')}</button>` : ''}<button class="btn sm alt" data-act="plXlsx">${ico('upload')}${t('Download Excel')}</button></div>`;
  const cols = (sel.s ? [] : ['']).concat(stores);
  let rowsHtml = ''; let n = 0;
  plProcs(sel).forEach(p => {
    const groups = types.map(tab => ({ tab, rows: asRows(tab, { p: p.id }).filter(r => !q || (r.label + ' ' + r.id).toLowerCase().includes(q)) })).filter(x => x.rows.length);
    if (!groups.length) return;
    rowsHtml += `<tr class="grp"><th class="rh" colspan="${cols.length + 1}">${esc(p.id)} · ${esc(p.name)}</th></tr>`;
    groups.forEach(({ tab, rows }) => rows.forEach(row => { n++;
      rowsHtml += `<tr><th class="rh"><span class="ty ty-${tab}">${t(typeLabel(tab))}</span><b>${esc(t(row.label))}</b><span class="note">${esc(row.id)}</span>${S.admin && !picking ? `<a href="#" class="fill" data-act="asFill" data-tab="${tab}" data-row="${esc(row.key)}" data-c="${esc(cat)}">${t('Fill the row')}</a>` : ''}</th>${cols.map(s => plCell(tab, row, s, cat, sel)).join('')}</tr>`; }));
  });
  return `<div class="card">${chips}<p class="note" style="margin:8px 0 10px">${t('Click a cell to change who does it. A faded name comes from the All stores column. Red means nobody.')}</p>
    ${n ? `<div class="scroll tbl mxw"><table class="mx"><thead><tr><th class="rh">${esc(cat || t('All categories'))}</th>${cols.map(s => `<th>${esc(s || t('All stores'))}</th>`).join('')}</tr></thead><tbody>${rowsHtml}</tbody></table></div>` : `<div class="empty">${t('Nothing to assign with these filters.')}</div>`}</div>`;
}
function plCell(tab, row, store, cat, sel) {
  const planRow = ['rep', 'rule', 'rev'].includes(row.kind);
  if (planRow && !store) return `<td class="cell na-col"></td>`;
  const c = asCell(tab, row, store, cat); const hit = !sel.u || c.ids.includes(sel.u); const key = `${tab}|${row.key}|${store}`; const picked = (sel.pick || []).includes(key);
  let body;
  if (c.none === 'add') body = S.admin ? `<span class="add">+</span>` : '';
  else if (c.none === 'noline') body = '';
  else if (c.none === 'noap') body = `<span class="note">${t('No approval')}</span>`;
  else if (!c.ids.length) body = `<span class="nob">${t('Nobody')}</span>`;
  else body = c.ids.map(id => pill(id, c.inherited)).join('') + (c.note ? `<span class="nt">${esc(c.note)}</span>` : '');
  const act = !S.admin || c.none === 'noline' ? '' : sel.picking ? `data-act="plPick" data-k="${esc(key)}"` : `data-act="asCell" data-tab="${tab}" data-row="${esc(row.key)}" data-s="${esc(store)}" data-c="${esc(cat)}"`;
  return `<td class="cell ${hit ? '' : 'dim'} ${c.off ? 'off' : ''} ${picked ? 'picked' : ''}" ${act}>${body}</td>`;
}

function plPeopleHtml(sel) {
  const h = plHoldings().filter(x => (!sel.p || (x.id || '').startsWith(sel.p)) && (!sel.c || x.where.includes(sel.c)) && (!sel.s || x.where.includes(sel.s)));
  const q = (sel.q || '').toLowerCase(); const by = {};
  h.forEach(x => (x.who.length ? x.who : ['__none']).forEach(id => { (by[id] = by[id] || []).push(x); }));
  const ids = Object.keys(by).filter(id => id === '__none' || S.data.staff[id]).filter(id => !sel.u || id === sel.u).filter(id => !q || (id === '__none' ? t('Not assigned') : staffName(id)).toLowerCase().includes(q) || by[id].some(x => (x.what + ' ' + x.where).toLowerCase().includes(q)))
    .sort((a, b) => a === '__none' ? -1 : b === '__none' ? 1 : by[b].length - by[a].length);
  if (!ids.length) return `<div class="card"><div class="empty">${t('Nothing to show with these filters.')}</div></div>`;
  return `<div class="pgrid">${ids.map(id => { const xs = by[id]; const none = id === '__none'; const u = S.data.staff[id] || {};
    const cnt = PL_TYPES.map(([k, l]) => [k, l, xs.filter(x => x.tab === k).length]).filter(x => x[2]);
    return `<div class="card pcard ${none ? 'none' : ''}"><div class="row" style="gap:10px;align-items:center"><span class="av" style="background:${none ? '#b42318' : pcolor(id)}">${none ? '!' : esc(initials(u.name))}</span><div style="flex:1"><b>${none ? t('Not assigned') : `<a href="#u-${esc(id)}">${esc(u.name)}</a>`}</b><div class="note">${none ? t('Give these to a person in the matrix') : esc(u.role || '')}</div></div>
      ${!none && S.admin ? `<button class="btn sm alt" data-act="plHand" data-id="${esc(id)}">${t('Hand over')}</button>` : ''}</div>
      <div class="row" style="gap:6px;margin:10px 0 6px;flex-wrap:wrap">${cnt.map(([k, l, n]) => `<span class="ty ty-${k}">${n} ${t(l)}</span>`).join('')}</div>
      <details><summary>${t('See the list')} (${xs.length})</summary><ul class="plist">${xs.sort((a, b) => (a.tab + a.what + a.where).localeCompare(b.tab + b.what + b.where)).map(x => `<li><span class="ty ty-${x.tab}">${t(typeLabel(x.tab))}</span> ${esc(t(x.what))} <span class="note">${esc(x.where)}</span></li>`).join('')}</ul></details></div>`; }).join('')}</div>`;
}

/* hand over everything (or some types) from one person to another, for leave or a new post */
function plHandDlg(fromId) {
  const xs = plHoldings().filter(x => x.who.includes(fromId)); const cnt = k => xs.filter(x => x.tab === k).length;
  openDlg(`<h3>${t('Hand over')}: ${esc(staffName(fromId))}</h3><p class="note">${t('Everything ticked moves to the new person. Past tasks stay in the history.')}</p><form id="hoF" class="form" style="grid-template-columns:1fr">
    <label class="f">${t('Give to')}${personSelect('to', '', t('Choose'))}</label>
    <div class="f"><div class="checks">${PL_TYPES.filter(([k]) => cnt(k)).map(([k, l]) => `<label><input type="checkbox" name="ty" value="${k}" checked>${t(l)} (${cnt(k)})</label>`).join('')}</div></div>
    <div class="row"><span style="flex:1"></span><button type="button" class="btn alt" data-act="closeDlg">${t('Cancel')}</button><button class="btn blue">${t('Hand over')}</button></div></form>`);
  $('#hoF').onsubmit = async e => { e.preventDefault(); const fd = new FormData(e.target); const to = fd.get('to'); const tys = fd.getAll('ty'); if (!to || to === fromId) { toast(t('Choose the new person.')); return; }
    try { let n = 0; const lines = new Set(xs.filter(x => tys.includes(x.tab) && x.line).map(x => x.line));
      for (const id of lines) { const L = clone(S.data.plan[id]); if (!L) continue;
        if (tys.includes('tasks')) { if (L.person === fromId) { L.person = to; n++; } Object.keys(L.people || {}).forEach(k => { if (L.people[k] === fromId) { L.people[k] = to; n++; } }); }
        if (tys.includes('reports') && L.reviewer === fromId) { L.reviewer = to; n++; }
        await put('plan/' + id, L); S.data.plan[id] = L; }
      for (const x of xs.filter(x => x.doc && tys.includes(x.tab))) { const d = clone(S.data.assign[x.doc]); d.people = [...new Set(d.people.map(p => p === fromId ? to : p))]; await put('assign/' + x.doc, d); S.data.assign[x.doc] = d; n++; }
      await logChange('', `Hand over from ${staffName(fromId)} to ${staffName(to)}: ${tys.join(', ')} (${n})`, 'Plan'); closeDlg(); toast(`${n} ${t('assignments moved')}`); render(); setTimeout(() => ensureDay(today()), 300); } catch (er) { fail(er); } };
}

/* assign many selected cells at once */
function plPickDlg() {
  const sel = S.planSel || {}; const cat = sel.c != null ? sel.c : (categoryList()[0] || ''); const cells = (sel.pick || []).map(k => { const [tab, rk, kid, store] = k.split('|'); return { tab, rowKey: rk + '|' + kid, store }; });
  const single = cells.filter(c => ['tasks', 'reports'].includes(c.tab)); const multi = cells.filter(c => !['tasks', 'reports'].includes(c.tab));
  const newLines = cells.filter(c => c.rowKey.startsWith('rep|') && !S.data.plan[planId(c.rowKey.split('|')[1], c.store, cat)]);
  openDlg(`<h3>${t('Assign')} ${cells.length} ${t('cells')}</h3><p class="note">${esc(cat || t('All categories'))}</p><form id="pkF" class="form" style="grid-template-columns:1fr">
    ${single.length ? `<label class="f">${t('Person')} <span class="note">(${single.length} ${t('task or review cells')})</span>${personSelect('who', '')}</label>` : ''}
    ${newLines.length ? `<div class="f"><span class="note" style="font-weight:600">${t('Days for the new lines')}</span><div class="checks">${DAYS.map(([v, l]) => `<label><input type="checkbox" name="day" value="${v}" checked>${t(l)}</label>`).join('')}</div></div><label class="f">${t('Deadline')}<input type="time" name="due" value="10:00"></label>` : ''}
    ${multi.length ? `<div class="f"><span class="note" style="font-weight:600">${t('People')} <span class="note">(${multi.length} ${t('alert, escalation or KPI cells')})</span></span>${peopleChecks('ppl', [])}</div>` : ''}
    <div class="row"><span style="flex:1"></span><button type="button" class="btn alt" data-act="closeDlg">${t('Cancel')}</button><button class="btn blue">${t('Save')}</button></div></form>`);
  $('#pkF').onsubmit = async e => { e.preventDefault(); const fd = new FormData(e.target); const who = fd.get('who') || ''; const ppl = fd.getAll('ppl'); const days = fd.getAll('day').map(Number); const due = fd.get('due') || '10:00';
    try { for (const c of cells) { const [kind, id] = c.rowKey.split('|'); const row = asRows(c.tab, { p: '' }).find(r => r.key === c.rowKey); if (!row) continue;
        if (c.tab === 'reports') await asSavePlan(row.rid, c.store, cat, n => { n.approval = true; n.reviewer = who; });
        else if (kind === 'rep') { const lid = planId(row.rid, c.store, cat); if (S.data.plan[lid]) await asSavePlan(row.rid, c.store, cat, n => { n.person = who; }); else { const r = reportsAll()[row.rid]; const doc = { processId: r.processId, reportId: row.rid, store: c.store, category: cat, days, due, person: who, reviewer: '', approval: !!(r.tpl && r.tpl.approval), people: {}, times: {}, active: true }; await put('plan/' + lid, doc); S.data.plan[lid] = doc; } }
        else if (kind === 'rule') await asSavePlan(row.rid, c.store, cat, n => { n.people = { ...(n.people || {}), [row.pk]: who }; });
        else await asSaveDoc(AS_TYPE[c.tab], id, c.store, cat, ppl); }
      await logChange('', `Plan: ${cells.length} cells assigned (${cat || 'all categories'})`, 'Plan'); S.planSel.pick = []; S.planSel.picking = false; closeDlg(); toast(t('Saved')); render(); setTimeout(() => ensureDay(today()), 300); } catch (er) { fail(er); } };
}
function plXlsx() {
  const sel = S.planSel || {}; const cat = sel.c != null ? sel.c : (categoryList()[0] || ''); const stores = agencyList().filter(s => !sel.s || s === sel.s); const cols = (sel.s ? [] : ['']).concat(stores);
  const aoa = [[t('Process'), t('Type'), t('Element'), 'ID', ...cols.map(s => s || t('All stores'))]];
  plProcs(sel).forEach(p => plTypes(sel).forEach(tab => asRows(tab, { p: p.id }).forEach(row => aoa.push([p.id, t(typeLabel(tab)), t(row.label), row.id, ...cols.map(s => { if (['rep', 'rule', 'rev'].includes(row.kind) && !s) return ''; const c = asCell(tab, row, s, cat); return c.none === 'noap' ? t('No approval') : c.none ? '' : c.ids.length ? c.ids.map(staffName).join(', ') + (c.inherited ? ' *' : '') : t('Nobody'); })]))));
  const wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(aoa), (cat || 'All').slice(0, 30)); XLSX.writeFile(wb, `Plan ${cat || 'all'}.xlsx`);
}

/* number of alert rows with nobody at all (no All line and no store line) */
function asGapBadge(tab) { let n = 0; activeProcs().forEach(p => (p.alerts || []).filter(a => a.enabled !== false).forEach(a => { if (!Object.values(S.data.assign || {}).some(x => x.type === AS_TYPE[tab] && x.item === a.id && (x.people || []).length)) n++; })); return n ? `<span class="chip c-r">${n}</span>` : ''; }

function asRowOf(key) { const [kind, id] = key.split('|'); const tab = (S.planSel || {}).tab || 'tasks'; return asRows(tab, { p: '' }).find(r => r.key === key) || { kind, id }; }
const peopleChecks = (name, ids) => `<div class="checks" style="max-height:220px;overflow:auto">${usersArr().filter(u => u.active !== false).map(u => `<label><input type="checkbox" name="${name}" value="${esc(u.id)}" ${(ids || []).includes(u.id) ? 'checked' : ''}>${esc(u.name)} <span class="note">${esc(u.role || '')}</span></label>`).join('')}</div>`;
const personSelect = (name, v, blank) => `<select name="${name}"><option value="">${blank || t('Not assigned')}</option>${usersArr().filter(u => u.active !== false).map(u => `<option value="${esc(u.id)}" ${u.id === v ? 'selected' : ''}>${esc(u.name)} · ${esc(u.role || '')}</option>`).join('')}</select>`;
async function asSaveDoc(type, item, store, cat, people) {
  const id = asId(type, item, store, cat); const r = (reportsAll()[item]) || null; const pid = (asElementProc(item) || {}).id || '';
  if (!people.length) { if (S.data.assign[id]) { await S.db.doc('assign/' + id).delete(); delete S.data.assign[id]; } return; }
  const doc = { type, item, processId: pid, store: store || '', category: cat || '', people, at: new Date().toISOString() }; await put('assign/' + id, doc); S.data.assign[id] = doc;
}
const asElementProc = id => activeProcs().find(p => (p.alerts || []).some(a => a.id === id) || (p.kpis || []).some(k => k.id === id) || (p.reports || []).some(r => r.id === id) || (p.rules || []).some(r => r.id === id));
async function asSavePlan(rid, store, cat, change) {
  const id = planId(rid, store, cat); const L = S.data.plan[id]; if (!L) return false; const n = clone(L); change(n); await put('plan/' + id, n); S.data.plan[id] = n; return true;
}
function asCellDlg(b) {
  const tab = b.dataset.tab; const row = asRowOf(b.dataset.row); const store = b.dataset.s || ''; const cat = b.dataset.c || ''; const where = `${store || t('All stores')} · ${cat || t('All categories')}`;
  if (row.kind === 'rep') { const id = planId(row.rid, store, cat); if (S.data.plan[id]) return planForm(id); return planForm(null, { reportId: row.rid, stores: store ? [store] : [], cats: cat ? [cat] : [] }); }
  if (row.kind === 'rule' || row.kind === 'rev') {
    const L = S.data.plan[planId(row.rid, store, cat)] || {};
    openDlg(`<h3>${esc(t(row.label))}</h3><p class="note">${esc(where)}</p><form id="asF" class="form">
      ${row.kind === 'rule' ? `<label class="f full">${t('Person')}${personSelect('who', (L.people || {})[row.pk])}</label>` : `<label class="f full"><span><input type="checkbox" name="ap" ${L.approval ? 'checked' : ''}> ${t('Needs approval')}</span></label><label class="f full">${t('Reviewer')}${personSelect('who', L.reviewer)}</label>`}
      <div class="row full"><span style="flex:1"></span><button type="button" class="btn alt" data-act="closeDlg">${t('Cancel')}</button><button class="btn blue">${t('Save')}</button></div></form>`);
    $('#asF').onsubmit = async e => { e.preventDefault(); const f = e.target; const v = f.elements.namedItem('who').value;
      try { await asSavePlan(row.rid, store, cat, n => { if (row.kind === 'rule') n.people = { ...(n.people || {}), [row.pk]: v }; else { n.approval = !!f.elements.namedItem('ap').checked; n.reviewer = v; } });
        await logChange(row.rid.split('.')[0], `Assign: ${row.id} ${where} ${staffName(v) || 'not assigned'}`, 'Assignments'); closeDlg(); toast(t('Saved')); render(); setTimeout(() => ensureDay(today()), 300); } catch (er) { fail(er); } };
    return;
  }
  const type = AS_TYPE[tab]; const own = asGet(type, row.id, store, cat); const inh = asResolve(type, row.id, store, cat);
  openDlg(`<h3>${esc(t(row.label))}</h3><p class="note">${esc(row.id)} · ${esc(where)}</p>${!own && inh.people.length ? `<p class="note">${t('Now from the All stores column')}: ${esc(inh.people.map(staffName).join(', '))}</p>` : ''}
    <form id="asF" class="form"><div class="f full"><span class="note" style="font-weight:600">${t(tab === 'kpis' ? 'Owner' : 'People')}</span>${peopleChecks('who', own ? own.people : [])}</div>
    <p class="note full">${t('Leave all unticked to remove this cell; the All stores column then applies.')}</p>
    <div class="row full"><span style="flex:1"></span><button type="button" class="btn alt" data-act="closeDlg">${t('Cancel')}</button><button class="btn blue">${t('Save')}</button></div></form>`);
  $('#asF').onsubmit = async e => { e.preventDefault(); const ids = new FormData(e.target).getAll('who');
    try { await asSaveDoc(type, row.id, store, cat, ids); await logChange((asElementProc(row.id) || {}).id || '', `Assign ${type}: ${row.id} ${where} ${ids.map(staffName).join(', ') || 'removed'}`, 'Assignments'); closeDlg(); toast(t('Saved')); render(); } catch (er) { fail(er); } };
}
function asFillDlg(b) {
  const tab = b.dataset.tab; const row = asRowOf(b.dataset.row); const cat = b.dataset.c || '';
  if (row.kind === 'rep') return planForm(null, { reportId: row.rid, cats: cat ? [cat] : [] });
  const isPlan = row.kind === 'rule' || row.kind === 'rev'; const stores = agencyList().filter(s => !isPlan || S.data.plan[planId(row.rid, s, cat)]);
  openDlg(`<h3>${t('Fill the row')}: ${esc(t(row.label))}</h3><p class="note">${esc(cat || t('All categories'))}</p><form id="asF" class="form">
    ${isPlan ? (row.kind === 'rev' ? `<label class="f full"><span><input type="checkbox" name="ap" checked> ${t('Needs approval')}</span></label>` : '') + `<label class="f full">${t(row.kind === 'rev' ? 'Reviewer' : 'Person')}${personSelect('who', '')}</label>` : `<div class="f full"><span class="note" style="font-weight:600">${t('People')}</span>${peopleChecks('who', [])}</div>`}
    <div class="f full"><span class="note" style="font-weight:600">${t('Stores')}</span><div class="checks">${isPlan ? '' : `<label><input type="checkbox" name="st" value=""><b>${t('All stores')}</b></label>`}${stores.map(s => `<label><input type="checkbox" name="st" value="${esc(s)}">${esc(s)}</label>`).join('')}</div>${isPlan && !stores.length ? `<p class="note">${t('Add the report lines first in the Tasks tab.')}</p>` : ''}</div>
    <div class="row full"><span style="flex:1"></span><button type="button" class="btn alt" data-act="closeDlg">${t('Cancel')}</button><button class="btn blue">${t('Save')}</button></div></form>`);
  $('#asF').onsubmit = async e => { e.preventDefault(); const f = e.target; const fd = new FormData(f); const sts = fd.getAll('st'); if (!sts.length) { toast(t('Choose at least one store.')); return; }
    try { if (isPlan) { const v = fd.get('who') || ''; for (const s of sts) await asSavePlan(row.rid, s, cat, n => { if (row.kind === 'rule') n.people = { ...(n.people || {}), [row.pk]: v }; else { n.approval = !!f.elements.namedItem('ap').checked; n.reviewer = v; } }); }
      else { const ids = fd.getAll('who'); for (const s of sts) await asSaveDoc(AS_TYPE[tab], row.id, s, cat, ids); }
      await logChange((asElementProc(row.id) || {}).id || '', `Assign: ${row.id} ${cat || 'all'} ${sts.map(s => s || 'all stores').join(', ')}`, 'Assignments'); closeDlg(); toast(t('Saved')); render(); setTimeout(() => ensureDay(today()), 300); } catch (er) { fail(er); } };
}
function asXlsx(tab) {
  const sel = S.planSel || {}; const cat = sel.c != null ? sel.c : (categoryList()[0] || ''); const stores = agencyList().filter(s => !sel.s || s === sel.s); const cols = (AS_TYPE[tab] && !sel.s ? [''] : []).concat(stores);
  const rows = asRows(tab, { ...sel, c: cat }); const aoa = [[t('Element'), 'ID', ...cols.map(s => s || t('All stores'))]];
  rows.forEach(row => aoa.push([t(row.label), row.id, ...cols.map(s => { const c = asCell(tab, row, s, cat); return c.none === 'noap' ? t('No approval') : c.none ? '' : c.ids.length ? c.ids.map(staffName).join(', ') + (c.inherited ? ' *' : '') : t('Not assigned'); })]));
  const wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(aoa), (t(PL_TABS.find(x => x[0] === tab)[1]) + ' ' + (cat || '')).slice(0, 30)); XLSX.writeFile(wb, `Assignments ${tab} ${cat || 'all'}.xlsx`);
}

/* alerts follow the assignments: people, not roles */
function alertFor(a, u) {
  if (Array.isArray(a.to)) return a.to.includes(u.id) || (a.escalated && (a.escTo || []).includes(u.id));
  return (a.notify === u.role || (a.escalated && a.escalateTo === u.role)) && (!a.location || !u.locations || !u.locations.length || u.locations.includes(a.location));
}
const alertWho = a => Array.isArray(a.to) ? (a.to.map(staffName).filter(Boolean).join(', ') || `<span class="na">${t('Not assigned')}</span>`) : esc(a.notify || '');
const alertEscWho = a => Array.isArray(a.escTo) ? (a.escTo.map(staffName).filter(Boolean).join(', ') || t('Not assigned')) : (a.escalateTo || '');
async function escalateDue() {
  const now = Date.now();
  for (const [id, a] of Object.entries(S.data.alerts || {})) {
    if (a.status !== 'open' || a.escalated || !a.escalateAt || Date.parse(a.escalateAt) > now) continue;
    const n = { ...a, escalated: true, escalatedAt: new Date().toISOString() }; await put('alerts/' + id, n); S.data.alerts[id] = n;
    const to = Array.isArray(a.escTo) ? emailsForIds(a.escTo) : emailsFor([a.escalateTo], a.location);
    if (to.length) await mailTo('esc_' + id, to, `[${t('Escalation')}] ${a.processId} ${a.text}${a.location ? ' (' + a.location + ')' : ''}`, `${a.text}\n${a.details || ''}\n\n${t('Raised')}: ${a.at}\n${t('Sent to')}: ${Array.isArray(a.to) ? a.to.map(staffName).join(', ') : a.notify}`, { kind: 'escalation', alertDoc: id, test: !!a.test });
  }
}

const isClosedFu = f => ['done', 'late_done', 'cancelled'].includes(fuState(f));
function inScopePlan(x) { const sc = scopeIds(); return [x.person, x.reviewer].concat(Object.values(x.people || {})).some(id => id && sc.has(id)); }
function planForm(id, preset) {
  const reps = Object.values(reportsAll()).filter(r => S.data.processes[r.processId] && pmode(S.data.processes[r.processId]) !== 'retired');
  const x = id ? { id, ...S.data.plan[id] } : { reportId: (preset && preset.reportId) || (reps[0] || {}).id, days: [1, 2, 3, 4, 5, 6], due: '10:00', active: true, people: {}, times: {} }; const pre = preset || {};
  const draw = rid => { const r = reportsAll()[rid] || {}; const rk = ruleKeys(rid); const us = usersArr().filter(u => u.active !== false);
    const sel = (n, v, blank) => `<select name="${n}"><option value="">${blank}</option>${us.map(u => `<option value="${esc(u.id)}" ${u.id === v ? 'selected' : ''}>${esc(u.name)}${u.role ? ' · ' + esc(u.role) : ''}</option>`).join('')}</select>`;
    if (!id) return `<div class="f full"><span class="note" style="font-weight:600">${t('Stores')} <span class="note">(${t('one line per store and category')})</span></span><div class="checks">${agencyList().map(a => `<label><input type="checkbox" name="stores" value="${esc(a)}" ${(pre.stores || []).includes(a) ? 'checked' : ''}>${esc(a)}</label>`).join('')}</div></div>
    <div class="f full"><span class="note" style="font-weight:600">${t('Categories')}</span><div class="checks">${categoryList().map(a => `<label><input type="checkbox" name="cats" value="${esc(a)}" ${(pre.cats || []).includes(a) ? 'checked' : ''}>${esc(a)}</label>`).join('')}</div></div>` + rest();
    return `<label class="f">${t('Store')}<select name="store"><option value="">${t('All or none')}</option>${agencyList().map(a => `<option ${a === x.store ? 'selected' : ''}>${esc(a)}</option>`).join('')}</select></label>
    <label class="f">${t('Category')}<select name="category"><option value="">${t('All or none')}</option>${categoryList().map(a => `<option ${a === x.category ? 'selected' : ''}>${esc(a)}</option>`).join('')}</select></label>` + rest();
    function rest() { return `
    <div class="f full"><span class="note" style="font-weight:600">${t('Days')}</span><div class="checks">${DAYS.map(dd => `<label><input type="checkbox" name="day" value="${dd[0]}" ${(x.days || []).includes(dd[0]) ? 'checked' : ''}>${t(dd[1])}</label>`).join('')}</div></div>
    <label class="f">${t('Deadline')}<input type="time" name="due" value="${esc(x.due || r.dueTime || '10:00')}"></label>
    <label class="f">${t('Done by')} <span class="note">(${esc(r.preparedBy || '')})</span>${sel('person', x.person, t('Not assigned'))}</label>
    <label class="f"><span><input type="checkbox" name="approval" ${(x.approval != null ? x.approval : (r.tpl || {}).approval) ? 'checked' : ''}> ${t('Needs approval')}</span></label>
    <label class="f">${t('Reviewer')} <span class="note">(${esc(r.reviewedBy || '')})</span>${sel('reviewer', x.reviewer, t('By role'))}</label>
    ${Object.entries(rk.people).map(([k, l]) => `<label class="f">${esc(l)}${sel('pp_' + k, (x.people || {})[k], t('Not assigned'))}</label>`).join('')}
    ${Object.entries(rk.times).map(([k, l]) => `<label class="f">${esc(l)}<input type="time" name="tt_${k}" value="${esc((x.times || {})[k] || '10:00')}"></label>`).join('')}
    <label class="f"><span><input type="checkbox" name="active" ${x.active !== false ? 'checked' : ''}> ${t('Active')}</span></label>`; } };
  openDlg(`<h3>${id ? t('Edit the line') : t('Add a line')}</h3><form id="plF" class="form">
    <label class="f full">${t('Report')}<select name="reportId" id="plRep">${reps.map(r => `<option value="${esc(r.id)}" ${r.id === x.reportId ? 'selected' : ''}>${esc(r.id + ' ' + r.name)}</option>`).join('')}</select></label>
    <div id="plBody" class="form full" style="padding:0">${draw(x.reportId)}</div>
    <div class="row full">${id ? `<button type="button" class="btn alt" data-act="plDel" data-id="${esc(id)}">${t('Remove')}</button>` : ''}<span style="flex:1"></span><button type="button" class="btn alt" data-act="closeDlg">${t('Cancel')}</button><button class="btn blue">${t('Save')}</button></div></form>`);
  $('#plRep').onchange = e => { x.reportId = e.target.value; $('#plBody').innerHTML = draw(x.reportId); };
  $('#plF').onsubmit = async e => {
    e.preventDefault(); const f = e.target; const fd = new FormData(f); const v = Object.fromEntries(fd.entries()); const r = reportsAll()[v.reportId] || {};
    const people = {}, times = {}; Object.keys(v).forEach(k => { if (k.startsWith('pp_')) people[k.slice(3)] = v[k]; if (k.startsWith('tt_')) times[k.slice(3)] = v[k]; });
    const base = { processId: r.processId, reportId: v.reportId, days: fd.getAll('day').map(Number), due: v.due || '', person: v.person || '', reviewer: v.reviewer || '', approval: !!f.elements.namedItem('approval').checked, people, times, active: !!f.elements.namedItem('active').checked };
    if (!id) {
      const stores = fd.getAll('stores'); const cats = fd.getAll('cats');
      if (!stores.length || !cats.length) { toast(t('Choose at least one store and one category.')); return; }
      let n = 0, skip = 0; try { for (const s of stores) for (const c of cats) { const lid = `${slug(v.reportId)}__${slug(s || 'all')}_${slug(c || 'all')}`; if (S.data.plan[lid]) { skip++; continue; } const doc = { ...base, store: s, category: c }; await put('plan/' + lid, doc); S.data.plan[lid] = doc; n++; }
        await logChange(r.processId, `Plan: ${n} lines added for ${v.reportId} (${stores.join(', ')} · ${cats.join(', ')}) ${daysText(base.days)} ${base.due} ${staffName(base.person) || 'not assigned'}`, 'Plan');
        $('#dlg').close(); toast(`${n} ${t('lines added')}${skip ? ` · ${skip} ${t('already in the plan')}` : ''}`); render(); setTimeout(() => ensureDay(today()), 400); } catch (er) { fail(er); }
      return;
    }
    const nid = `${slug(v.reportId)}__${slug(v.store || 'all')}_${slug(v.category || 'all')}`;
    if (nid !== id && S.data.plan[nid]) { toast(t('This report already has a line for this store and category.')); return; }
    const doc = { ...base, store: v.store || '', category: v.category || '' };
    try { if (id && id !== nid) await S.db.doc('plan/' + id).delete(); await put('plan/' + nid, doc); await logChange(doc.processId, `Plan: ${doc.reportId} ${doc.store} ${doc.category} ${daysText(doc.days)} ${doc.due} ${staffName(doc.person) || 'by role'}`, 'Plan'); $('#dlg').close(); toast(t('Saved')); render(); setTimeout(() => ensureDay(today()), 400); } catch (er) { fail(er); }
  };
}

/* ---------- uploads with a template ---------- */
function rowsToLines(rows, tpl) { const cols = (tpl.columns || []).filter(c => c.fate === 'keep').map(c => c.key); return { cols, lines: rows.map(o => cols.map(k => o[k] == null ? null : o[k])) }; }
async function linesObjOf(up) { const parts = up.parts || 1; let cols = null, lines = []; for (let i = 0; i < parts; i++) { const d = await S.db.doc('uploadlines/' + up.id + (i ? '~' + i : '')).get(); if (d.exists) { const x = d.data(); cols = cols || x.cols; lines = lines.concat(x.lines || []); } } return L.lineObjs(cols || [], lines); }
function tplPreview(u, r) {
  const res = L.parseTemplate(u.table, r.tpl, { store: u.loc, whMap: whMap() }); u.parsed = res; const p = S.data.processes[r.processId];
  if (res.missing.length) return `<div class="warnbox"><b>${t('This file does not follow the template.')}</b><div>${t('Missing columns')}: ${esc(res.missing.join(', '))}</div><div>${t('Download the template from this page and use the same column names.')}</div></div>`;
  const code = catCode(u.cat); const otherCat = (r.tpl.columns || []).some(c => c.key === 'cat') && u.cat ? res.rows.filter(o => o.cat && o.cat !== code).length : 0;
  const warn = [];
  if (res.errorCount) warn.push(`${res.errorCount} ${t('values are not allowed')}: ${res.errors.slice(0, 6).map(e => `${t('row')} ${e.row} ${esc(e.col)} “${esc(e.value)}”`).join(', ')}`);
  const wg = {}; res.warnings.forEach(w => { (wg[w.msg] = wg[w.msg] || []).push(w); });
  Object.entries(wg).forEach(([m, ws]) => warn.push(`${ws.length} ${t('lines')}: ${esc(t(m))} (${esc(ws.slice(0, 5).map(x => x.item).join(', '))})`));
  if (otherCat) warn.push(`${otherCat} ${t('lines have another category than')} ${esc(u.cat)} (${esc(code)})`);
  const counts = Object.entries(res.counts).map(([k, m]) => Object.entries(m).filter(([v]) => v).map(([v, n]) => `<span class="chip">${n} ${esc(t(v))}</span>`).join(' ')).join(' ');
  const rules = ((p && p.rules) || []).filter(x => x.reportId === r.id && x.enabled !== false);
  const eff = rules.map(ru => { const sel = res.rows.filter(o => L.matchConds(o, ru.when, r.tpl)); if (ru.action === 'alert') { const a = (p.alerts || []).find(x => x.id === ru.alertId) || {}; return `<div class="alertline"><span class="chip ${sel.length ? sevClass(a.severity) : ''}">${sel.length}</span> <b>${esc(a.trigger || ru.alertId)}</b><div class="note">${t('Alert to')} ${esc(a.notify || '')}</div></div>`; }
    const g = L.groupRows(sel, csv(ru.groupBy)); return `<div class="alertline"><span class="chip ${g.size ? 'c-b' : ''}">${g.size}</span> <b>${esc(ru.title)}</b><div class="note">${t('Tasks for')} ${esc(ru.assignLabel || ru.role || '')}</div></div>`; }).join('');
  const ru3 = rules.find(x => x.action === 'task'); let groups = '';
  if (ru3) { const sel = res.rows.filter(o => L.matchConds(o, ru3.when, r.tpl)); const g = [...L.groupRows(sel, csv(ru3.groupBy)).entries()].sort((a, b) => a[0].localeCompare(b[0], undefined, { numeric: true })); const sums = csv(ru3.sum);
    groups = `<div><h4>${esc(ru3.title)} (${g.length})</h4><div class="scroll tbl" style="max-height:340px;overflow:auto"><table><thead><tr>${csv(ru3.groupBy).map(k => `<th>${esc(colName(r.tpl, k))}</th>`).join('')}<th class="n">${t('Lines')}</th>${sums.map(k => `<th class="n">${esc(colName(r.tpl, k))}</th>`).join('')}</tr></thead><tbody>${g.map(([k, ls]) => `<tr>${k.split('|').map(v => `<td>${esc(v)}</td>`).join('')}<td class="n">${ls.length}</td>${sums.map(sk => `<td class="n">${fmtNum(ls.reduce((s, o) => s + (o[sk] || 0), 0))}</td>`).join('')}</tr>`).join('')}</tbody></table></div></div>`; }
  return `<div class="pv"><h3>${esc(u.fileName)} · ${res.rows.length} ${t('lines')}${u.loc ? ' · ' + esc(u.loc) : ''}${u.cat ? ' · ' + esc(u.cat) : ''}</h3><div class="row">${counts}</div>
    ${warn.length ? `<div class="warnbox">${warn.map(w => `<div>${w}</div>`).join('')}</div>` : `<p class="okline">${ico('check', 16)} ${t('The file follows the template.')}</p>`}
    ${r.kind === 'kpi_stock' ? `<p class="note">${t('Week')} ${L.isoWeek(u.date).week}. ${t('The KPIs are calculated when you save. Items left out: status Supplier OOS in this file, plus the AOR lines with status OOS during the week.')}</p>` : ''}
    <div class="grid g2" style="margin-top:12px">${groups}<div>${eff ? `<h4>${t('What happens when you save')}</h4>${eff}` : ''}</div></div>
    <div class="row" style="margin-top:14px"><button class="btn blue" data-act="uSave">${r.kind === 'kpi_stock' ? t('Calculate and save') : t('Check and save')}</button></div></div>`;
}
const colName = (tpl, k) => ((tpl.columns || []).find(c => c.key === k) || {}).name || k;
const fmtNum = v => Math.abs(v) >= 1000 ? Math.round(v).toLocaleString('fr-FR') : String(Math.round(v * 100) / 100);
async function saveTplUpload(u, r, p, base) {
  const res = u.parsed || L.parseTemplate(u.table, r.tpl, { store: u.loc, whMap: whMap() });
  if (res.missing.length) { toast(t('This file does not follow the template.')); return false; }
  if (res.errorCount && !(await confirmDlg(t('Values not allowed'), `${res.errorCount} ${t('values are not allowed. The audit check will fail. Save anyway?')}`))) return false;
  if (res.warningCount && !(await confirmDlg(t('Lines to check'), `${res.warningCount} ${t('lines need attention. Save anyway?')}`))) return false;
  const sc = r.tpl.scope || {}; const store = sc.store ? u.loc : ''; const cat = sc.category ? (u.cat || '') : '';
  const id = `${r.id}_${u.date}_${slotKey(store, cat)}`; const old = S.data.uploads[id];
  const keep = r.tpl.storage === 'lines' ? res.rows : r.tpl.storage === 'exceptions' ? res.rows.filter(o => r.tpl.keepWhen ? L.matchConds(o, r.tpl.keepWhen, r.tpl) : true) : [];
  if (r.tpl.storage === 'lines' && (r.tpl.columns || []).some(c => c.key === 'store')) { const canon = l => settings().locations.find(x => L.norm(x) === L.norm(l)) || l; keep.forEach(o => { o.store = canon(o.store || ''); }); }
  const ln = rowsToLines(keep, r.tpl); const parts = ln.lines.length ? await putLines(id, ln.cols, ln.lines) : 0;
  const sl = slotsOf(r, null, u.date).find(x => x.loc === store && x.cat === cat); const needAp = sl ? !!sl.approval : !!r.tpl.approval;
  let fileRef = null; try { if (S.assets && u.file && u.file.size < 15e6) { const a = await S.assets.upload(u.file); fileRef = a && (a.url || a.id) ? { id: a.id || '', url: a.url || '', name: u.fileName } : null; } } catch (e) { console.error(e); }
  const doc = { ...base, id, location: store, category: cat, parts, kept: ln.lines.length, stats: { lines: res.rows.length, counts: res.counts, errors: res.errorCount, warnings: res.warningCount, trucks: 0 }, file: fileRef || (old && old.file) || null,
    firstAt: old ? (old.firstAt || old.at) : base.at, firstOnTime: old ? (old.firstOnTime != null ? old.firstOnTime : old.onTime) : base.onTime, returns: old ? (old.returns || 0) : 0, apHistory: old ? (old.apHistory || []) : [], approval: needAp ? { status: 'waiting' } : null };
  const ccount = (res.counts || {}); Object.entries(ccount).forEach(([k, m]) => Object.entries(m).forEach(([v, n]) => { doc.stats['n_' + L.norm(v).replace(/ /g, '_')] = n; }));
  await put('uploads/' + id, doc); S.data.uploads[id] = doc;
  await runRules(p, r, u.date, store, cat, res.rows, doc);
  if (r.kind === 'kpi_stock') await kpiFromRows(p, res.rows, u.date, cat, id);
  await rematch(p, u.date);
  return true;
}
/* ---------- rules ---------- */
async function runRules(p, r, date, store, cat, rows, up) {
  const sl = slotsOf(r, null, date).find(x => x.loc === store && x.cat === cat) || {}; const pl = sl.pid ? S.data.plan[sl.pid] || {} : {};
  const rules = (p.rules || []).filter(x => x.reportId === r.id && x.enabled !== false); let trucks = 0; const mails = {};
  const base = `${up.id}__`; const keepIds = new Set();
  for (const ru of rules) {
    const sel = rows.filter(o => L.matchConds(o, ru.when, r.tpl));
    if (ru.action === 'alert') { const a = (p.alerts || []).find(x => x.id === ru.alertId && x.enabled !== false); if (a && sel.length) await raiseAlert(a, p, { date, location: store, suffix: '_' + slug(cat), extra: { category: cat, count: sel.length, uploadId: up.id, ruleId: ru.id }, details: `${cat ? cat + ' · ' : ''}${sel.length} ${t('lines')}: ` + sel.slice(0, 30).map(o => (o.item || '') + (o.desc ? ' ' + o.desc : '')).join('; ') }); continue; }
    const keys = csv(ru.groupBy); const sums = csv(ru.sum); const g = L.groupRows(sel, keys); if (ru.groupBy && csv(ru.groupBy)[0] === 'truck') trucks = Math.max(trucks, new Set(sel.map(o => o.truck)).size);
    let who = (pl.people || {})[ru.assignKey] || ''; if (!who && ru.role) { const m = usersArr().filter(u => u.active !== false && roleMatch(u, ru.role) && inUserScope(u, store, cat)); if (m.length === 1) who = m[0].id; } const due = (pl.times || {})[ru.dueKey] || sl.due || r.dueTime || '';
    for (const [k, ls] of g.entries()) {
      const id = base + slug(ru.id) + '__' + slug(k); keepIds.add(id); const old = S.data.followups[id] || {}; const group = {}; keys.forEach((kk, i) => { group[kk] = k.split('|')[i]; });
      const doc = { processId: p.id, reportId: r.id, ruleId: ru.id, uploadId: up.id, date, store, category: cat, title: ru.title, label: [store, cat].concat(Object.values(group)).filter(Boolean).join(' · '), group, field: ru.field, fieldLabel: ru.fieldLabel, assignee: old.assignee || who, role: ru.role || '', due, approval: !!ru.approval, reviewer: '', reviewerRole: ru.reviewerRole || '',
        sums: Object.fromEntries(sums.map(s => [s, round2(ls.reduce((a, o) => a + (o[s] || 0), 0))])), nLines: ls.length, lines: ls.slice(0, 120).map(o => [o.item || '', o.desc || '', o.qty ?? '', o.class || '', o.supplier || '', o.load ?? '', o.weight ?? '']),
        value: old.value || null, ap: old.ap || null, returns: old.returns || 0, cancelled: old.cancelled || null, history: old.history || [], test: pmode(p) === 'test', createdAt: old.createdAt || new Date().toISOString(), updatedAt: new Date().toISOString() };
      await put('followups/' + id, doc); S.data.followups[id] = doc;
      const to = who ? emailsForIds([who]) : emailsFor([ru.role], store); const mk = to.join(',') + '|' + ru.title; (mails[mk] = mails[mk] || { to, title: ru.title, due, items: [] }).items.push(doc.label);
    }
  }
  for (const [id, f] of Object.entries(S.data.followups)) if (id.startsWith(base) && !keepIds.has(id) && !(f.value && f.value.no)) { try { await S.db.doc('followups/' + id).delete(); } catch (e) {} delete S.data.followups[id]; }
  if (trucks) { up.stats.trucks = trucks; await put('uploads/' + up.id, up); }
  for (const m of Object.values(mails)) await mailTo(`fu_${up.id}_${slug(m.title)}`, m.to, `${p.id} ${m.title}: ${store} ${cat} (${m.items.length}) ${t('before')} ${m.due}`, m.items.join('\n'), { kind: 'followup', test: pmode(p) === 'test' });
}

/* ---------- follow ups page (truck orders for PRC001) ---------- */
/* a follow up without a person takes the person of its plan line (store and category) as it is now */
function fuWho(f) { if (f.assignee) return f.assignee; const p = S.data.processes[f.processId]; const ru = p && (p.rules || []).find(x => x.id === f.ruleId); const L = ru && S.data.plan[planId(f.reportId, f.store, f.category)]; const id = L && (L.people || {})[ru.assignKey]; return id && S.data.staff[id] ? id : ''; }
function canFu(f) { if (S.admin) return true; const me = myStaff(); if (!me) return false; const w = fuWho(f); if (w) return w === me.id || scopeIds().has(w); return inScopeFu(f); }
function inScopeFu(f) { const sc = scopeIds(); const w = fuWho(f); if (w && sc.has(w)) return true; const pl = Object.values(S.data.plan || {}).find(x => x.reportId === f.reportId && x.store === f.store && x.category === f.category); if (pl && pl.person && sc.has(pl.person)) return true; return false; }
function viewFollowups() {
  const sel = S.ordSel = S.ordSel || {}; const d = sel.d || today();
  const all = Object.entries(S.data.followups || {}).map(([id, f]) => ({ id, ...f }));
  let list = all.filter(f => (f.date === d || (sel.open && !isClosedFu(f))) && (fullView() || inScopeFu(f))); if (sel.s) list = list.filter(f => f.store === sel.s);
  const groups = {}; list.forEach(f => { (groups[f.uploadId] = groups[f.uploadId] || []).push(f); });
  const stores = [...new Set(all.map(f => f.store))].sort(); const done = list.filter(isClosedFu).length; const late = list.filter(f => ['late', 'late_done'].includes(fuState(f))).length;
  const cell = f => { const can = canFu(f); const v = f.value; const st = fuState(f);
    if (st === 'cancelled') return `<span class="chip">${t('Cancelled')}</span>`;
    if (v && v.no) return `<div class="done-no"><b>${esc(v.no)}</b><span class="note">${esc(v.time || '')} ${esc(staffName(v.by) || '')}</span>${v.onTime ? '' : `<span class="chip c-a">${t('Late')}</span>`}${can ? ` <a href="#" data-act="fuClear" data-id="${esc(f.id)}">${t('Change')}</a>` : ''}</div>`;
    return can ? `<div class="inline"><input placeholder="${esc(t(f.fieldLabel || 'Number'))}" data-fuk="${esc(f.id)}"><button class="btn sm blue" data-act="fuSave" data-id="${esc(f.id)}">${t('Save')}</button></div>` : `<span class="note">${t('Waiting')}</span>`; };
  const body = Object.entries(groups).sort((a, b) => (a[1][0].date + a[1][0].store + a[1][0].category).localeCompare(b[1][0].date + b[1][0].store + b[1][0].category)).map(([uid, fs]) => {
    const f0 = fs[0]; const rules = [...new Set(fs.map(f => f.ruleId))]; const p = S.data.processes[f0.processId] || {}; const ruleOf = id => (p.rules || []).find(x => x.id === id) || {};
    const primKey = csv(ruleOf(rules[0]).groupBy)[0] || ''; const prims = [...new Set(fs.map(f => (f.group || {})[primKey] || ''))].sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
    const tpl = (reportsAll()[f0.reportId] || {}).tpl || {};
    const rowsHtml = prims.map(pv => { const per = rules.map(rid => fs.filter(f => f.ruleId === rid && (f.group || {})[primKey] === pv)); const n = Math.max(1, ...per.map(x => x.length)); const any = fs.find(f => (f.group || {})[primKey] === pv && csv(ruleOf(f.ruleId).groupBy).length === 1) || fs.find(f => (f.group || {})[primKey] === pv);
      return Array.from({ length: n }, (_, i) => `<tr>${i === 0 ? `<td rowspan="${n}"><a href="#" data-act="fuLines" data-id="${esc(any.id)}"><b>${esc(pv)}</b></a></td><td class="n" rowspan="${n}">${any.nLines}</td>${Object.entries(any.sums || {}).map(([k, v]) => `<td class="n" rowspan="${n}">${k === 'weight' ? (v / 1000).toFixed(1) + ' t' : v.toFixed(2)}</td>`).join('')}` : ''}${per.map(arr => { const f = arr[i]; if (!f) return i === 0 ? '<td></td>' : ''; const sub = Object.entries(f.group || {}).filter(([k]) => k !== primKey).map(([, v]) => v).join(' '); const span = arr.length === 1 && n > 1 ? ` rowspan="${n}"` : ''; if (arr.length === 1 && i > 0) return ''; return `<td${span}>${sub ? `<div class="note">${esc(sub)}</div>` : ''}${cell(f)}</td>`; }).join('')}${i === 0 ? `<td rowspan="${n}">${stateChip(per.flat().every(isClosedFu) ? (per.flat().every(f => fuState(f) === 'done' || fuState(f) === 'cancelled') ? 'done' : 'late_done') : per.flat().some(f => fuState(f) === 'late') ? 'late' : 'todo')}${S.admin || reviews({ approval: true, reviewer: '', reviewerRole: (reportsAll()[f0.reportId] || {}).reviewedBy, store: f0.store, category: f0.category }, myStaff() || {}) ? ` <a href="#" class="note" data-act="fuCancelGroup" data-u="${esc(uid)}" data-v="${esc(pv)}" data-k="${esc(primKey)}">${t('Cancel')}</a>` : ''}</td>` : ''}</tr>`).join(''); }).join('');
    const sumCols = Object.keys((fs.find(f => f.sums) || {}).sums || {});
    return `<div class="card" style="margin-bottom:16px"><div class="row" style="justify-content:space-between;align-items:center"><div><h2 style="margin:0">${esc([f0.store, f0.category].filter(Boolean).join(' · '))}</h2><div class="note">${esc(fmtDate(f0.date))} · ${esc(f0.reportId)} · ${t('Deadline')} ${esc(f0.due || '')} · ${rules.map(rid => `${esc(ruleOf(rid).title || rid)}: ${esc(staffName((fs.find(f => f.ruleId === rid) || {}).assignee) || t('By role'))}`).join(' · ')}</div></div>
      <button class="btn sm alt" data-act="fuXlsx" data-u="${esc(uid)}">${ico('upload')}${t('Excel for data entry')}</button></div>
      <div class="scroll tbl" style="margin-top:12px"><table class="orders"><thead><tr><th>${esc(colName(tpl, primKey))}</th><th class="n">${t('Lines')}</th>${sumCols.map(k => `<th class="n">${esc(t(colName(tpl, k)))}</th>`).join('')}${rules.map(rid => `<th>${esc(t(ruleOf(rid).fieldLabel || ruleOf(rid).title || rid))}</th>`).join('')}<th>${t('Status')}</th></tr></thead><tbody>${rowsHtml}</tbody></table></div></div>`; }).join('');
  return `<div class="pagehead"><div><h1>${t('Follow ups')}</h1><p>${t('Tasks created by the rules from an upload, for example one PO per truck and supplier and one SO transport per truck, before the deadline.')}</p></div></div>
  <div class="row" style="margin-bottom:16px;align-items:flex-end"><label class="f">${t('Date')}<input type="date" id="ordDate" value="${d}"></label><label class="f">${t('Store')}<select id="ordStore"><option value="">${t('All stores')}</option>${stores.map(s => `<option ${s === sel.s ? 'selected' : ''}>${esc(s)}</option>`).join('')}</select></label>
    <label class="f"><span><input type="checkbox" id="ordOpen" ${sel.open ? 'checked' : ''}> ${t('Show all open follow ups')}</span></label></div>
  <div class="grid g4" style="margin-bottom:18px"><div class="card stat"><div class="ic">${ico('orders')}</div><div><b>${list.length}</b><span>${t('Follow up tasks')}</span></div></div>
    <div class="card stat ok"><div class="ic">${ico('check')}</div><div><b>${done}</b><span>${t('Done')}</span></div></div>
    <div class="card stat"><div class="ic">${ico('reports')}</div><div><b>${list.length - done}</b><span>${t('To do')}</span></div></div>
    <div class="card stat ${late ? 'warn' : 'ok'}"><div class="ic">${ico('alerts')}</div><div><b>${late}</b><span>${t('Late')}</span></div></div></div>
  ${body || `<div class="empty">${t('No follow up on this day. They appear when a report with rules is uploaded.')}</div>`}`;
}
async function fuSave(id) {
  const f = clone(S.data.followups[id]); if (!f) return; const inp = [...document.querySelectorAll('[data-fuk]')].find(e => e.dataset.fuk === id); const no = (inp && inp.value || '').trim(); if (!no) { toast(t('Type the number first.')); return; }
  const np = nowParts(); const ms = myStaff(); f.value = { no, at: new Date().toISOString(), time: np.time + (np.date !== f.date ? ' ' + fmtDate(np.date).slice(0, 5) : ''), by: ms ? ms.id : (S.uid || ''), onTime: f.firstOnTime != null ? f.firstOnTime : !isLate(f.date, f.due) };
  if (f.firstOnTime == null) f.firstOnTime = f.value.onTime; if (f.approval) f.ap = { status: 'waiting' };
  try { await put('followups/' + id, f); S.data.followups[id] = f; toast(t('Saved')); render(); } catch (e) { fail(e); }
}
async function fuClear(id) { const f = clone(S.data.followups[id]); if (!f) return; f.value = null; try { await put('followups/' + id, f); S.data.followups[id] = f; render(); } catch (e) { fail(e); } }
async function fuCancelGroup(uid, pv, key) {
  const v = await ask(t('Cancel'), [{ name: 'why', label: t('Reason'), type: 'textarea', required: true }], t('Cancel')); if (!v) return;
  const rec = { by: (myStaff() || {}).id || S.uid, at: new Date().toISOString(), why: v.why };
  try { for (const [id, f] of Object.entries(S.data.followups)) if (f.uploadId === uid && (f.group || {})[key] === pv) await put('followups/' + id, { ...f, cancelled: rec }); toast(t('Saved')); render(); } catch (e) { fail(e); }
}
function fuLinesDlg(id) { const f = S.data.followups[id]; if (!f) return;
  openDlg(`<h3>${esc(f.label)}</h3><p class="note">${esc(fmtDate(f.date))} · ${f.nLines} ${t('lines')}${f.sums ? ' · ' + Object.entries(f.sums).map(([k, v]) => k === 'weight' ? (v / 1000).toFixed(1) + ' t' : `${v} ${k}`).join(' · ') : ''}</p>
  <div class="scroll" style="max-height:55vh;overflow:auto"><table><thead><tr><th>${t('Item code')}</th><th>${t('Description')}</th><th class="n">${t('Quantity')}</th><th>${t('Class')}</th><th>${t('Supplier')}</th><th class="n">${t('Weight')}</th></tr></thead><tbody>${(f.lines || []).map(l => `<tr><td>${esc(l[0])}</td><td>${esc(l[1])}</td><td class="n">${esc(l[2] ?? '')}</td><td>${esc(l[3])}</td><td>${esc(l[4])}</td><td class="n">${esc(l[6] ?? '')}</td></tr>`).join('')}</tbody></table></div>
  <div class="row"><button class="btn alt" data-act="closeDlg">${t('Close')}</button></div>`); }
function fuXlsx(uid) {
  const fs = Object.values(S.data.followups).filter(f => f.uploadId === uid); if (!fs.length) return; const f0 = fs[0];
  const byRule = {}; fs.forEach(f => { (byRule[f.ruleId] = byRule[f.ruleId] || []).push(f); }); const rids = Object.keys(byRule); const main = byRule[rids.find(r => byRule[r].some(f => Object.keys(f.group || {}).length > 1)) || rids[0]];
  const aoa = [Object.keys(main[0].group || {}).concat(['Item Code', 'Description', 'Quantity', 'Class', 'Supplier', 'Weight kg']).concat(rids.map(r => (byRule[r][0].fieldLabel || r)))];
  main.sort((a, b) => a.label.localeCompare(b.label, undefined, { numeric: true })).forEach(f => (f.lines || []).forEach(l => aoa.push(Object.values(f.group || {}).concat([l[0], l[1], l[2], l[3], l[4], l[6]]).concat(rids.map(r => { const m = byRule[r].find(x => Object.entries(x.group || {}).every(([k, v]) => (f.group || {})[k] === v)); return (m && m.value && m.value.no) || ''; })))));
  const wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(aoa), 'Follow ups'); XLSX.writeFile(wb, `Follow ups ${f0.store} ${f0.category} ${f0.date}.xlsx`.replace(/[^\w .-]/g, ''));
}

/* ---------- template download (Excel with dropdowns) ---------- */
function loadScript(src) { return new Promise((res, rej) => { if ([...document.scripts].some(s => s.src === src)) { const w = () => window.ExcelJS ? res() : setTimeout(w, 100); return w(); } const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s); }); }
async function downloadTemplate(rid) {
  const r = reportsAll()[rid]; if (!r || !r.tpl) return;
  try { if (!window.ExcelJS) await loadScript(window.EXCELJS_SRC || 'https://cdnjs.cloudflare.com/ajax/libs/exceljs/4.4.0/exceljs.min.js'); } catch (e) { toast(t('The template could not be prepared. Check the internet connection.')); return; }
  const wb = new ExcelJS.Workbook(); const ws = wb.addWorksheet(r.name.slice(0, 28)); const cols = (r.tpl.columns || []).filter(c => c.fate !== 'ignore' && !c.calc);
  ws.columns = cols.map(c => ({ header: c.name, key: c.key, width: Math.max(12, c.name.length + 4) }));
  ws.getRow(1).font = { bold: true, color: { argb: 'FFFFFFFF' } }; ws.getRow(1).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF0064B1' } }; ws.views = [{ state: 'frozen', ySplit: 1 }];
  const lists = wb.addWorksheet('Lists'); let lc = 1;
  cols.forEach((c, i) => { if (!c.values || !c.values.length) return; lists.getCell(1, lc).value = c.name; c.values.forEach((v, j) => { lists.getCell(j + 2, lc).value = v; }); const L1 = String.fromCharCode(64 + lc); const ref = `Lists!$${L1}$2:$${L1}$${c.values.length + 1}`; const C1 = ws.getColumn(i + 1).letter;
    for (let rr = 2; rr <= 2000; rr++) ws.getCell(`${C1}${rr}`).dataValidation = { type: 'list', allowBlank: !c.required, formulae: [ref], showErrorMessage: true, errorTitle: 'Value not allowed', error: 'Choose a value from the list / Choisissez une valeur de la liste' }; lc++; });
  const ins = wb.addWorksheet('Instructions'); ins.columns = [{ width: 28 }, { width: 14 }, { width: 14 }, { width: 70 }];
  ins.addRow([`${r.id} ${r.name}`]).font = { bold: true, size: 13 }; ins.addRow([t('Keep the column names of the first sheet. Extra columns are ignored. One line per item.')]); ins.addRow(['Gardez les noms de colonnes de la première feuille. Les colonnes en plus sont ignorées. Une ligne par article.']); ins.addRow([]);
  ins.addRow(['Column / Colonne', 'Required', 'Type', 'Allowed values / Valeurs permises']).font = { bold: true };
  cols.forEach(c => ins.addRow([c.name, c.required ? 'Yes' : 'No', c.type === 'number' ? 'Number' : 'Text', (c.values || []).join(', ')]));
  const buf = await wb.xlsx.writeBuffer(); const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([buf], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' })); a.download = `Template ${r.id} ${r.name}.xlsx`.replace(/[^\w .-]/g, ''); document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
}

/* ---------- template and rule editors on the process page ---------- */
function tplTab(p) {
  const reps = p.reports.filter(r => r.tpl); const others = p.reports.filter(r => !r.tpl);
  return `<p class="note">${t('Each uploaded report follows its template. Kept columns are saved, checked columns are only used during the upload, ignored columns are not read.')}</p>
  ${reps.map(r => { const key = 'tpl:' + p.id + ':' + r.id; const skey = 'tps:' + p.id + ':' + r.id;
    ET[key] = { get: () => (r.tpl.columns || []).map(c => ({ ...c, alts: (c.alts || []).join(', '), values: (c.values || []).join(', '), required: !!c.required, count: !!c.count, first: !!c.first, type: c.type || 'text', calc: c.calc || '' })), cols: [{ k: 'key', l: 'Key', w: 80 }, { k: 'name', l: 'Column name', w: 150 }, { k: 'alts', l: 'Other names', w: 160 }, { k: 'type', l: 'Type', type: 'select', opts: [['text', 'Text'], ['number', 'Number']], fmt: v => esc(t(v === 'number' ? 'Number' : 'Text')) }, { k: 'required', l: 'Required', type: 'bool' }, { k: 'values', l: 'Allowed values', w: 200 }, { k: 'fate', l: 'Use', type: 'select', opts: [['keep', 'Kept'], ['check', 'Checked only'], ['ignore', 'Ignored']], fmt: v => esc(t({ keep: 'Kept', check: 'Checked only', ignore: 'Ignored' }[v] || v)) }, { k: 'count', l: 'Count values', type: 'bool' }, { k: 'first', l: 'First letter only', type: 'bool' }, { k: 'calc', l: 'Calculated (a*b)', w: 90 }] };
    const s = r.tpl; ET[skey] = { get: () => [{ storage: s.storage, keepWhen: s.keepWhen ? L.condText(L.parseConds(s.keepWhen)) : '', retention: s.retention, store: !!(s.scope || {}).store, category: !!(s.scope || {}).category, approval: !!s.approval }], cols: [{ k: 'storage', l: 'What is kept', type: 'select', opts: [['results', 'Results only'], ['exceptions', 'Exceptions only'], ['lines', 'Full lines']], fmt: v => esc(t({ results: 'Results only', exceptions: 'Exceptions only', lines: 'Full lines' }[v] || v)) }, { k: 'keepWhen', l: 'Exceptions = lines where', w: 260 }, { k: 'retention', l: 'Keep lines (days)', type: 'num', w: 70 }, { k: 'store', l: 'One per store', type: 'bool' }, { k: 'category', l: 'One per category', type: 'bool' }, { k: 'approval', l: 'Approval by default', type: 'bool' }] };
    return `<div class="card" style="margin:12px 0"><div class="row" style="justify-content:space-between;align-items:center"><h3 style="margin:0">${esc(r.id)} ${esc(r.name)}</h3><button class="btn sm alt" data-act="tplDl" data-r="${esc(r.id)}">${ico('upload')}${t('Download the template')}</button></div>
      <div style="margin-top:10px">${etable(skey, ET[skey].get(), ET[skey].cols, { add: false })}</div><div style="margin-top:10px">${etable(key, ET[key].get(), ET[key].cols)}</div></div>`; }).join('')}
  ${others.length ? `<p class="note">${t('Reports without template')}: ${others.map(r => esc(r.id)).join(', ')}</p>` : ''}`;
}
function rulesTab(p) {
  const key = 'rules:' + p.id; const reps = p.reports.map(r => [r.id, r.id + ' ' + r.name]);
  ET[key] = { get: () => (p.rules || []).map(x => ({ ...x, when: L.condText(L.parseConds(x.when)), approval: !!x.approval, enabled: x.enabled !== false })), cols: [{ k: 'id', l: 'Rule ID', w: 100 }, { k: 'reportId', l: 'Report', type: 'select', opts: reps }, { k: 'when', l: 'When the line has', w: 260 }, { k: 'action', l: 'Then', type: 'select', opts: [['alert', 'Alert'], ['task', 'Create tasks']], fmt: v => esc(t(v === 'task' ? 'Create tasks' : 'Alert')) }, { k: 'alertId', l: 'Alert', type: 'select', opts: () => [['', '']].concat((p.alerts || []).map(a => [a.id, a.id + ' ' + a.trigger])) }, { k: 'title', l: 'Task title', w: 170 }, { k: 'groupBy', l: 'One task per', w: 110 }, { k: 'field', l: 'Field key', w: 60 }, { k: 'fieldLabel', l: 'Number to type', w: 120 }, { k: 'role', l: 'Role', type: 'select', opts: roleNames }, { k: 'assignKey', l: 'Person key in plan', w: 90 }, { k: 'assignLabel', l: 'Person label', w: 140 }, { k: 'dueKey', l: 'Deadline key in plan', w: 90 }, { k: 'dueLabel', l: 'Deadline label', w: 120 }, { k: 'sum', l: 'Totals of', w: 90 }, { k: 'approval', l: 'Approval', type: 'bool' }, { k: 'enabled', l: 'On', type: 'bool' }] };
  return `<p class="note">${t('A rule reads each line of an upload. When the line matches, it raises an alert or creates tasks, one per value of the grouping columns. Write conditions like: Status = OOS; Class = A. Other forms: Status in A, B · Truck # not empty · Qty > 0.')}</p>${etable(key, ET[key].get(), ET[key].cols)}`;
}

/* ---------- weekly KPI from template rows ---------- */
async function kpiFromRows(p, rows, date, cat, uploadId) {
  const items = {}; const stock = new Map(); const excluded = new Set();
  rows.forEach(o => { if (!o.store || !o.item) return; (items[o.store] = items[o.store] || []).push([o.item, o.opt || 0, o.class || '', String(o.desc || '').slice(0, 50)]); const k = L.norm(o.store) + '|' + L.norm(o.item); stock.set(k, (stock.get(k) || 0) + (o.stock || 0)); if (o.status) excluded.add(k); });
  return kpiFromUpload(p, { items, stock, excluded, lines: rows.length, agencies: Object.keys(items) }, date, cat, uploadId);
}
async function kpiFromUpload(p, k, date, cat, uploadId) {
  const kc = p.kpiCalc; if (!kc) return; const iw = L.isoWeek(date); const days = L.weekDates(iw.year, iw.week);
  const excluded = new Set(k.excluded || []); const fromFile = excluded.size; let fromAor = 0; const ups = Object.values(S.data.uploads).filter(x => x.reportId === kc.decisionReport && days.includes(x.date) && (!cat || !x.category || x.category === cat));
  for (const x of ups) (await linesObjOf(x)).forEach(o => { if (o.status === kc.excludeDecision) { const kk = L.norm(o.store || x.location) + '|' + L.norm(o.item); if (!excluded.has(kk)) { excluded.add(kk); fromAor++; } } });
  const res = L.computeWeek(k.items, k.stock, excluded, kc); const key = iw.key + (cat ? '_' + slug(cat) : '');
  await saveWeek(p, res, { key, year: iw.year, week: iw.week, date: days[5], source: 'upload', category: cat, oosFile: fromFile, oosAor: fromAor, uploadId: uploadId || '' });
  await kpiRedAlerts(p, key, cat); S.kpiSel = { p: p.id, w: key, c: cat };
  return res;
}

/* ---------- tasks page ---------- */
function viewTasks() {
  const sel = S.taskSel = S.taskSel || {}; const d = sel.d || today(); const sc = scopeIds(); const us = usersArr().filter(u => u.active !== false && (fullView() || sc.has(u.id)));
  const ms = myStaff(); const cur = S.data.staff[sel.u] ? sel.u : (ms ? ms.id : (us[0] || {}).id);
  const rows = us.map(u => { const ts = tasksOf(u, d); return { u, ts, n: ts.length, late: ts.filter(x => x.state === 'late').length, done: ts.filter(x => isClosed(x.state)).length }; }).filter(x => x.n || x.u.id === sel.u || (!fullView() && ms && x.u.id === ms.id));
  if (fullView()) { const ts = allTasks(d).filter(tk => !(tk.holders || []).filter(h => S.data.staff[h]).length && tk.state !== 'cancelled').map(tk => ({ ...tk, where: tk.where || [tk.store, tk.category].filter(Boolean).join(' · ') }));
    Object.entries(S.data.alerts || {}).filter(([, a]) => a.status === 'open' && a.date <= d && Array.isArray(a.to) && !a.to.filter(id => S.data.staff[id]).length).forEach(([id, a]) => ts.push({ kind: 'alert', id, processId: a.processId, title: a.text, where: [a.location, a.category].filter(Boolean).join(' · '), due: '', state: 'todo', act: `data-act="aView" data-id="${esc(id)}"` })); if (ts.length) rows.unshift({ u: { id: '__none', name: t('Not assigned'), role: t('Give each task to a person with Reassign, or in the Plan') }, ts, n: ts.length, late: ts.filter(x => x.state === 'late').length, done: 0, none: true }); }
  const me = rows.find(x => x.u.id === (sel.u === '__none' ? '__none' : cur)) || rows[0];
  return `<div class="pagehead"><div><h1>${t('Tasks')}</h1><p>${t('The saved tasks of each person on the day: from the plan, from the rules and by hand, with the approvals waiting and the open alerts.')}</p></div><div class="row">${canOneoff() ? `<button class="btn blue" data-act="ooNew">${ico('plus')}${t('New task')}</button>` : ''}<label class="f">${t('Date')}<input type="date" id="tkDate" value="${d}"></label></div></div>
  <div class="split tk"><aside class="card" style="padding:8px">${rows.length ? rows.map(x => `<a href="#" class="person ${me && x.u.id === me.u.id ? 'on' : ''}" data-act="tkUser" data-id="${esc(x.u.id)}"><span class="av" ${x.none ? 'style="background:#b42318"' : ''}>${x.none ? '!' : esc(initials(x.u.name))}</span><span style="flex:1"><b>${esc(x.u.name)}</b><span class="note" style="display:block">${esc(x.u.role || '')}</span></span><span class="cnt">${x.done}/${x.n}</span>${x.late ? `<span class="chip c-r">${x.late}</span>` : ''}</a>`).join('') : `<p class="note">${t('No user yet.')}</p>`}</aside>
  <section class="card">${me ? `<div class="row" style="justify-content:space-between;align-items:center"><div><h2 style="margin:0">${me.none ? esc(me.u.name) : `<a href="#u-${esc(me.u.id)}">${esc(me.u.name)}</a>`}</h2><div class="note">${esc(me.u.role || '')} · ${esc(fmtDate(d))}</div></div><div class="note">${me.done}/${me.n} ${t('done')}</div></div><div style="margin-top:14px">${taskList(me.ts)}</div>` : `<div class="empty">${t('Choose a person.')}</div>`}</section></div>`;
}
/* ---------- late follow ups, slow approvals ---------- */
let lateRun = 0;
async function checkLate() {
  if (!S.ready || !S.canWrite || !S.uid || Date.now() - lateRun < 60000) return; lateRun = Date.now();
  try {
    const groups = {}; Object.values(S.data.followups || {}).filter(f => fuState(f) === 'late').forEach(f => { const k = f.uploadId; (groups[k] = groups[k] || []).push(f); });
    for (const fs of Object.values(groups)) { const f0 = fs[0]; const p = S.data.processes[f0.processId]; if (!p || !['active', 'test'].includes(pmode(p))) continue; const def = (p.alerts || []).find(a => a.kind === 'orders_late' && a.enabled !== false); if (!def) continue;
      const id = `${def.id}_${f0.date}_${slug(f0.store)}_${slug(f0.category)}`; if (S.data.alerts[id]) continue;
      await raiseAlert(def, p, { date: f0.date, location: f0.store, suffix: '_' + slug(f0.category), extra: { category: f0.category, uploadId: f0.uploadId }, details: `${f0.category} · ${fs.length} ${t('follow up tasks')}: ` + fs.map(f => f.label + ' ' + (f.fieldLabel || '')).join('; ') }); }
    await escalateDue();
    const hrs = +(settings().approvalHours || 2);
    for (const tk of approvalsFor(null)) { const at = tk.up ? tk.up.at : tk.fu && tk.fu.value ? tk.fu.value.at : tk.oo && tk.oo.done ? tk.oo.done.at : null; if (!at || Date.now() - Date.parse(at) < hrs * 3600000) continue;
      const p = S.data.processes[tk.processId]; if (!p) continue; const rv = tk.reviewer && S.data.staff[tk.reviewer]; const mgr = rv && rv.reportsTo && S.data.staff[rv.reportsTo]; const notify = (mgr && mgr.role) || 'Senior Supply Chain Manager';
      const def = { id: 'SYS.A1', trigger: 'Approval waiting too long', notify, escalateTo: 'Senior Supply Chain Manager', severity: 'Medium', escalateMinutes: 1440 };
      const id = `SYS.A1_${tk.date}_${slug(tk.store)}_${slug(tk.id)}`; if (S.data.alerts[id]) continue;
      await raiseAlert(def, p, { date: tk.date, location: tk.store, suffix: '_' + slug(tk.id), to: mgr ? [mgr.id] : (rv ? [] : null) || undefined, escTo: [], extra: { category: tk.category }, details: `${tk.title} · ${[tk.store, tk.category].filter(Boolean).join(' · ')} · ${t('waiting since')} ${L.localParts(new Date(at)).time}` }); }
  } catch (e) { console.error(e); }
}
function followupsCheck(from, to) {
  const fs = Object.values(S.data.followups || {}).filter(f => f.date >= from && f.date <= to && !f.cancelled); if (!fs.length) return { status: 'n/a', detail: 'No follow up in the period' };
  const ok = fs.filter(f => fuState(f) === 'done').length; const miss = fs.filter(f => fuState(f) !== 'done').map(f => `${f.date} ${f.label} ${f.fieldLabel || ''}`);
  return { status: miss.length ? 'fail' : 'pass', metric: ok / fs.length, detail: `${ok}/${fs.length} follow up tasks done on time`, missing: miss.slice(0, 40) };
}
/* ---------- foundation migration (v4): templates, rules, plan, follow ups ---------- */
const PRC001_V4 = 4;
/* an empty collection may never send its first snapshot: read it once instead */
async function ensureLoaded(keys, ms) {
  for (let i = 0; i < (ms || 4000) / 200 && !keys.every(k => S.loaded.has(k)); i++) await sleep(200);
  for (const k of keys) { if (S.loaded.has(k)) continue; try { const s = await S.db.collection(k).get(); if (!S.loaded.has(k)) { const m = {}; s.docs.forEach(d => m[d.id] = d.data()); S.data[k] = m; S.loaded.add(k); } } catch (e) { console.error('load ' + k, e); } }
  return keys.every(k => S.loaded.has(k));
}
async function migrateFoundation() {
  if (!(await ensureLoaded(['schedule', 'orders', 'plan', 'followups', 'days', 'taskx', 'uploads']))) return false;
  const p = S.data.processes.PRC001; if (!p) return true;
  if ((p.v || 0) < PRC001_V4) {
    const n = clone(p);
    n.reports.forEach(r => { if (PRC001_TPL[r.id] && !r.tpl) r.tpl = clone(PRC001_TPL[r.id]); if (r.id === 'PRC001.R1') { r.kind = 'template'; r.perLocation = true; r.perCategory = true; } if (r.id === 'PRC001.R2') { r.matchDecision = 'To be ordered'; r.perLocation = false; r.perCategory = false; } if (r.id === 'PRC001.R3') { r.perLocation = false; r.perCategory = true; } });
    if (!n.rules) n.rules = clone(PRC001_RULES);
    n.alerts.forEach(a => { if (a.id === 'PRC001.A4' || a.id === 'PRC001.A6') a.kind = 'rule'; });
    if (n.kpiCalc) n.kpiCalc.excludeDecision = 'OOS';
    n.v = PRC001_V4; await put('processes/PRC001', n); S.data.processes.PRC001 = n;
    await logChange('PRC001', 'Moved onto the foundation: templates for R1, R2, R3; rules RU1 to RU4 replace the PRC001 code; plan and saved tasks', 'Foundation');
  }
  const st = S.data.settings || {};
  if (!st.migPlan) {
    for (const [sid, x] of Object.entries(S.data.schedule || {})) { const id = `${slug('PRC001.R1')}__${slug(x.store)}_${slug(x.category)}`; if (S.data.plan[id]) continue;
      await put('plan/' + id, { processId: 'PRC001', reportId: 'PRC001.R1', store: x.store, category: x.category, days: x.days || [], due: x.uploadBy || '10:00', person: x.coordinator || '', reviewer: '', approval: true, people: { dataEntry: x.dataEntry || '', soBy: x.soBy || x.dataEntry || '' }, times: { ordersBy: x.ordersBy || '10:00' }, active: x.active !== false }); }
    const r2 = reportsAll()['PRC001.R2']; const r3 = reportsAll()['PRC001.R3'];
    if (r2 && !S.data.plan['PRC001R2__all_all']) await put('plan/PRC001R2__all_all', { processId: 'PRC001', reportId: 'PRC001.R2', store: '', category: '', days: [1, 2, 3, 4, 5, 6], due: r2.dueTime || '16:00', person: '', reviewer: '', approval: false, people: {}, times: {}, active: true });
    if (r3) for (const c of ['Metallurgie']) { const id = `PRC001R3__all_${slug(c)}`; if (!S.data.plan[id]) await put('plan/' + id, { processId: 'PRC001', reportId: 'PRC001.R3', store: '', category: c, days: [6], due: r3.dueTime || '10:00', person: '', reviewer: '', approval: false, people: {}, times: {}, active: true }); }
    S.data.settings = { ...(S.data.settings || DEFAULTS), migPlan: true }; await put('settings/app', S.data.settings);
  }
  if (!(S.data.settings || {}).migFu) {
    for (const [oid, o] of Object.entries(S.data.orders || {})) {
      const lines = (o.lines || []).map(l => [l[0], l[1], l[2], l[3], l[4], l[5], l[6]]);
      for (const s of (o.suppliers || [])) { const id = `${o.uploadId}__${slug('PRC001.RU3')}__${slug(o.truck + '|' + s)}`; const pv = (o.pos || {})[slug(s)]; if (S.data.followups[id]) continue;
        await put('followups/' + id, { processId: o.processId, reportId: 'PRC001.R1', ruleId: 'PRC001.RU3', uploadId: o.uploadId, date: o.date, store: o.store, category: o.category, title: 'Enter the PO in Vdolphin', label: [o.store, o.category, o.truck, s].join(' · '), group: { truck: o.truck, supplier: s }, field: 'po', fieldLabel: 'PO number', assignee: o.dataEntry || '', role: 'Data Entry Officer', due: o.dueBy, approval: false, sums: { load: o.load, weight: o.weight }, nLines: lines.filter(l => (l[4] || '·') === s).length, lines: lines.filter(l => (l[4] || '·') === s), value: pv && pv.no ? pv : null, cancelled: null, returns: 0, history: [], createdAt: o.createdAt || new Date().toISOString() }); }
      const id = `${o.uploadId}__${slug('PRC001.RU4')}__${slug(o.truck)}`; if (S.data.followups[id]) continue;
      await put('followups/' + id, { processId: o.processId, reportId: 'PRC001.R1', ruleId: 'PRC001.RU4', uploadId: o.uploadId, date: o.date, store: o.store, category: o.category, title: 'Create the SO transport', label: [o.store, o.category, o.truck].join(' · '), group: { truck: o.truck }, field: 'so', fieldLabel: 'SO transport number', assignee: o.soBy || o.dataEntry || '', role: 'Data Entry Officer', due: o.dueBy, approval: false, sums: { load: o.load, weight: o.weight }, nLines: o.nLines, lines, value: o.so && o.so.no ? o.so : null, cancelled: null, returns: 0, history: [], createdAt: o.createdAt || new Date().toISOString() });
    }
    S.data.settings = { ...(S.data.settings || DEFAULTS), migFu: true }; await put('settings/app', S.data.settings);
  }
  return true;
}
/* ---------- retention: kept lines older than the template's days are removed ---------- */
async function purgeLines() {
  if (!S.admin) return; const now = today(); let n = 0;
  for (const up of Object.values(S.data.uploads)) { const r = reportsAll()[up.reportId]; const days = (r && r.tpl && r.tpl.retention) || 60; if (!up.parts || up.purged || up.date > L.addDays(now, -days)) continue;
    for (let i = 0; i < up.parts; i++) { try { await S.db.doc('uploadlines/' + up.id + (i ? '~' + i : '')).delete(); } catch (e) {} } await put('uploads/' + up.id, { ...up, parts: 0, purged: now }); n++; if (n > 40) break; }
}

/* ---------- KPI calculator: the five standard types ---------- */
const KPI_TYPES = [['', 'Not calculated'], ['share', 'Share of rows'], ['ontime', 'Tasks on time'], ['rft', 'Right first time'], ['count', 'Count'], ['sum', 'Sum of a column'], ['gap', 'Average gap in days']];
async function computeKpi(p, k, from, to) {
  const c = k.calc; if (!c || !c.type) return null; const r = reportsAll()[c.report]; const by = csv(c.by)[0] || '';
  const groups = {}; const add = (g, num, den) => { const x = groups[g] = groups[g] || { num: 0, den: 0 }; x.num += num; x.den += den; };
  if (c.type === 'ontime' || c.type === 'rft') {
    for (let d = from; d <= to && d <= today(); d = L.addDays(d, 1)) allTasks(d).filter(tk => tk.date === d && (!c.report || (tk.reportId === c.report && tk.kind === 'report')) && tk.state !== 'cancelled' && !(tk.state === 'todo' && d === today())).forEach(tk => {
      const g = by === 'store' ? tk.store : by === 'category' ? tk.category : by === 'person' ? staffName((tk.holders || [])[0]) : 'All';
      if (c.type === 'ontime') add(g, ['done', 'late_done', 'waiting', 'returned'].includes(tk.state) && tk.onTime ? 1 : 0, 1);
      else if (tk.approval && isClosed(tk.state)) add(g, tk.returns ? 0 : 1, 1); });
  } else {
    if (!r) return null; const ups = Object.values(S.data.uploads).filter(u => u.reportId === r.id && u.date >= from && u.date <= to);
    for (const u of ups) { const rows = await linesObjOf(u); rows.forEach(o => { const g = by === 'store' ? (o.store || u.location) : by === 'category' ? u.category : by === 'person' ? u.byStaff : by ? String(o[L.colKey(by, o, r.tpl)] || '') : 'All';
      if (c.type === 'share') { if (c.of && !L.matchConds(o, c.of, r.tpl)) return; add(g, L.matchConds(o, c.when, r.tpl) ? 1 : 0, 1); }
      else if (c.type === 'count') { if (!c.when || L.matchConds(o, c.when, r.tpl)) add(g, 1, 0); }
      else if (c.type === 'sum') { if (!c.when || L.matchConds(o, c.when, r.tpl)) add(g, +o[L.colKey(c.col, o, r.tpl)] || 0, 0); }
      else if (c.type === 'gap') { const [a, b] = csv(c.col); const da = Date.parse(o[L.colKey(a, o, r.tpl)]), db = Date.parse(o[L.colKey(b, o, r.tpl)]); if (!isNaN(da) && !isNaN(db)) add(g, (db - da) / 864e5, 1); } }); }
  }
  const ratio = ['share', 'ontime', 'rft', 'gap'].includes(c.type);
  return Object.entries(groups).map(([g, x]) => ({ group: g, value: ratio ? (x.den ? x.num / x.den : null) : x.num, num: x.num, den: x.den })).sort((a, b) => a.group.localeCompare(b.group));
}
function kpiCalcCard(p) {
  const sel = S.kcSel = S.kcSel || {}; const to = sel.to || today(); const from = sel.from || to.slice(0, 8) + '01'; const key = p.id + from + to;
  if (!S.kcRes || S.kcRes.key !== key) { S.kcRes = { key, res: null }; Promise.all(p.kpis.map(k => computeKpi(p, k, from, to).catch(() => null))).then(res => { if (S.kcRes.key === key) { S.kcRes.res = res; render(); } }); }
  const res = S.kcRes.res; const fmtV = (k, v) => v == null ? '·' : ['share', 'ontime', 'rft'].includes((k.calc || {}).type) ? pct(v) : (k.calc || {}).type === 'gap' ? v.toFixed(1) + ' d' : fmtNum(v);
  return `<div class="row" style="margin:6px 0 12px;align-items:flex-end"><label class="f">${t('From')}<input type="date" id="kcFrom" value="${from}"></label><label class="f">${t('To')}<input type="date" id="kcTo" value="${to}"></label></div>
  <div class="scroll tbl"><table><thead><tr><th>${t('KPI')}</th><th>${t('How')}</th><th class="n">${t('Target')}</th><th>${t('Result')}</th></tr></thead><tbody>${p.kpis.map((k, i) => { const rr = res && res[i]; return `<tr><td><b>${esc(k.id)}</b> ${esc(k.name)}</td><td class="mini">${esc(t((KPI_TYPES.find(x => x[0] === (k.calc || {}).type) || ['', 'Not calculated'])[1]))}</td><td class="n">${kfmt(k.target)}</td><td>${!k.calc ? `<span class="note">${t('Set the calculation in the process KPIs tab.')}</span>` : !res ? `<span class="note">${t('Calculating.')}</span>` : !rr || !rr.length ? '<span class="note">·</span>' : rr.map(x => { const b = L.band(k, x.value); return `<span class="chip ${b ? 'c-' + b : ''}" style="margin:2px">${esc(x.group)}: ${fmtV(k, x.value)}</span>`; }).join('')}</td></tr>`; }).join('')}</tbody></table></div>`;
}
/* ---------- storage and archive ---------- */
function storageCard() {
  const cols = ['processes', 'staff', 'plan', 'days', 'taskx', 'uploads', 'followups', 'alerts', 'outbox', 'kpiweeks', 'botruns', 'warehouses', 'agencies']; const n = cols.reduce((s, c) => s + Object.keys(S.data[c] || {}).length, 0);
  const months = [...new Set(Object.values(S.data.uploads).map(u => u.date.slice(0, 7)).concat(Object.values(S.data.followups || {}).map(f => f.date.slice(0, 7))))].sort().filter(m => m < L.addDays(today(), -90).slice(0, 7));
  return `<div class="card"><h2>${t('Storage and archive')}</h2><p>${t('Records loaded in the app')}: <b>${n.toLocaleString('fr-FR')}</b> / 25 000 ${n > 17500 ? `<span class="chip c-r">${t('Archive old months now')}</span>` : ''}</p><div class="bar"><i style="width:${Math.min(100, n / 250)}%;background:${n > 17500 ? 'var(--red)' : 'var(--green)'}"></i></div>
    <p class="note">${t('Kept lines of uploads are deleted after the days set in each template. A closed month older than 3 months can be archived: it is downloaded as Excel, then removed from the app. KPI results stay.')}</p>
    ${months.length ? `<div class="row"><select id="arcM">${months.map(m => `<option>${m}</option>`).join('')}</select><button class="btn alt" data-act="archive">${t('Download and archive')}</button></div>` : `<p class="note">${t('No month to archive yet.')}</p>`}
    <hr style="border:0;border-top:1px solid var(--line,#eaecf0);margin:14px 0">${window.__srv ? `<p class="note">${t('The server keeps a copy of the database every night (last 14 days). You can also download all the data now.')}</p><div class="row"><button class="btn alt" data-act="srvBackup">${t('Download a backup')}</button><button class="btn alt" data-act="srvImpDlg">${t('Import data from the Claude version')}</button></div>` : `<p class="note">${t('To move the app to your own server: download all the data here, then import the file in the server version (Settings).')}</p><button class="btn alt" data-act="exportAll">${t('Export all data for the server')}</button>`}</div>`;
}
async function archiveMonth() {
  const m = ($('#arcM') || {}).value; if (!m) return; if (!(await confirmDlg(t('Archive the month'), `${m}: ${t('the uploads, follow ups, tasks, changes and alerts of this month are downloaded as Excel, then removed from the app.')}`))) return;
  const ups = Object.values(S.data.uploads).filter(u => u.date.startsWith(m)); const fus = Object.entries(S.data.followups || {}).filter(([, f]) => f.date.startsWith(m)); const als = Object.entries(S.data.alerts).filter(([, a]) => (a.date || '').startsWith(m));
  const dys = Object.keys(S.data.days || {}).filter(d => d.startsWith(m)); const txs = Object.entries(S.data.taskx || {}).filter(([, x]) => (x.date || '').startsWith(m));
  const wb = XLSX.utils.book_new(); const sh = (name, rows) => XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(rows.length ? rows : [{}]), name);
  sh('Uploads', ups.map(u => ({ report: u.reportId, date: u.date, store: u.location, category: u.category, by: u.byStaff, time: u.localTime, onTime: u.onTime, lines: (u.stats || {}).lines, approval: (u.approval || {}).status || '', returns: u.returns || 0 })));
  sh('Follow ups', fus.map(([, f]) => ({ date: f.date, task: f.title, where: f.label, assignee: staffName(fuWho(f)), due: f.due, value: (f.value || {}).no || '', time: (f.value || {}).time || '', onTime: (f.value || {}).onTime, cancelled: f.cancelled ? f.cancelled.why : '' })));
  const tk = []; dys.forEach(d => allTasks(d).filter(x => x.date === d).forEach(x => tk.push({ date: d, task: x.title, store: x.store, category: x.category, holders: (x.holders || []).map(staffName).join(', '), due: x.due, state: x.state, returns: x.returns || 0 }))); sh('Tasks', tk);
  sh('Alerts', als.map(([, a]) => ({ date: a.date, alert: a.text, store: a.location, notify: a.notify, status: a.status, comment: a.comment || '', details: String(a.details || '').slice(0, 300) })));
  XLSX.writeFile(wb, `Sonecomx archive ${m}.xlsx`);
  try { for (const u of ups) { for (let i = 0; i < (u.parts || 1); i++) { try { await S.db.doc('uploadlines/' + u.id + (i ? '~' + i : '')).delete(); } catch (e) {} } await S.db.doc('uploads/' + u.id).delete(); }
    for (const [id] of fus) await S.db.doc('followups/' + id).delete(); for (const [id] of als) await S.db.doc('alerts/' + id).delete(); for (const d of dys) await S.db.doc('days/' + d).delete(); for (const [id] of txs) await S.db.doc('taskx/' + id).delete();
    await logChange('', `Month ${m} archived: ${ups.length} uploads, ${fus.length} follow ups, ${tk.length} tasks, ${als.length} alerts`, 'Archive'); toast(t('Archived')); render(); } catch (e) { fail(e); }
}

const seen = new Set(); function mark1(k, mark) { if (['settings', 'processes', 'chains', 'staff'].includes(k) && !seen.has(k)) { seen.add(k); mark(); } }
function localStorageLang() { try { return localStorage.getItem('scl_lang'); } catch (e) { return null; } }
window.__scl = { S, computeKpi, allTasks, checkLate, alertDlg, slotKey, asResolve, escalateDue, resetLate: () => { lateRun = 0; } };
boot();
}
