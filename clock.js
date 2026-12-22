{
  const zone = 'America/Toronto', el = id => document.getElementById(id);
  const time = new Intl.DateTimeFormat('en-GB', { timeZone: zone, hour: '2-digit', minute: '2-digit', second: '2-digit' });
  const date = new Intl.DateTimeFormat('en-CA', { timeZone: zone, year: 'numeric', month: 'long', day: 'numeric' });
  const tick = () => {
    const now = new Date();
    el('time').textContent = time.format(now) + ' ET';
    el('date').textContent = date.format(now);
  };
  tick();
  setInterval(tick, 1000);
}
