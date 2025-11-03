# Simulador de Mesa DMX - MINIMESA DMX LPG Mini-192

Aplicação web Next.js simulando a mesa de controle de iluminação DMX MINIMESA DMX LPG Mini-192.

## Funcionalidades

### Interface da Mesa
- **12 Canais Fixos**: Botões selecionáveis para controlar diferentes grupos de luzes
  - Canal 1: Cob Frontal
  - Canal 2: Todos Par LEDs
  - Canais 3-4: Movings Frontais
  - Canais 5-6: Movings Traseiros
  - Canal 7: Todas Ribaltas
  - Canais 8-12: Keylights

- **8 Sliders**: Controles de intensidade e efeitos
  - Slider 1: Intensidade Geral
  - Slider 2: Estrobo Ribaltas (quando canal 7 selecionado)
  - Sliders 3, 6, 7, 8: Canais RGB
  - Sliders 4, 5: Pan/Tilt Movings (quando canais 3-6 selecionados)

- **23 Bancos de Cenas**: Cenas pré-programadas
  - Bancos 01-09: Cores padrão (Branco, Vermelho, Azul, Laranja, Lilas, Verde, Rosa, Amarelo, Ciano)
  - Bancos Especiais: Com efeitos automáticos, Pan, Random, Tilt, etc.

- **Controles Gerais**:
  - Blackout: Desliga todas as luzes
  - Automático: Modo automático de cenas
  - Reset: Limpa todas as configurações

### Visualização
- Preview em tempo real mostrando a cor resultante da iluminação
- Indicador de intensidade
- Informações sobre cena ativa

## Tecnologias

- **Next.js 16** com App Router
- **TypeScript** para tipagem estática
- **Tailwind CSS** para estilização
- **Zustand** para gerenciamento de estado

## Como Executar

```bash
# Instalar dependências
npm install

# Executar em desenvolvimento
npm run dev

# Build para produção
npm run build

# Executar produção
npm start
```

Abra [http://localhost:3000](http://localhost:3000) no navegador.

## Próximos Passos

- [ ] Visualização 3D do templo
- [ ] Suporte a múltiplos layouts de igrejas
- [ ] Configuração customizável de equipamentos
- [ ] Exportação/importação de cenas
