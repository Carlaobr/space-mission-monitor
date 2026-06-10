# 🛸 Space Mission Monitor

App mobile de monitoramento de missões espaciais desenvolvido em React Native + Expo para a disciplina de Cross-Platform Application Development — FIAP.

---

## 👥 Integrantes

| Nome | RM |
|------|-----|
| Carlos Augusto Pires da Silva | RM 564927 |
| Felipe Paula Burba Molonhoni | RM 564395 |
| Mateus Francisco Comim Magalhaes | RM 562119 |

---

## 📱 Funcionalidades

- **Dashboard** — Visão geral com energia, combustível, comunicação e estabilidade orbital com barras de progresso em tempo real
- **Sensores** — Monitoramento detalhado de temperatura, pressão atmosférica, oxigênio, radiação, nível de energia e combustível com indicadores NORMAL/CRÍTICO
- **Alertas automáticos** — Gerados a cada 5 segundos quando parâmetros atingem níveis críticos, com badge de contagem na tab de navegação
- **Formulário de Missão** — Cadastro e atualização dos dados da missão com validação completa de todos os campos
- **Persistência local** — Dados de missão e alertas salvos com AsyncStorage
- **Estado global** — Context API compartilhando sensores, alertas e dados de missão entre todas as telas
- **Navegação** — 4 tabs com Expo Router (Dashboard, Sensores, Alertas, Missão)

---

## 🛠️ Tecnologias

- React Native + Expo SDK 54
- Expo Router (navegação por tabs)
- Context API (gerenciamento de estado global)
- AsyncStorage (persistência local de dados)

---

## 🚀 Como rodar o projeto (Professor)

### Pré-requisitos

- [Node.js 18+](https://nodejs.org) instalado
- App **Expo Go** instalado no celular ([Android](https://play.google.com/store/apps/details?id=host.exp.exponent) / [iOS](https://apps.apple.com/app/expo-go/id982107779))
- Celular e computador na **mesma rede Wi-Fi**

### Passo a passo

**1. Clone o repositório**
```bash
git clone https://github.com/Carlaobr/space-mission-monitor.git
cd space-mission-monitor
```

**2. Instale as dependências**
```bash
npm install --legacy-peer-deps
```

**3. Inicie o projeto**
```bash
npx expo start
```

**4. Abra no celular**

Escaneie o QR Code que aparece no terminal com o app **Expo Go**.

---

## 📂 Estrutura do Projeto

```
space-mission-monitor/
├── app/
│   ├── _layout.js              # Layout raiz com MissionProvider
│   ├── index.js                # Redirect para dashboard
│   └── (tabs)/
│       ├── _layout.js          # Navegação por tabs (Expo Router)
│       ├── dashboard.js        # Tela principal com resumo geral
│       ├── sensors.js          # Painel de sensores detalhado
│       ├── alerts.js           # Central de alertas críticos
│       └── mission.js          # Formulário de dados da missão
├── context/
│   └── MissionContext.js       # Context API + AsyncStorage
├── app.json
├── babel.config.js
└── package.json
```
