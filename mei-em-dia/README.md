# MEI em Dia 📊

Um dashboard financeiro completo para autônomos e MEIs controlarem suas receitas, despesas e calcularem o DAS mensal.

## 🚀 Funcionalidades

### ✅ Implementadas
- **Autenticação completa** com Firebase Auth (login, cadastro, recuperação de senha)
- **Dashboard intuitivo** com cards de resumo e gráficos interativos
- **Controle de transações** (receitas e despesas) com categorias
- **Relatórios detalhados** com filtros por período e categoria
- **Exportação em PDF** dos relatórios
- **Cálculo automático do DAS** mensal estimado
- **Perfil do usuário** com informações de plano
- **Design responsivo** com Tailwind CSS
- **Rotas protegidas** com React Router

### 🎯 Principais Características
- Interface moderna e intuitiva
- Gráficos de receitas vs despesas (últimos 6 meses)
- Gráfico de pizza para despesas por categoria
- Tabela de transações recentes
- Sistema de categorias predefinidas
- Opção de transações recorrentes
- Planos gratuito e premium (simulado)

## 🛠️ Tecnologias Utilizadas

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **Roteamento**: React Router DOM
- **Autenticação**: Firebase Auth
- **Banco de dados**: Cloud Firestore
- **Gráficos**: Recharts
- **Exportação PDF**: jsPDF + html2canvas
- **Ícones**: Lucide React

## ⚡ Configuração e Instalação

### Pré-requisitos
- Node.js 16+ 
- npm ou yarn
- Conta no Firebase

### 1. Clone o repositório
```bash
git clone <repository-url>
cd mei-em-dia
```

### 2. Instale as dependências
```bash
npm install
```

### 3. Configure o Firebase

1. Crie um projeto no [Firebase Console](https://console.firebase.google.com)
2. Ative a autenticação por email/senha
3. Crie um banco Firestore
4. Copie as credenciais do Firebase
5. Edite o arquivo `src/config/firebase.ts` com suas credenciais:

```typescript
const firebaseConfig = {
  apiKey: "sua-api-key",
  authDomain: "seu-projeto.firebaseapp.com",
  projectId: "seu-projeto-id",
  storageBucket: "seu-projeto.appspot.com",
  messagingSenderId: "123456789",
  appId: "sua-app-id"
};
```

### 4. Configure as regras do Firestore

No Firebase Console, adicione as seguintes regras de segurança:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can read/write their own user document
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Users can read/write their own transactions
    match /transactions/{transactionId} {
      allow read, write: if request.auth != null && 
        request.auth.uid == resource.data.userId;
      allow create: if request.auth != null && 
        request.auth.uid == request.resource.data.userId;
    }
  }
}
```

### 5. Execute o projeto
```bash
npm start
```

O app estará disponível em `http://localhost:3000`

## 📱 Como Usar

### 1. Cadastro/Login
- Acesse a aplicação e crie uma conta ou faça login
- Use a opção "Esqueci minha senha" se necessário

### 2. Dashboard
- Visualize o resumo financeiro com saldo, receitas, despesas e DAS estimado
- Analise os gráficos de tendências e distribuição por categoria
- Veja as transações mais recentes

### 3. Novo Lançamento
- Clique em "Novo Lançamento" para adicionar receitas ou despesas
- Selecione o tipo (receita/despesa)
- Preencha valor, data, categoria e descrição
- Marque "Repetir mensalmente" para transações recorrentes

### 4. Relatórios
- Acesse a aba "Relatórios" para análises detalhadas
- Use os filtros por período, tipo e categoria
- Exporte relatórios em PDF com um clique
- Visualize totais por categoria

### 5. Perfil
- Gerencie suas informações pessoais
- Veja estatísticas de uso
- Simule upgrade para plano premium

## 🎨 Paleta de Cores

- **Azul escuro**: #0B3D91 (primary-950)
- **Azul claro**: #4FC3F7 (accent)
- **Cinza**: Tons de cinza do Tailwind
- **Verde**: Para receitas e valores positivos
- **Vermelho**: Para despesas e valores negativos

## 📊 Cálculo do DAS

O sistema calcula uma estimativa simples do DAS mensal:
- **Fórmula atual**: 5% do salário mínimo (R$ 1.412 em 2024)
- **Valor estimado**: R$ 70,60/mês

> **Nota**: Este é um cálculo simplificado para demonstração. Em produção, seria necessário implementar o cálculo real baseado na receita bruta e faixa de faturamento do MEI.

## 🚀 Deploy

### Vercel (Recomendado)
```bash
npm run build
# Deploy para Vercel
```

### Netlify
```bash
npm run build
# Upload da pasta build/ para Netlify
```

### Firebase Hosting
```bash
npm run build
firebase deploy
```

## 📝 Estrutura do Projeto

```
src/
├── components/          # Componentes reutilizáveis
│   ├── Login.tsx
│   ├── Signup.tsx
│   ├── ForgotPassword.tsx
│   ├── Layout.tsx
│   └── ProtectedRoute.tsx
├── contexts/           # Context API
│   └── AuthContext.tsx
├── pages/              # Páginas principais
│   ├── Dashboard.tsx
│   ├── NewTransaction.tsx
│   ├── Reports.tsx
│   └── Profile.tsx
├── services/           # Serviços e APIs
│   └── transactionService.ts
├── types/              # Tipos TypeScript
│   └── index.ts
├── config/             # Configurações
│   └── firebase.ts
└── App.tsx
```

## 🔧 Scripts Disponíveis

- `npm start` - Inicia o servidor de desenvolvimento
- `npm run build` - Cria build de produção
- `npm test` - Executa os testes
- `npm run eject` - Ejeta do Create React App

## 🤝 Contribuindo

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 🆘 Suporte

Se encontrar algum problema ou tiver dúvidas:

1. Verifique se o Firebase está configurado corretamente
2. Confirme se as regras do Firestore estão aplicadas
3. Verifique o console do navegador para erros
4. Abra uma issue no repositório

## 🎯 Roadmap Futuro

- [ ] Integração com bancos via Open Banking
- [ ] Notificações push para lembretes
- [ ] App mobile com React Native
- [ ] Integração com contadores
- [ ] Cálculo real do DAS por faixa de faturamento
- [ ] Backup automático de dados
- [ ] Relatórios mais avançados
- [ ] Categorias personalizáveis
- [ ] Multi-tenancy para contadores

---

**Desenvolvido com ❤️ para a comunidade MEI brasileira**
