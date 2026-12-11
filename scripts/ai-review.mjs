#!/usr/bin/env node
// Revisor de ARQUITECTURA con IA para pull requests (Walberry).
// Consejos del video: (1) revisor IA en el pipeline de PRs, (2) arquitectura no sintaxis,
// (3) gatear el merge hasta que pase (crítico bloquea, aviso informativo).
import { readFileSync } from 'node:fs';

const API_KEY = process.env.LLM_API_KEY;
const URL_IA  = process.env.LLM_URL   || 'https://api.deepseek.com/chat/completions';
const MODELO  = process.env.LLM_MODELO || 'deepseek-chat';
const TOKEN   = process.env.GITHUB_TOKEN;
const REPO    = process.env.GITHUB_REPOSITORY;
const DIFF    = process.env.DIFF_FILE || '/tmp/pr.diff';

function prNumber() {
  try { const e = JSON.parse(readFileSync(process.env.GITHUB_EVENT_PATH || '', 'utf8')); return e?.pull_request?.number || e?.number || null; }
  catch { return null; }
}

const PROMPT = `Eres un revisor senior de ARQUITECTURA y corrección de negocio, NO de sintaxis ni de estilo.
Revisa el diff de código que viene a continuación y detecta SOLO lo que rompe producción:

- Errores de lógica de negocio (casos mal resueltos, invariantes rotos, estados inconsistentes).
- Vectores de SQL injection (concatenación de consultas, parámetros sin escapar, interpolación en SQL).
- Casos borde sin manejar (nulls, vacíos, límites, errores de red, reintentos, concurrencia).
- Consultas N+1 (bucles que disparan una query por iteración).
- MARCA SIEMPRE cualquier cosa que toque PAGOS o BORRADO DE DATOS, aunque parezca menor.

IGNORA por completo: estilo, formato, nombres, typos, preferencias de linter, cambios cosméticos.
Tu revisión debe cazar lo que rompe en producción, no lo que rompe un linter.

Responde ESTRICTAMENTE en JSON, sin texto alrededor, con esta forma:
{"resumen":"una frase","issues":[{"severidad":"critica|aviso|info","archivo":"ruta","linea":0,"titulo":"...","descripcion":"...","sugerencia":"..."}]}
Si no hay issues relevantes, devuelve {"resumen":"sin hallazgos","issues":[]}.`;

function extractJson(t) {
  const a = t.indexOf('{'); const b = t.lastIndexOf('}');
  if (a >= 0 && b > a) return t.slice(a, b + 1);
  return t;
}

async function main() {
  if (!API_KEY) { console.error('Falta LLM_API_KEY'); process.exit(2); }
  let diff = '';
  try { diff = readFileSync(DIFF, 'utf8'); } catch (e) { console.log('Sin diff que revisar'); return; }
  if (!diff.trim()) { console.log('Diff vacío'); return; }
  const MAX = 40000;
  const cortado = diff.length > MAX;
  const cuerpo = diff.slice(0, MAX) + (cortado ? '\n\n[DIFF TRUNCADO POR TAMAÑO]' : '');

  const r = await fetch(URL_IA, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + API_KEY },
    body: JSON.stringify({
      model: MODELO,
      messages: [
        { role: 'system', content: PROMPT },
        { role: 'user', content: 'Diff del PR:\n\n' + cuerpo }
      ],
      temperature: 0,
      response_format: { type: 'json_object' }
    })
  });
  if (!r.ok) { console.error('LLM respondió ' + r.status + ': ' + (await r.text()).slice(0, 400)); process.exit(2); }
  const d = await r.json();
  const texto = (d.choices?.[0]?.message?.content) || (d.content?.[0]?.text) || '';

  let issues = [];
  let resumen = '';
  try {
    const j = JSON.parse(extractJson(texto));
    resumen = j.resumen || '';
    issues = Array.isArray(j.issues) ? j.issues : [];
  } catch {
    console.error('No se pudo parsear la respuesta JSON del revisor.');
    console.error('Respuesta:', texto.slice(0, 800));
    process.exit(2);
  }

  const criticas = issues.filter(i => String(i.severidad).toLowerCase() === 'critica');
  const avisos   = issues.filter(i => String(i.severidad).toLowerCase() === 'aviso');
  const infos    = issues.filter(i => String(i.severidad).toLowerCase() === 'info');

  const lineas = [
    '## 🤖 Revisión de arquitectura (IA)',
    '',
    resumen ? `**Resumen:** ${resumen}` : '',
    '',
    criticas.length ? `🔴 **${criticas.length} crítico(s)** — bloquean el merge` : '🟢 Sin críticos',
    avisos.length   ? `🟡 **${avisos.length} aviso(s)**` : '',
    infos.length    ? `🔵 **${infos.length} info**` : ''
  ].filter(Boolean);

  const fila = i => `- \`${i.archivo || '?'}:${i.linea || 0}\` **[${i.severidad}]** ${i.titulo || ''} — ${i.descripcion || ''}${i.sugerencia ? '\n  - _Sugerencia:_ ' + i.sugerencia : ''}`;

  for (const [t, arr] of [['Críticos', criticas], ['Avisos', avisos], ['Info', infos]]) {
    if (arr.length) { lineas.push('', `### ${t}`, ...arr.map(fila)); }
  }

  const cuerpoMensaje = lineas.join('\n').slice(0, 60000);

  console.log(cuerpoMensaje);

  // Publicar comentario en el PR
  const n = prNumber();
  if (TOKEN && REPO && n) {
    const api = 'https://api.github.com/repos/' + REPO + '/issues/' + n + '/comments';
    try {
      const p = await fetch(api, { method: 'POST', headers: { 'Authorization': 'Bearer ' + TOKEN, 'Content-Type': 'application/json', 'Accept': 'application/vnd.github+json' }, body: JSON.stringify({ body: cuerpoMensaje }) });
      if (!p.ok) console.error('No se pudo publicar el comentario: ' + p.status);
    } catch (e) { console.error('Error publicando comentario: ' + e.message); }
  }

  // Umbral: crítico bloquea el merge
  if (criticas.length) { console.log('\nRESULTADO: BLOQUEADO (' + criticas.length + ' crítico(s))'); process.exit(1); }
  console.log('\nRESULTADO: OK');
}

main().catch(e => { console.error(e); process.exit(2); });
