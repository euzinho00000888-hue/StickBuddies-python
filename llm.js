// Liga as sugestões da IA à rede neural: ela continua aprendendo com o resultado.
(() => {
  const hints = new Map();
  for (const b of bodies) {
    const ai = b.brain.ai, original = ai.choose.bind(ai);
    ai.choose = (state, valid) => {
      const h = hints.get(b); hints.delete(b);
      const i = h ? ACTIONS.indexOf(h.action) : -1;
      return i >= 0 && valid[i] && realNow - h.t < 60 ? { i, guessed: false } : original(state, valid);
    };
  }
  window.__ask = () => JSON.stringify(bodies.map(b => ({
    name: b.def.short, personality: b.brain.p, needs: b.brain.needs,
    doing: b.brain.goal && b.brain.goal.name,
    valid: ACTIONS.filter(a => GOALS[a].util(b.brain) > 0),
  })));
  window.__llm = list => {
    for (const r of list) {
      const b = bodies.find(x => x.def.short === r.name);
      if (!b) continue;
      hints.set(b, { action: r.action, t: realNow });
      if (r.emote) b.show(String(r.emote).slice(0, 2), 2);
    }
  };
})();
