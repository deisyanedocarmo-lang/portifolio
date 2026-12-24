// Capas leves dos vídeos (23/12/2026). Pra cada capa usada em creator.ts gera:
//  - <capa>-leve.webp (720 px de largura), que é a que o site mostra;
//  - um borrãozinho de ~300 bytes que já vem dentro da página, pro cartão nunca ficar em branco.
// Uso: node scripts/capas-leves.mjs            (atualiza public/videos e src/data/capas-leves.json)
//      node scripts/capas-leves.mjs <pasta>    (também aplica nas páginas prontas do gh-pages)
import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = fileURLToPath(new URL('..', import.meta.url));
const videos = join(raiz, 'public/videos');
const json = join(raiz, 'src/data/capas-leves.json');
const antes = existsSync(json) ? JSON.parse(readFileSync(json, 'utf8')) : {};
const conteudo = readFileSync(join(raiz, 'src/data/creator.ts'), 'utf8');
const capas = [...conteudo.matchAll(/^\s*capa: '([^']+)'/gm)].map((m) => m[1]);

const webp = (entrada, largura, qualidade, saida, extra = '') =>
  execFileSync('ffmpeg', ['-v', 'error', '-i', entrada, '-frames:v', '1', '-vf', `scale='min(${largura},iw)':-2:flags=lanczos${extra}`,
    '-c:v', 'libwebp', '-quality', String(qualidade), '-f', 'webp', ...(saida ? ['-y', saida] : ['-'])]);

const mapa = {};
for (const capa of capas) {
  const origem = join(videos, capa);
  if (!existsSync(origem)) continue;
  const leve = capa.replace(/\.[^.]+$/, '-leve.webp');
  if (!existsSync(join(videos, leve))) webp(origem, 720, 80, join(videos, leve));
  const borrao = antes[capa]?.borrao ?? `data:image/webp;base64,${webp(origem, 54, 30, undefined, ',gblur=sigma=2.5').toString('base64')}`;
  mapa[capa] = { leve, borrao };
  console.log(`${capa}: ${Math.round(statSync(origem).size / 1024)} KB -> ${Math.round(statSync(join(videos, leve)).size / 1024)} KB`);
}
writeFileSync(json, JSON.stringify(mapa, null, 2) + '\n');

const pasta = process.argv[2];
if (pasta) {
  const carregador = readFileSync(join(raiz, 'src/components/posters-leves.html'), 'utf8').match(/<script>[\s\S]*<\/script>/)[0];
  for (const { leve } of Object.values(mapa)) copyFileSync(join(videos, leve), join(pasta, 'videos', leve));
  for (const pagina of ['index.html', 'en/index.html', 'para-plataformas/index.html']) {
    const arquivo = join(pasta, pagina);
    let html = readFileSync(arquivo, 'utf8');
    html = html.replace(/data-poster="([^"]*\/)([^"/]+)"/g, (tudo, base, nome) =>
      mapa[nome] ? `data-poster="${base}${mapa[nome].leve}" style="background:url(${mapa[nome].borrao}) center/cover"` : tudo);
    html = html.replace(/<script>\(function\(\)\{var vs=\[\]\.slice\.call\(document\.querySelectorAll\('video\[data-poster\]'\)\)[\s\S]*?<\/script>/, () => carregador);
    writeFileSync(arquivo, html);
  }
}
