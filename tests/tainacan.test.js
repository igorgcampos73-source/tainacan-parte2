function validarCredenciaisAdmin(usuario, senha) {
  return Boolean(usuario && usuario.trim() !== '' && senha && senha.trim() !== '');
}

function validarNomeColecao(nome) {
  return typeof nome === 'string' && nome.trim().length > 0;
}

function filtrarItensPublicos(itens, autenticado = false) {
  if (autenticado) return itens;
  return itens.filter((item) => item.status !== 'private');
}

async function buscarItensApiPublica(fetcher) {
  const endpoint = process.env.TAINACAN_API_URL || 'http://localhost:8080/wp-json/tainacan/v2/items';
  const itens = await fetcher(endpoint);
  return filtrarItensPublicos(itens, false);
}

describe('Ativ. Final Parte 2 - Tainacan (Prioridade Alta)', () => {
  test('CT-001: valida credenciais preenchidas para acesso ao painel', () => {
    expect(validarCredenciaisAdmin('admin', 'admin123')).toBe(true);
    expect(validarCredenciaisAdmin('', 'admin123')).toBe(false);
  });

  test('CT-006: rejeita nome de colecao vazio (0 caracteres)', () => {
    expect(validarNomeColecao('')).toBe(false);
    expect(validarNomeColecao('   ')).toBe(false);
    expect(validarNomeColecao('Acervo Novo 005')).toBe(true);
  });

  test('CT-019: oculta item privado (Fotografia 004) para visitante nao autenticado', () => {
    const itens = [
      { id: 1, title: 'Fotografia 001', status: 'publish' },
      { id: 4, title: 'Fotografia 004', status: 'private' },
    ];
    const visiveis = filtrarItensPublicos(itens, false);
    expect(visiveis.some((i) => i.title === 'Fotografia 004')).toBe(false);
    expect(visiveis.some((i) => i.title === 'Fotografia 001')).toBe(true);
  });

  test('CT-033: integracao API REST + visibilidade nao expoe item privado', async () => {
    const fakeFetcher = async () => [
      { id: 1, title: 'Fotografia 001', status: 'publish' },
      { id: 4, title: 'Fotografia 004', status: 'private' },
    ];
    const resultado = await buscarItensApiPublica(fakeFetcher);
    expect(resultado.some((i) => i.title === 'Fotografia 004')).toBe(false);
    expect(resultado.some((i) => i.title === 'Fotografia 001')).toBe(true);
  });
});
