# Saúde Conecta — React + TypeScript

Projeto organizado em componentes, páginas e estilos, com arquivos TSX.

## Estrutura

- `src/components`: componentes reutilizáveis (`Card`, `Navbar`, `Footer`, `ServiceCard`, `PageHeading`)
- `src/pages`: telas do site, incluindo a área administrativa (`AdminPage.tsx`)
- `src/styles`: estilos globais
- `src/data.ts`: dados demonstrativos
- `src/App.tsx`: layout principal e navegação entre páginas
- `src/main.tsx`: inicialização

## Rodar localmente

```bash
npm install
npm run dev
```

Para build de produção: `npm run build`.

## Área administrativa

Na tela inicial de acesso, selecione **Acesso administrativo**. O painel permite:

- consultar e atualizar o status das solicitações de atendimento;
- cadastrar, editar e excluir unidades de saúde;
- cadastrar, editar e excluir profissionais da saúde;
- cadastrar, editar e excluir medicamentos e atualizar quantidades.

Os dados desta versão são demonstrativos e ficam somente no estado da aplicação. Eles não são gravados em banco de dados e podem ser perdidos ao atualizar a página. A documentação do TCC prevê o uso de banco de dados, mas não especifica tecnologia ou estrutura; a integração deverá ser feita em uma etapa posterior.
