// Presentation only: no theme data is written to a game design document.
export const GROUPS=[
  {
    "id": "design",
    "title": "Tasarım & deneyim",
    "color": "#bd9be5",
    "header": "#44354f",
    "types": [
      "vision",
      "goal",
      "player",
      "motivation",
      "experience",
      "hypothesis",
      "strategy",
      "risk",
      "balance",
      "dynamic"
    ]
  },
  {
    "id": "systems",
    "title": "Sistem & mekanik",
    "color": "#76c9b7",
    "header": "#25483f",
    "types": [
      "system",
      "subgraph",
      "mechanic",
      "action",
      "loop",
      "feedback",
      "progression",
      "session",
      "fsm",
      "transition",
      "state"
    ]
  },
  {
    "id": "logic",
    "title": "Mantık & veri",
    "color": "#91b7e8",
    "header": "#2d405a",
    "types": [
      "input",
      "output",
      "variable",
      "formula",
      "decision",
      "condition",
      "event",
      "timing",
      "spatial"
    ]
  },
  {
    "id": "economy",
    "title": "Ekonomi & içerik",
    "color": "#dfbc77",
    "header": "#51442e",
    "types": [
      "resource",
      "reward",
      "asset",
      "content",
      "inventory",
      "recipe",
      "entity",
      "loot",
      "market"
    ]
  },
  {
    "id": "gameplay",
    "title": "Oynanış & etkileşim",
    "color": "#e59e91",
    "header": "#503633",
    "types": [
      "combat",
      "ability",
      "quest",
      "match",
      "team",
      "agentBehavior",
      "interface"
    ]
  },
  {
    "id": "production",
    "title": "Teknik & üretim",
    "color": "#9ca9bb",
    "header": "#39414d",
    "types": [
      "technical",
      "persistence",
      "network",
      "metric",
      "invariant",
      "task",
      "milestone",
      "acceptance",
      "test",
      "note"
    ]
  }
];
export const NODE_STYLE=Object.fromEntries(GROUPS.flatMap(g=>g.types.map(t=>[t,g])));
export const LINK_COLORS={flow:'#89afe3',data:'#76c9b7',dependency:'#dfbc77',verification:'#bd9be5',influence:'#e3a5bc',feedback:'#a4ce83',tradeoff:'#e59e91'};
export const FONT_STACK='"Segoe UI",system-ui,Arial,sans-serif';
