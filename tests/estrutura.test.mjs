// A estrutura do repositório: o que as skills, o contrato, os catálogos e o modelo de issue prometem uns aos outros.
// Nenhum script de projeto existe ainda (0.1.0): estes testes travam o formato antes do conteúdo.
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
// Um checkout no Windows pode trazer CRLF: os testes leem como LF.
const read = (...p) => fs.readFileSync(path.join(ROOT, ...p), 'utf8').replace(/\r\n/g, '\n');
const json = (...p) => JSON.parse(read(...p));

const FAMILIA = ['petrobras-o11', 'petrobras-o11-setup', 'petrobras-o11-dev', 'petrobras-o11-seguranca'];
const DONAS = ['petrobras-o11-setup', 'petrobras-o11-dev', 'petrobras-o11-seguranca'];
const FASES = ['setup', 'dev', 'seguranca', 'liberacao'];
const TEMAS = ['NOM', 'ARQ', 'INT', 'SEG', 'DAD', 'UI', 'TST', 'ENT'];
const TIPOS_DE_COMPONENTE = ['UI', 'Connector-External-API', 'Connector-DB', 'Logic', 'Testes', 'Plataforma'];

/** O front matter de um SKILL.md, campo a campo (uma linha por campo, como as skills desta família escrevem). */
function frontmatter(text) {
  const m = /^---\n([\s\S]*?)\n---\n/.exec(text);
  assert.ok(m, 'o SKILL.md começa com front matter');
  const fields = {};
  for (const line of m[1].split('\n')) {
    const f = /^([a-z-]+):\s*(.*)$/.exec(line);
    if (f) fields[f[1]] = f[2].trim();
  }
  return fields;
}

/** As entradas "### ..." de uma seção "## <secao>", fora de blocos cercados: o título e os campos "- **Campo:** valor". */
function entradas(texto, secao) {
  const inicio = texto.indexOf(`\n## ${secao}\n`);
  assert.ok(inicio >= 0, `falta a seção "## ${secao}"`);
  const corpo = texto.slice(inicio + secao.length + 5).replace(/```[\s\S]*?```/g, '');
  return parseEntradas(corpo);
}

function parseEntradas(corpo) {
  return corpo
    .split(/^### /m)
    .slice(1)
    .map((bloco) => {
      const [titulo, ...linhas] = bloco.split('\n');
      const campos = {};
      for (const l of linhas) {
        const f = /^- \*\*([^*]+):\*\* (.+)$/.exec(l);
        if (f) campos[f[1]] = f[2].trim();
      }
      return { titulo: titulo.trim(), campos };
    });
}

/** O primeiro bloco cercado depois de "## Formato": o exemplo que o próprio arquivo mostra. */
function exemploDoFormato(texto) {
  const i = texto.indexOf('\n## Formato\n');
  assert.ok(i >= 0, 'falta a seção "## Formato"');
  const m = /```\n([\s\S]*?)```/.exec(texto.slice(i));
  assert.ok(m, 'a seção "## Formato" mostra um exemplo num bloco cercado');
  return parseEntradas(m[1]);
}

function confereRegra({ titulo, campos }) {
  const m = /^PB-([A-Z]+)-(\d{3}) · (.+)$/.exec(titulo);
  assert.ok(m, `título fora do formato: "${titulo}"`);
  assert.ok(TEMAS.includes(m[1]), `tema desconhecido em ${titulo}`);
  for (const campo of ['Regra', 'Nível', 'Origem', 'Confere', 'Skill', 'Fase', 'Estado']) {
    assert.ok(campos[campo], `${titulo}: falta o campo ${campo}`);
  }
  assert.ok(['obrigatória', 'recomendada'].includes(campos['Nível']), `${titulo}: nível "${campos['Nível']}"`);
  assert.ok(DONAS.includes(campos.Skill), `${titulo}: skill "${campos.Skill}"`);
  assert.ok(FASES.includes(campos.Fase), `${titulo}: fase "${campos.Fase}"`);
  assert.ok(['vigente', 'fontes divergem', 'a confirmar'].includes(campos.Estado), `${titulo}: estado "${campos.Estado}"`);
  // Uma regra inferida nunca é apresentada como obrigatória (anti-objetivo do desenho).
  if (/^inferida/i.test(campos.Origem)) assert.equal(campos['Nível'], 'recomendada', `${titulo}: inferida e obrigatória`);
  return `PB-${m[1]}-${m[2]}`;
}

function confereComponente({ titulo, campos }) {
  const m = /^(C-\d{3}) · (.+)$/.exec(titulo);
  assert.ok(m, `título fora do formato: "${titulo}"`);
  for (const campo of ['Tipo', 'Para quê', 'Origem', 'Estado']) assert.ok(campos[campo], `${titulo}: falta o campo ${campo}`);
  assert.ok(TIPOS_DE_COMPONENTE.includes(campos.Tipo), `${titulo}: tipo "${campos.Tipo}"`);
  assert.ok(['provisório', 'oficial'].includes(campos.Estado), `${titulo}: estado "${campos.Estado}"`);
  return m[1];
}

describe('as skills', () => {
  test('a família tem as quatro skills do desenho, e só elas', () => {
    const dirs = fs
      .readdirSync(path.join(ROOT, 'skills'), { withFileTypes: true })
      .filter((d) => d.isDirectory())
      .map((d) => d.name)
      .sort();
    assert.deepEqual(dirs, [...FAMILIA].sort());
  });

  for (const nome of FAMILIA) {
    test(`${nome}: o front matter vale para qualquer host`, () => {
      const fm = frontmatter(read('skills', nome, 'SKILL.md'));
      assert.equal(fm.name, nome, 'o nome é o da pasta');
      assert.match(fm.name, /^[a-z0-9]+(-[a-z0-9]+)*$/);
      assert.ok(fm.name.length <= 64);
      assert.ok(fm.description, 'tem descrição');
      assert.ok(fm.description.length <= 1024, `a descrição tem ${fm.description.length} caracteres (máximo 1024)`);
      // Num valor YAML sem aspas, ": " abre um mapa e quebra a leitura do front matter.
      assert.ok(!fm.description.includes(': '), 'a descrição não tem ": "');
      // Com este campo, o modelo não consegue carregar a skill, e a orquestradora fica sem ela.
      assert.equal(fm['disable-model-invocation'], undefined);
    });
  }
});

describe('a versão', () => {
  test('o versao.json e o CHANGELOG dizem a mesma versão', () => {
    const v = json('skills', 'petrobras-o11', 'versao.json');
    assert.match(v.versao, /^\d+\.\d+\.\d+$/);
    assert.ok(Number.isInteger(v.versaoContrato) && v.versaoContrato >= 1);
    const topo = /^## (\d+\.\d+\.\d+)/m.exec(read('CHANGELOG.md'));
    assert.equal(topo?.[1], v.versao, 'a primeira versão do CHANGELOG é a do versao.json');
  });
});

describe('o contrato', () => {
  const versao = json('skills', 'petrobras-o11', 'versao.json');
  const projeto = json('skills', 'petrobras-o11', 'contrato', 'projeto.schema.json');
  const registro = json('skills', 'petrobras-o11', 'contrato', 'registro.schema.json');
  const tipos = registro.properties.tipo.enum;

  test('os dois esquemas são da versão de contrato do versao.json', () => {
    assert.equal(projeto.properties.versaoContrato.const, versao.versaoContrato);
    assert.equal(registro.properties.versaoContrato.const, versao.versaoContrato);
  });

  test('os tipos do registro são os mesmos no esquema e na tabela do contrato', () => {
    const doc = read('skills', 'petrobras-o11', 'contrato', 'README.md');
    const naTabela = [...doc.matchAll(/^\| `([a-z-]+)` \|/gm)].map((m) => m[1]);
    assert.deepEqual([...naTabela].sort(), [...tipos].sort());
  });

  test('todo tipo do registro tem os seus detalhes definidos no esquema', () => {
    const definidos = registro.allOf.map((r) => r.if.properties.tipo.const);
    assert.deepEqual([...definidos].sort(), [...tipos].sort());
  });

  test('os detalhes de uma entrada não aceitam campo de segredo', () => {
    const proibidos = registro.$defs.semSegredo.propertyNames.not.enum;
    for (const nome of ['valor', 'senha', 'password', 'token', 'secret', 'connectionString']) {
      assert.ok(proibidos.includes(nome), `"${nome}" devia ser proibido`);
    }
  });

  test('o exemplo de projeto.json da setup tem os campos obrigatórios e a versão atual', () => {
    const ex = json('skills', 'petrobras-o11-setup', 'assets', 'projeto.exemplo.json');
    for (const k of projeto.required) assert.ok(k in ex, `falta ${k}`);
    assert.equal(ex.versaoContrato, versao.versaoContrato);
    assert.equal(ex.versaoSkills, versao.versao);
    assert.ok(ex.aplicacoes.length >= 1);
    for (const app of ex.aplicacoes) {
      for (const k of projeto.$defs.aplicacao.required) assert.ok(k in app, `falta aplicacoes[].${k}`);
    }
    for (const k of projeto.properties.ambiente.required) assert.ok(k in ex.ambiente, `falta ambiente.${k}`);
    assert.equal(ex.feedback.compartilharComKit, false, 'o kit público fica desligado por padrão');
  });
});

describe('os catálogos', () => {
  test('o exemplo do formato de regra passa no próprio formato', () => {
    const exemplo = exemploDoFormato(read('catalogo', 'regras.md'));
    assert.equal(exemplo.length, 1);
    confereRegra(exemplo[0]);
  });

  test('toda regra segue o formato, e os ids não se repetem', () => {
    const ids = entradas(read('catalogo', 'regras.md'), 'Regras').map(confereRegra);
    assert.equal(new Set(ids).size, ids.length, 'id repetido');
  });

  test('o exemplo do formato de componente passa no próprio formato', () => {
    const exemplo = exemploDoFormato(read('catalogo', 'componentes.md'));
    assert.equal(exemplo.length, 1);
    confereComponente(exemplo[0]);
  });

  test('todo componente segue o formato, e os ids não se repetem', () => {
    const lista = entradas(read('catalogo', 'componentes.md'), 'Componentes');
    assert.ok(lista.length > 0, 'a lista inicial não está vazia');
    const ids = lista.map(confereComponente);
    assert.equal(new Set(ids).size, ids.length, 'id repetido');
  });
});

describe('o endereço do repositório da família', () => {
  // O dono muda quando o repositório for para o GitHub da Petrobras: este teste garante que ele muda em todo lugar.
  const PULAR = new Set(['.git', 'node_modules']);
  const textos = (dir) =>
    fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
      if (PULAR.has(d.name)) return [];
      const p = path.join(dir, d.name);
      return d.isDirectory() ? textos(p) : [p];
    });

  test('todo lugar cita o dono do repositório de feedback do exemplo, e nenhum ficou com marcador', () => {
    const { repositorio } = json('skills', 'petrobras-o11-setup', 'assets', 'projeto.exemplo.json').feedback;
    const [dono, nome] = repositorio.split('/');
    assert.equal(nome, 'petrobras-o11-kit');
    assert.ok(!/owner|dono|<|>/i.test(dono), `o exemplo ainda tem um marcador: ${repositorio}`);
    const encontrados = new Map();
    for (const arquivo of textos(ROOT)) {
      for (const m of fs.readFileSync(arquivo, 'utf8').matchAll(/([A-Za-z0-9<>_-]+)\/petrobras-o11-kit\b/g)) {
        encontrados.set(m[1], path.relative(ROOT, arquivo));
      }
    }
    for (const [achado, arquivo] of encontrados) assert.equal(achado, dono, `${arquivo} cita ${achado}`);
  });

  test('o README mostra o comando de instalação com esse dono', () => {
    const { repositorio } = json('skills', 'petrobras-o11-setup', 'assets', 'projeto.exemplo.json').feedback;
    assert.ok(read('README.md').includes(`npx skills add ${repositorio}`));
  });
});

describe('o modelo de issue de lição', () => {
  test('tem as seções do desenho, na ordem', () => {
    const texto = read('.github', 'ISSUE_TEMPLATE', 'licao.md');
    const secoes = [...texto.matchAll(/^## (.+)$/gm)].map((m) => m[1]);
    assert.deepEqual(secoes, [
      'Área',
      'Regra afetada',
      'Versões',
      'Sintoma',
      'Causa',
      'Resolução',
      'Custo',
      'Evidências',
      'Proposta',
    ]);
    assert.match(texto, /^labels: licao$/m);
  });
});

describe('nenhum segredo no repositório', () => {
  const PULAR = new Set(['.git', 'node_modules', 'tests']);
  const PADROES = [
    /-----BEGIN [A-Z ]*PRIVATE KEY-----/,
    /\bgh[pousr]_[A-Za-z0-9]{30,}\b/,
    /\bAKIA[0-9A-Z]{16}\b/,
    /\b(password|senha|pwd)\s*=\s*[^\s;]+/i,
  ];

  function arquivos(dir) {
    return fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
      if (PULAR.has(d.name)) return [];
      const p = path.join(dir, d.name);
      return d.isDirectory() ? arquivos(p) : [p];
    });
  }

  test('nenhum arquivo tem formato de chave, token ou senha', () => {
    for (const arquivo of arquivos(ROOT)) {
      if (!/\.(md|json|mjs|js|yml|yaml|txt)$/.test(arquivo)) continue;
      const texto = fs.readFileSync(arquivo, 'utf8');
      for (const p of PADROES) assert.ok(!p.test(texto), `${path.relative(ROOT, arquivo)} casa com ${p}`);
    }
  });
});
