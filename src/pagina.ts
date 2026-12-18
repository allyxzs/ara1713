// pagina.ts — trilingual platform page (EN default, PT, ES).
// The hero is the three platform attempt cards: squat, bench press
// and deadlift, each with opener/second/third in big pink numerals
// and the plates to load per side. Dark premium glass, #f472b6 neon.

export const DICIONARIOS = {
  en: {
    title: "Powerlifting Meet Planner",
    subtitle: "Attempt selection and total planner — your platform cards, computed locally.",
    lifter: "Lifter",
    name: "Name",
    bodyweight: "Bodyweight (kg)",
    sex: "Sex (for DOTS / class)",
    male: "Male",
    female: "Female",
    strategy: "Attempt strategy",
    conservative: "Conservative",
    balanced: "Balanced",
    aggressive: "Aggressive",
    goal: "Goal total (kg, optional)",
    trainingMax: "Training max (kg)",
    squat: "Squat",
    bench: "Bench press",
    deadlift: "Deadlift",
    planBtn: "Build my attempt card",
    demoBtn: "Load demo lifter",
    plannedTotal: "Planned total (thirds)",
    floorTotal: "Floor · openers",
    secureTotal: "Secure · seconds",
    dots: "DOTS",
    weightClass: "Weight class",
    marginUnder: "kg under the class limit",
    attemptCards: "Platform attempt cards",
    opener: "Opener",
    second: "Second",
    third: "Third",
    platesPerSide: "plates / side",
    barOnly: "bar only",
    warmup: "Warm-up ramp",
    ofTrainingMax: "of training max",
    goalTitle: "Goal check",
    neededDeadlift: "Deadlift third needed for the goal",
    covered: "covered by the card",
    stretch: "a stretch — needs a deadlift PR",
    outOfReach: "out of reach on this card",
    flags: "Risk flags",
    noFlags: "No risk flags — the card is clean.",
    recommendations: "Coach notes",
    "opener-heavy": "Opener above 93.5% of training max",
    "opener-above-recent-best": "Opener above the recent best lift",
    "large-jump": "A jump over 8% between attempts",
    "stretch-third": "Third attempt above 104% of training max",
    "leaving-kilos": "Third attempt under 98% — kilos left on the platform",
    "tight-weight-class": "Less than 0.5 kg under the class limit",
    "goal-out-of-reach": "Goal total out of reach on this card",
    "lower-opener": "Consider lowering the opener — open with a lift you cannot miss.",
    "smaller-jumps": "Shrink the jumps; big steps cost totals when one attempt is missed.",
    "third-is-a-reach": "The third is a reach attempt — call it only if the second moved fast.",
    "room-to-push-third": "Room to push the third if the second flies.",
    "watch-weigh-in": "Watch the weigh-in: the class margin is razor thin.",
    "goal-needs-deadlift-pr": "The goal needs a deadlift PR on the third — decide before the pull.",
    "goal-covered-by-card": "The planned card already covers the goal total.",
    "card-looks-sound": "The card looks sound — open light, build the total, chase on thirds.",
    error: "Could not build the card",
    footer: "Local and private: runs only on 127.0.0.1, no account, no telemetry. Attempt selection from numbers you supply — it does not replace a coach, a federation rulebook or medical advice.",
  },
  pt: {
    title: "Planejador de Competição de Powerlifting",
    subtitle: "Seleção de tentativas e planejamento de total — seus cartões de plataforma, calculados localmente.",
    lifter: "Atleta",
    name: "Nome",
    bodyweight: "Peso corporal (kg)",
    sex: "Sexo (para DOTS / categoria)",
    male: "Masculino",
    female: "Feminino",
    strategy: "Estratégia de tentativas",
    conservative: "Conservadora",
    balanced: "Equilibrada",
    aggressive: "Agressiva",
    goal: "Meta de total (kg, opcional)",
    trainingMax: "Máxima de treino (kg)",
    squat: "Agachamento",
    bench: "Supino",
    deadlift: "Levantamento terra",
    planBtn: "Montar meu cartão de tentativas",
    demoBtn: "Carregar atleta de demonstração",
    plannedTotal: "Total planejado (terceiras)",
    floorTotal: "Piso · aberturas",
    secureTotal: "Seguro · segundas",
    dots: "DOTS",
    weightClass: "Categoria de peso",
    marginUnder: "kg abaixo do limite da categoria",
    attemptCards: "Cartões de tentativa da plataforma",
    opener: "Abertura",
    second: "Segunda",
    third: "Terceira",
    platesPerSide: "anilhas / lado",
    barOnly: "só a barra",
    warmup: "Progressão de aquecimento",
    ofTrainingMax: "da máxima de treino",
    goalTitle: "Checagem da meta",
    neededDeadlift: "Terra necessário na terceira para a meta",
    covered: "coberto pelo cartão",
    stretch: "esticado — exige recorde no terra",
    outOfReach: "fora de alcance neste cartão",
    flags: "Alertas de risco",
    noFlags: "Sem alertas de risco — cartão limpo.",
    recommendations: "Notas do treinador",
    "opener-heavy": "Abertura acima de 93,5% da máxima de treino",
    "opener-above-recent-best": "Abertura acima da melhor marca recente",
    "large-jump": "Salto acima de 8% entre tentativas",
    "stretch-third": "Terceira tentativa acima de 104% da máxima de treino",
    "leaving-kilos": "Terceira abaixo de 98% — quilos deixados na plataforma",
    "tight-weight-class": "Menos de 0,5 kg abaixo do limite da categoria",
    "goal-out-of-reach": "Meta de total fora de alcance neste cartão",
    "lower-opener": "Considere baixar a abertura — abra com um levantamento impossível de errar.",
    "smaller-jumps": "Reduza os saltos; passos grandes custam total quando uma tentativa falha.",
    "third-is-a-reach": "A terceira é tentativa de alcance — peça só se a segunda subiu rápido.",
    "room-to-push-third": "Há espaço para empurrar a terceira se a segunda voar.",
    "watch-weigh-in": "Cuidado com a pesagem: a margem da categoria é mínima.",
    "goal-needs-deadlift-pr": "A meta exige recorde no terra na terceira — decida antes de puxar.",
    "goal-covered-by-card": "O cartão planejado já cobre a meta de total.",
    "card-looks-sound": "O cartão parece sólido — abra leve, construa o total, persiga nas terceiras.",
    error: "Não foi possível montar o cartão",
    footer: "Local e privado: roda só em 127.0.0.1, sem conta, sem telemetria. Seleção de tentativas a partir dos números que você fornece — não substitui treinador, regulamento da federação nem orientação médica.",
  },
  es: {
    title: "Planificador de Competición de Powerlifting",
    subtitle: "Selección de intentos y planificación del total — tus tarjetas de plataforma, calculadas localmente.",
    lifter: "Levantador/a",
    name: "Nombre",
    bodyweight: "Peso corporal (kg)",
    sex: "Sexo (para DOTS / categoría)",
    male: "Masculino",
    female: "Femenino",
    strategy: "Estrategia de intentos",
    conservative: "Conservadora",
    balanced: "Equilibrada",
    aggressive: "Agresiva",
    goal: "Meta de total (kg, opcional)",
    trainingMax: "Máximo de entrenamiento (kg)",
    squat: "Sentadilla",
    bench: "Press de banca",
    deadlift: "Peso muerto",
    planBtn: "Crear mi tarjeta de intentos",
    demoBtn: "Cargar levantadora de demostración",
    plannedTotal: "Total planificado (terceros)",
    floorTotal: "Piso · aperturas",
    secureTotal: "Seguro · segundos",
    dots: "DOTS",
    weightClass: "Categoría de peso",
    marginUnder: "kg por debajo del límite de la categoría",
    attemptCards: "Tarjetas de intento de la plataforma",
    opener: "Apertura",
    second: "Segundo",
    third: "Tercero",
    platesPerSide: "discos / lado",
    barOnly: "solo la barra",
    warmup: "Progresión de calentamiento",
    ofTrainingMax: "del máximo de entrenamiento",
    goalTitle: "Control de la meta",
    neededDeadlift: "Peso muerto necesario en el tercero para la meta",
    covered: "cubierto por la tarjeta",
    stretch: "exigente — requiere récord en peso muerto",
    outOfReach: "fuera de alcance en esta tarjeta",
    flags: "Alertas de riesgo",
    noFlags: "Sin alertas de riesgo — tarjeta limpia.",
    recommendations: "Notas del entrenador",
    "opener-heavy": "Apertura por encima del 93,5% del máximo de entrenamiento",
    "opener-above-recent-best": "Apertura por encima de la mejor marca reciente",
    "large-jump": "Salto superior al 8% entre intentos",
    "stretch-third": "Tercer intento por encima del 104% del máximo de entrenamiento",
    "leaving-kilos": "Tercero por debajo del 98% — kilos dejados en la plataforma",
    "tight-weight-class": "Menos de 0,5 kg por debajo del límite de la categoría",
    "goal-out-of-reach": "Meta de total fuera de alcance en esta tarjeta",
    "lower-opener": "Considera bajar la apertura — abre con un levantamiento imposible de fallar.",
    "smaller-jumps": "Reduce los saltos; los pasos grandes cuestan total cuando se falla un intento.",
    "third-is-a-reach": "El tercero es un intento de alcance — pídelo solo si el segundo subió rápido.",
    "room-to-push-third": "Hay margen para empujar el tercero si el segundo vuela.",
    "watch-weigh-in": "Cuidado con el pesaje: el margen de la categoría es mínimo.",
    "goal-needs-deadlift-pr": "La meta exige récord en peso muerto en el tercero — decide antes de tirar.",
    "goal-covered-by-card": "La tarjeta planificada ya cubre la meta de total.",
    "card-looks-sound": "La tarjeta parece sólida — abre ligero, construye el total, persigue en los terceros.",
    error: "No se pudo crear la tarjeta",
    footer: "Local y privado: funciona solo en 127.0.0.1, sin cuenta, sin telemetría. Selección de intentos a partir de los números que proporcionas — no reemplaza a un entrenador, el reglamento de la federación ni el consejo médico.",
  },
} as const;

export function paginaHtml(): string {
  const i18n = JSON.stringify(DICIONARIOS).replace(/</g, "\\u003c");
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 1713 · Powerlifting Meet Planner</title>
<style>
  * { box-sizing: border-box; }
  body { margin:0; font-family: system-ui, -apple-system, "Segoe UI", sans-serif; color:#fdf2f8;
    background: radial-gradient(1100px 520px at 85% -10%, rgba(244,114,182,.28), transparent 60%),
                radial-gradient(900px 500px at -10% 110%, rgba(219,39,119,.18), transparent 60%),
                linear-gradient(160deg, #1d0a15, #170a12 55%, #12060e); min-height:100vh; }
  .wrap { max-width:1180px; margin:0 auto; padding:26px 18px 40px; }
  header { display:flex; flex-wrap:wrap; gap:14px; align-items:flex-start; justify-content:space-between; }
  .brand { display:flex; gap:14px; align-items:center; flex-wrap:wrap; }
  .mark { width:54px; height:54px; border-radius:16px; display:grid; place-items:center; font-weight:900; font-size:15px;
    color:#2a0a1c; background:linear-gradient(140deg,#f9a8d4,#f472b6 55%,#db2777); box-shadow:0 10px 30px rgba(244,114,182,.35); }
  h1 { margin:0; font-size:clamp(24px,4vw,38px); letter-spacing:-.5px; }
  .sub { margin:4px 0 0; color:#e7b8d0; max-width:640px; }
  .langs { display:flex; gap:6px; padding:5px; border-radius:999px; background:rgba(255,255,255,.06);
    border:1px solid rgba(244,114,182,.35); backdrop-filter: blur(10px); }
  .langs button { border:0; cursor:pointer; padding:7px 15px; border-radius:999px; background:transparent; color:#f9a8d4; font-weight:700; }
  .langs button.on { background:#f472b6; color:#2a0a1c; }
  .grid { display:grid; grid-template-columns: minmax(280px,360px) 1fr; gap:18px; margin-top:22px; }
  @media (max-width:860px){ .grid{ grid-template-columns:1fr; } }
  .glass { background:rgba(255,255,255,.045); border:1px solid rgba(244,114,182,.22); border-radius:22px;
    padding:20px; backdrop-filter: blur(12px); box-shadow:0 18px 44px rgba(0,0,0,.35); }
  h2 { margin:0 0 14px; font-size:15px; text-transform:uppercase; letter-spacing:.14em; color:#f9a8d4; }
  label { display:block; font-size:13px; color:#e7b8d0; margin:12px 0 5px; }
  input, select { width:100%; padding:11px 12px; border-radius:12px; border:1px solid rgba(244,114,182,.3);
    background:rgba(0,0,0,.35); color:#fdf2f8; font-size:15px; }
  .row3 { display:grid; grid-template-columns:repeat(auto-fit,minmax(96px,1fr)); gap:10px; }
  .cta { margin-top:18px; width:100%; padding:14px; border:0; border-radius:14px; cursor:pointer; font-weight:800; font-size:16px;
    color:#2a0a1c; background:linear-gradient(120deg,#f9a8d4,#f472b6); }
  .ghost { margin-top:10px; width:100%; padding:11px; border-radius:14px; cursor:pointer; font-weight:700;
    color:#f9a8d4; background:transparent; border:1px solid rgba(244,114,182,.45); }
  .hero { display:flex; flex-wrap:wrap; gap:22px; align-items:flex-end; justify-content:space-between; }
  .bignum { font-size:clamp(52px,8vw,84px); font-weight:900; line-height:.95; letter-spacing:-2px;
    background:linear-gradient(120deg,#fdf2f8,#f472b6); -webkit-background-clip:text; background-clip:text; color:transparent; }
  .hero small { color:#e7b8d0; text-transform:uppercase; letter-spacing:.14em; font-size:12px; }
  .pills { display:flex; flex-wrap:wrap; gap:8px; }
  .pill { padding:8px 14px; border-radius:999px; background:rgba(244,114,182,.13); border:1px solid rgba(244,114,182,.35); font-size:13px; }
  .pill b { color:#f9a8d4; }
  .cards { display:grid; grid-template-columns:repeat(auto-fit,minmax(240px,1fr)); gap:16px; margin-top:18px; }
  .card { border-radius:22px; padding:18px; background:linear-gradient(170deg, rgba(244,114,182,.14), rgba(255,255,255,.03) 45%);
    border:1px solid rgba(244,114,182,.3); box-shadow:0 16px 38px rgba(0,0,0,.35); }
  .card h3 { margin:0 0 4px; font-size:19px; }
  .card .tm { color:#e7b8d0; font-size:13px; margin-bottom:12px; }
  .attempt { display:flex; align-items:baseline; gap:10px; padding:10px 12px; border-radius:14px; margin-top:8px;
    background:rgba(0,0,0,.32); border-left:4px solid #831843; flex-wrap:wrap; }
  .attempt.a2 { border-left-color:#db2777; } .attempt.a3 { border-left-color:#f472b6; background:rgba(244,114,182,.14); }
  .attempt .role { font-size:12px; text-transform:uppercase; letter-spacing:.12em; color:#f9a8d4; min-width:64px; }
  .attempt .kg { font-size:32px; font-weight:900; letter-spacing:-1px; }
  .attempt .pct { color:#e7b8d0; font-size:12px; }
  .plates { display:flex; flex-wrap:wrap; gap:5px; margin-top:7px; width:100%; }
  .plate { font-size:11px; font-weight:800; padding:3px 8px; border-radius:999px; color:#2a0a1c; background:#f9a8d4; }
  .plate.big { background:#f472b6; } .plate.small { background:#fce7f3; }
  .warm { margin-top:12px; font-size:13px; color:#e7b8d0; line-height:1.7; }
  .warm b { color:#f9a8d4; display:block; text-transform:uppercase; letter-spacing:.12em; font-size:11px; }
  ul.notes { margin:6px 0 0; padding-left:18px; line-height:1.65; color:#fbcfe8; }
  .err { color:#fda4af; margin-top:12px; min-height:20px; }
  footer { margin-top:22px; color:#c084a8; font-size:13px; line-height:1.6; }
</style>
</head>
<body>
<div class="wrap">
  <header>
    <div class="brand">
      <div class="mark">1713</div>
      <div><h1 data-i18n="title"></h1><p class="sub" data-i18n="subtitle"></p></div>
    </div>
    <nav class="langs" aria-label="Language">
      <button type="button" data-lang="en">EN</button>
      <button type="button" data-lang="pt">PT</button>
      <button type="button" data-lang="es">ES</button>
    </nav>
  </header>

  <div class="grid">
    <section class="glass">
      <h2 data-i18n="lifter"></h2>
      <label data-i18n="name"></label><input id="f-name" value="Maya Ribeiro">
      <div class="row3">
        <div><label data-i18n="bodyweight"></label><input id="f-bw" type="number" step="0.1" value="68.4"></div>
        <div><label data-i18n="sex"></label>
          <select id="f-sex"><option value="female" data-i18n="female"></option><option value="male" data-i18n="male"></option></select></div>
      </div>
      <label data-i18n="strategy"></label>
      <select id="f-strategy">
        <option value="conservative" data-i18n="conservative"></option>
        <option value="balanced" selected data-i18n="balanced"></option>
        <option value="aggressive" data-i18n="aggressive"></option>
      </select>
      <label data-i18n="goal"></label><input id="f-goal" type="number" step="2.5" value="470">
      <h2 style="margin-top:20px" data-i18n="trainingMax"></h2>
      <div class="row3">
        <div><label data-i18n="squat"></label><input id="f-squat" type="number" step="2.5" value="172.5"></div>
        <div><label data-i18n="bench"></label><input id="f-bench" type="number" step="2.5" value="92.5"></div>
        <div><label data-i18n="deadlift"></label><input id="f-deadlift" type="number" step="2.5" value="202.5"></div>
      </div>
      <button class="cta" id="btn-plan" data-i18n="planBtn"></button>
      <button class="ghost" id="btn-demo" data-i18n="demoBtn"></button>
      <div class="err" id="err"></div>
    </section>

    <main>
      <section class="glass hero">
        <div><small data-i18n="plannedTotal"></small><div class="bignum" id="hero-total">—</div></div>
        <div class="pills" id="hero-pills"></div>
      </section>
      <h2 style="margin:20px 0 0" data-i18n="attemptCards"></h2>
      <section class="cards" id="cards"></section>
      <section class="glass" style="margin-top:18px">
        <h2 data-i18n="flags"></h2><div id="flags"></div>
        <h2 style="margin-top:18px" data-i18n="recommendations"></h2><ul class="notes" id="recs"></ul>
        <div id="goalbox"></div>
      </section>
    </main>
  </div>
  <footer data-i18n="footer"></footer>
</div>
<script id="i18n-data" type="application/json">${i18n}</script>
<script>
var DICT = JSON.parse(document.getElementById("i18n-data").textContent);
var lang = localStorage.getItem("ara1713-lang") || "en";
if (!DICT[lang]) lang = "en";
var lastPlan = null;
function t(k){ return (DICT[lang] && DICT[lang][k]) || DICT.en[k] || k; }
function esc(s){ return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;"); }
function applyLang(){
  document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
  document.querySelectorAll("[data-i18n]").forEach(function(el){ el.textContent = t(el.getAttribute("data-i18n")); });
  document.querySelectorAll("[data-lang]").forEach(function(b){ b.classList.toggle("on", b.getAttribute("data-lang") === lang); });
  if (lastPlan) render(lastPlan);
}
document.querySelectorAll("[data-lang]").forEach(function(b){
  b.addEventListener("click", function(){
    lang = b.getAttribute("data-lang");
    localStorage.setItem("ara1713-lang", lang);
    applyLang();
  });
});
function plateChips(plates){
  if (!plates.length) return '<span class="plate small">' + esc(t("barOnly")) + "</span>";
  return plates.map(function(p){
    var cls = p >= 20 ? "plate big" : p <= 2.5 ? "plate small" : "plate";
    return '<span class="' + cls + '">' + p + "</span>";
  }).join("");
}
function render(p){
  lastPlan = p;
  document.getElementById("hero-total").textContent = p.totals.plannedKg + " kg";
  var pills = [
    t("floorTotal") + " <b>" + p.totals.floorKg + " kg</b>",
    t("secureTotal") + " <b>" + p.totals.secureKg + " kg</b>",
    t("dots") + " <b>" + p.totals.plannedDots + "</b>",
    t("weightClass") + " <b>" + esc(p.weightClass) + "</b>" +
      (p.marginToClassLimitKg !== null ? " · " + p.marginToClassLimitKg + " " + t("marginUnder") : ""),
    esc(p.name) + " · " + p.bodyweightKg + " kg · " + t(p.strategy)
  ];
  document.getElementById("hero-pills").innerHTML = pills.map(function(x){ return '<span class="pill">' + x + "</span>"; }).join("");
  document.getElementById("cards").innerHTML = p.lifts.map(function(l){
    var attempts = l.attempts.map(function(a){
      return '<div class="attempt a' + a.n + '"><span class="role">' + a.n + " · " + esc(t(a.role)) + '</span>' +
        '<span class="kg">' + a.kg + '</span><span class="pct">kg · ' + a.pctOfTrainingMax + "% " + esc(t("ofTrainingMax")) +
        (a.jumpKg !== null ? " · +" + a.jumpKg : "") + "</span>" +
        '<span class="plates">' + plateChips(a.platesPerSide) +
        '<span class="pct">' + esc(t("platesPerSide")) + "</span></span></div>";
    }).join("");
    var warm = l.warmups.map(function(w){ return w.kg + "×" + w.reps; }).join(" · ");
    return '<article class="card"><h3>' + esc(t(l.lift)) + '</h3><div class="tm">' +
      esc(t("trainingMax")) + ": " + l.trainingMaxKg + " kg</div>" + attempts +
      '<div class="warm"><b>' + esc(t("warmup")) + "</b>" + esc(warm) + "</div></article>";
  }).join("");
  document.getElementById("flags").innerHTML = p.flags.length
    ? '<ul class="notes">' + p.flags.map(function(f){ return "<li>" + esc(t(f)) + "</li>"; }).join("") + "</ul>"
    : "<p>" + esc(t("noFlags")) + "</p>";
  document.getElementById("recs").innerHTML =
    p.recommendations.map(function(r){ return "<li>" + esc(t(r)) + "</li>"; }).join("");
  document.getElementById("goalbox").innerHTML = p.goal
    ? '<h2 style="margin-top:18px">' + esc(t("goalTitle")) + '</h2><p>' + p.goal.goalTotalKg + " kg · " +
      esc(t("neededDeadlift")) + ": <b>" + p.goal.neededDeadliftThirdKg + " kg</b> — " +
      esc(t(p.goal.status === "out-of-reach" ? "outOfReach" : p.goal.status)) + "</p>"
    : "";
}
function showError(msg){ document.getElementById("err").textContent = msg ? t("error") + ": " + msg : ""; }
function loadDemo(){
  fetch("/api/demo").then(function(r){ return r.json(); }).then(function(p){ showError(""); render(p); })
    .catch(function(e){ showError(String(e)); });
}
document.getElementById("btn-demo").addEventListener("click", loadDemo);
document.getElementById("btn-plan").addEventListener("click", function(){
  var goal = parseFloat(document.getElementById("f-goal").value);
  var body = {
    name: document.getElementById("f-name").value,
    bodyweightKg: parseFloat(document.getElementById("f-bw").value),
    sex: document.getElementById("f-sex").value,
    strategy: document.getElementById("f-strategy").value,
    lifts: {
      squat: parseFloat(document.getElementById("f-squat").value),
      bench: parseFloat(document.getElementById("f-bench").value),
      deadlift: parseFloat(document.getElementById("f-deadlift").value)
    }
  };
  if (isFinite(goal) && goal > 0) body.goalTotalKg = goal;
  fetch("/api/plan", { method:"POST", headers:{ "content-type":"application/json" }, body: JSON.stringify(body) })
    .then(function(r){ return r.json().then(function(d){ if (!r.ok) throw new Error(d.error || r.status); return d; }); })
    .then(function(p){ showError(""); render(p); })
    .catch(function(e){ showError(e.message); });
});
applyLang();
loadDemo();
</script>
</body>
</html>
`;
}
