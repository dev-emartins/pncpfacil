# PNCP Fácil

Aplicação React + Vite para consulta simplificada ao **Portal Nacional de Contratações Públicas (PNCP)**.

## Arquitetura

O projeto segue princípios de **Clean Architecture** e **Clean Code** adaptados a um frontend SPA:

```
src/
├── api/              # Infraestrutura — cliente HTTP do PNCP
├── constants/        # Constantes de domínio (modalidades, page size)
├── hooks/            # Casos de uso / orquestração (busca, detalhe)
├── utils/            # Funções puras (formatters)
├── components/
│   ├── common/       # UI reutilizável (form, pagination, cards, feedback)
│   ├── layout/       # Header, Footer, NavBar, Logo
│   └── ui/           # Botões e elementos atômicos
├── pages/            # Camada de apresentação (finas, compostas)
├── routes.jsx        # Configuração de rotas isolada
├── main.jsx          # Bootstrap
└── styles/
```

### Separação de responsabilidades

| Camada            | Responsabilidade                                      |
|-------------------|-------------------------------------------------------|
| `utils/`          | Formatação de datas, CNPJ, valores — sem side-effects |
| `api/`            | Comunicação com a API PNCP                            |
| `hooks/`          | Estado de busca/paginação e carregamento de detalhe   |
| `components/common/` | Formulários, paginação, skeleton, mensagens        |
| `pages/`          | Composição: filtros + lista/detalhe específicos       |

### Benefícios da refatoração

- **Zero duplicação** de formatters (antes copiados em 8+ arquivos)
- **Um único ponto** de alteração para endpoints e headers da API
- Páginas de listagem reduzidas de ~230 linhas para ~100–120
- Componentes testáveis de forma isolada
- Dependência `lodash` removida (não era necessária)

## Scripts

```bash
npm install
npm run dev      # http://localhost:8080
npm run build
npm run preview
```

## Stack

- React 19 + React Router 7
- Vite 7 + Tailwind CSS 4
- Lucide React (ícones)
