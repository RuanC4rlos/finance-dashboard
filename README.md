<div align="center">
  <div bg-primary p-4 rounded-full inline-flex mb-4>
    <span style="font-size: 40px; font-weight: bold; color: #22c55e;">$</span>
  </div>
  
  # FinDash - Dashboard de Finanças Pessoais

  Uma aplicação web moderna, elegante e de alta performance para controle, gerenciamento e visualização de receitas e despesas pessoais.

  [Demonstração](#-demonstração) •
  [Funcionalidades](#-funcionalidades) •
  [Tecnologias](#-tecnologias) •
  [Como Rodar](#-como-rodar-localmente)
</div>

<br />

---

## 📸 Demonstração

Visão geral das principais telas e componentes do projeto.

### 📊 Dashboard
Visualização macro das finanças, com cards de resumo, gráfico de fluxo de caixa e distribuição de despesas.

<img src="screenshots/dashboard.png" alt="Tela do Dashboard Overview" width="800" />

### 📝 Transações
Tabela interativa com filtros avançados, paginação (se aplicável) e ações para criação, edição e exclusão segura das transações.

<img src="screenshots/transações.png" alt="Gerenciamento de Transações" width="800" />

### ⚙️ Configurações
Gerenciamento de preferências do usuário, alteração de temas e administração local de dados (como exportação para planilhas).

<img src="screenshots/configurações.png" alt="Configurações e Exportação" width="800" />

<br />

---

## ✨ Funcionalidades

- **Cadastro de Receitas e Despesas**: Adicione novos registros rapidamente com formulários tipados.
- **Categorização de Transações**: Organize onde e como você ganha/gasta o seu dinheiro.
- **Dashboard com Estatísticas**: Cartões dinâmicos que calculam seu saldo, entradas e saídas.
- **Gráficos Financeiros (Recharts)**: Análise visual intuitiva do fluxo de caixa e do peso de cada categoria nas despesas.
- **Filtros Avançados**: Filtre transações por tipo, categoria e intervalo de datas.
- **Dark Mode Nativo**: Suporte para temas Escuro, Claro e sincronização com o Sistema (via `next-themes`).
- **Persistência Local (Local Storage)**: Seus dados estão salvos e persistem mesmo após fechar a aba.
- **Exportação de Dados**: Possibilidade de exportar seus registros em formato CSV para planilhas.

<br />

---

## 🛠️ Tecnologias Utilizadas

O projeto foi construído empregando as bibliotecas mais modernas do ecossistema React para garantir flexibilidade, manutenção e produtividade:

- **[Next.js 14 (App Router)](https://nextjs.org/)**: Framework React robusto para a estrutura de rotas e melhor performance.
- **[TypeScript](https://www.typescriptlang.org/)**: Tipagem estática rigorosa que previne erros no desenvolvimento.
- **[Tailwind CSS](https://tailwindcss.com/)**: Estilização performática focada em utilitários.
- **[Shadcn/UI](https://ui.shadcn.com/)**: Componentes baseados em interfaces construídas usando Radix UI e Tailwind.
- **[Zustand](https://zustand-demo.pmnd.rs/)**: Gerenciador de estado global simples, veloz e com middleware de persistência.
- **[Recharts](https://recharts.org/)**: Componentes visuais para criação responsiva de gráficos de linhas, áreas e tortas.
- **[React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/)**: Combinação poderosa para validação flexível do formulário de transações.
- **[Lucide React](https://lucide.dev/)**: Pacote de ícones minimalistas e modernos.

<br />

---

## 📂 Estrutura do Projeto

O código-fonte segue a separação por padrões arquiteturais de *Feature-Driven Design*:

```text
src/
├── app/                  # Declaração das rotas principais da aplicação (App Router)
├── components/           # Todos os UI Components
│   ├── features/         # Componentes com forte relação ao domínio (ex: TransactionTable, Charts)
│   ├── shared/           # Componentes puramente visuais e reutilizáveis (Layout, ThemeToggle)
│   └── ui/               # Base visual dos componentes exportados pelo Shadcn/UI
├── hooks/                # Hooks costumizados (ex: filtros e cálculos complexos de transações)
├── store/                # Estados globais controlados pelo middleware Zustand
├── types/                # Definições rigorosas e genéricas TypeScript (Mapeamento de interfaces)
└── lib/                  # Código modular independente como formatadores ou utilitários
```

<br />

---

## 🚀 Objetivo e Aprendizados

Este projeto Open-Source tem como propósito atuar como um portfólio rico, evidenciando conhecimento aprofundado em:

- **Desenvolvimento Frontend Moderno**: Criação de layouts responsivos com CSS contemporâneo.
- **Arquitetura Modular**: Entendimento sobre limites de escopo num ecossistema puramente *Client-Side*.
- **Controle de Estado Complexo**: Como separar as mutações em actions utilizando persistência *in-browser*.
- **Manipulação Analítica**: Consolidar arrays complexas de dados de forma nativa e rápida para visualização através de tabelas e gráficos.

<br />

---

## 🎯 Como Rodar Localmente

Certifique-se que você possua o **Node.js** e o **npm** instalados na sua máquina.

1. **Clone este repositório**
    ```bash
    git clone https://github.com/RuanC4rlos/finance-dashboard.git
    cd finance-dashboard
    ```

2. **Instale as dependências**
    ```bash
    npm install
    # ou usando pnpm/yarn (pnpm install / yarn)
    ```

3. **Inicie o servidor de desenvolvimento**
    ```bash
    npm run dev
    ```

4. **Acesse via Browser**
    Abra [http://localhost:3000](http://localhost:3000) no seu navegador para utilizar o projeto.

<br />


