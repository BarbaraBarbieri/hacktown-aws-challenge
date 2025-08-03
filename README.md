# Hidrate-se

Uma aplicação Next.js para incentivar a hidratação através de um animal virtual em um aquário.

## Funcionalidades

- **Aquário Virtual**: Exibe um animal escolhido (baleia, peixe, estrela do mar, jacaré) em um aquário
- **Nível da Água**: Diminui linearmente em 2 horas (0% a 100%)
- **Animação do Animal**: O animal flutua na água e ajusta sua posição conforme o nível
- **Estados do Animal**: 
  - Feliz (acima de 20% de água)
  - Triste (abaixo de 20% de água)
  - Morrendo (0% de água)
- **Registro de Bebida**: Câmera para tirar foto e registrar hidratação
- **Seletor de Animal**: Permite trocar entre os 4 animais disponíveis

## Tecnologias

- Next.js 14
- TypeScript
- Tailwind CSS
- Lucide React (ícones)

## Como executar

1. Instale as dependências:
```bash
npm install
```

2. Execute o projeto:
```bash
npm run dev
```

3. Abra [http://localhost:3000](http://localhost:3000) no navegador

## Design

- Interface mobile-friendly
- Fundo branco, texto preto
- Elementos em azul água (#00AEEF)
- Tipografia Poppins
- Animações suaves e responsivas

## Desenvolvimento

Este projeto foi desenvolvido com **Amazon Q Developer CLI** durante o **Hack Town 2025**.