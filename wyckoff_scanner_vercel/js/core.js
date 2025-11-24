window.Wyckoff = {
  modules: {},
  register(name, module) {
    this.modules[name] = module;
    console.log(`✅ 模块已注册: ${name}`);
  },
  getModule(name) {
    return this.modules[name];
  },
  async run(name, config = {}) {
    const mod = this.getModule(name);
    if (!mod) {
      alert(`模块未找到: ${name}`);
      return;
    }
    document.getElementById('output').innerHTML = `<p>运行中: ${name}</p>`;
    const results = await mod.run(config);
    document.getElementById('output').innerHTML = mod.render(results);
  }
};

async function fetchKlines(symbol, interval = "15m", limit = 200) {
  const url = `https://api.binance.com/api/v3/klines?symbol=${symbol}&interval=${interval}&limit=${limit}`;
  const res = await fetch(url);
  return res.json();
}
