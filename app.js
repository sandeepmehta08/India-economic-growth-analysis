const data = RAW.map(([year, gdp, pc, growth], i) => ({
  year,
  gdp,
  pc,
  growth,
  yoy: i ? (gdp / RAW[i - 1][1] - 1) * 100 : null
}));

const $ = id => document.getElementById(id);
const css = v => getComputedStyle(document.documentElement).getPropertyValue(v).trim();
const mean = a => a.length ? a.reduce((s, x) => s + x, 0) / a.length : NaN;
const pct = x => Number.isFinite(x) ? `${x > 0 ? '+' : ''}${x.toFixed(2)}%` : 'n/a';

const METRIC_META = {
  gdp: {
    sub: 'Nominal GDP in current US dollars across the selected window.',
    fmt: v => `$${Number(v).toLocaleString()}bn`
  },
  pc: {
    sub: 'Nominal GDP per person in current US dollars across the selected window.',
    fmt: v => `$${Number(v).toLocaleString()}`
  },
  growth: {
    sub: 'Annual real GDP growth rate (%). Red points mark contraction years.',
    fmt: v => pct(v)
  },
  yoy: {
    sub: 'Year-over-year percentage change in current US dollar GDP.',
    fmt: v => pct(v)
  }
};

let trend, decades;
let activeYear = null;

for (const id of ['from', 'to']) {
  data.forEach(d => $(id).add(new Option(d.year, d.year)));
  $(id).onchange = render;
}
$('to').value = 2022;

const maxGrowth = Math.max(...data.map(d => Math.abs(d.growth || 0)));

function showPicked(d) {
  $('picked').innerHTML =
    `<strong>${d.year}</strong> · Growth <strong>${pct(d.growth)}</strong> · GDP <strong>$${d.gdp.toLocaleString()}bn</strong> · Per capita <strong>$${d.pc.toLocaleString()}</strong>`;
}

data.forEach(d => {
  const b = document.createElement('button');
  b.type = 'button';
  const g = d.growth || 0;
  const h = Math.max(Math.abs(g) / maxGrowth * 58, d.growth === null ? 0 : 2);
  b.className = 'stripe' + (g < 0 ? ' neg' : '');
  b.innerHTML = `<i style="height:${h}%;${g < 0 ? 'top:60%' : 'bottom:40%'}"></i>`;
  b.title = b.ariaLabel = `${d.year}: ${pct(d.growth)}`;
  b.onclick = () => {
    activeYear = d.year;
    document.querySelectorAll('.stripe').forEach((el, idx) =>
      el.classList.toggle('active', data[idx].year === activeYear));
    showPicked(d);
  };
  b.onmouseenter = () => showPicked(d);
  $('stripes').append(b);
});

const selected = () => {
  const [a, b] = [+$('from').value, +$('to').value].sort((x, y) => x - y);
  return data.filter(d => d.year >= a && d.year <= b);
};

const setRange = (a, b) => {
  $('from').value = a;
  $('to').value = b;
  render();
};

function correlation(rows, a, b) {
  const r = rows.filter(d => d[a] !== null && d[b] !== null);
  if (r.length < 2) return null;
  const ma = mean(r.map(d => d[a]));
  const mb = mean(r.map(d => d[b]));
  let top = 0, x = 0, y = 0;
  r.forEach(d => {
    top += (d[a] - ma) * (d[b] - mb);
    x += (d[a] - ma) ** 2;
    y += (d[b] - mb) ** 2;
  });
  return x && y ? top / Math.sqrt(x * y) : null;
}

function updatePresetPills(firstYear, lastYear) {
  document.querySelectorAll('[data-range]').forEach(btn => {
    const [a, b] = btn.dataset.range.split(',').map(Number);
    btn.classList.toggle('active', a === firstYear && b === lastYear);
  });
}

function render() {
  const rows = selected();
  const first = rows[0];
  const last = rows.at(-1);
  const up = css('--up');
  const down = css('--down');
  const soft = css('--soft');
  const line = css('--line');

  Chart.defaults.color = soft;
  Chart.defaults.borderColor = line;
  Chart.defaults.font.family = '"Inter", "Segoe UI", system-ui, sans-serif';

  updatePresetPills(first.year, last.year);

  document.querySelectorAll('.stripe').forEach((s, i) =>
    s.classList.toggle('out', data[i].year < first.year || data[i].year > last.year));

  const growth = rows.map(d => d.growth).filter(x => x !== null);
  const avgGrowth = mean(growth);
  const spanYears = last.year - first.year + 1;
  const gdpMult = last.gdp / first.gdp;
  const pcMult = last.pc / first.pc;

  const stats = [
    ['Avg. Annual Growth', pct(avgGrowth), `${growth.length} measured yrs (${first.year}–${last.year})`],
    [`GDP in ${last.year}`, `$${last.gdp.toLocaleString()}bn`, `From $${first.gdp.toLocaleString()}bn in ${first.year}`],
    [`Per Capita (${last.year})`, `$${last.pc.toLocaleString()}`, `${pcMult.toFixed(1)}× over ${spanYears} yrs`],
    ['GDP Expansion', `${gdpMult.toFixed(1)}×`, `${first.year} → ${last.year} (${spanYears} yrs)`]
  ];
  $('stats').innerHTML = stats.map(([k, v, sub]) =>
    `<div class="kpi-card"><dt>${k}</dt><dd>${v}</dd><span class="kpi-sub">${sub}</span></div>`
  ).join('');

  const key = $('metric').value;
  const canLog = key === 'gdp' || key === 'pc';
  $('log').disabled = !canLog;
  $('log-wrap').classList.toggle('disabled', !canLog);
  $('trend-sub').textContent = METRIC_META[key].sub;

  const ctx = $('trend').getContext('2d');
  const grad = ctx.createLinearGradient(0, 0, 0, 320);
  grad.addColorStop(0, css('--up-soft'));
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');

  trend?.destroy();
  trend = new Chart($('trend'), {
    type: 'line',
    data: {
      labels: rows.map(d => d.year),
      datasets: [{
        label: $('metric').selectedOptions[0].text,
        data: rows.map(d => d[key]),
        borderColor: up,
        borderWidth: 2.25,
        backgroundColor: grad,
        fill: true,
        tension: 0.22,
        pointRadius: rows.length > 35 ? 2.5 : 3.5,
        pointHoverRadius: 5.5,
        pointBorderWidth: 0,
        pointBackgroundColor: rows.map(d => d.growth < 0 ? down : up)
      }]
    },
    options: {
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: { display: false },
        tooltip: {
          padding: 10,
          cornerRadius: 8,
          callbacks: {
            label: item => `${item.dataset.label}: ${METRIC_META[key].fmt(item.parsed.y)}`
          }
        }
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: { maxTicksLimit: 10 }
        },
        y: {
          type: canLog && $('log').checked ? 'logarithmic' : 'linear',
          grid: { color: line },
          border: { display: false }
        }
      }
    }
  });

  const groups = {};
  rows.forEach(d => {
    if (d.growth !== null) (groups[Math.floor(d.year / 10) * 10] ??= []).push(d.growth);
  });
  const decadeKeys = Object.keys(groups);

  decades?.destroy();
  decades = new Chart($('decades'), {
    type: 'bar',
    data: {
      labels: decadeKeys.map(k => `${k}s`),
      datasets: [{
        label: 'Average growth (%)',
        data: Object.values(groups).map(g => +mean(g).toFixed(2)),
        backgroundColor: up,
        borderRadius: 6,
        borderSkipped: false,
        maxBarThickness: 44
      }]
    },
    options: {
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          padding: 10,
          cornerRadius: 8,
          callbacks: {
            label: item => `Avg. growth: ${pct(item.parsed.y)}`
          }
        }
      },
      scales: {
        x: { grid: { display: false } },
        y: {
          beginAtZero: true,
          grid: { color: line },
          border: { display: false }
        }
      },
      onClick: (e, hits) => {
        if (!hits.length) return;
        const start = +decadeKeys[hits[0].index];
        setRange(Math.max(start, 1960), Math.min(start + 9, 2022));
      }
    }
  });

  const bad = rows.filter(d => d.growth < 0);
  const shockCount = $('shock-count');
  shockCount.textContent = bad.length;
  shockCount.classList.toggle('zero', bad.length === 0);

  if (bad.length) {
    const worst = Math.max(...bad.map(d => Math.abs(d.growth)));
    $('shocks').innerHTML = bad.map(d => {
      const w = Math.max(12, (Math.abs(d.growth) / worst) * 100);
      return `<tr>
        <td><strong>${d.year}</strong></td>
        <td class="shock-bar-cell"><div class="shock-bar" style="width:${w}%"></div></td>
        <td class="shock-val">${pct(d.growth)}</td>
      </tr>`;
    }).join('');
  } else {
    $('shocks').innerHTML = '<tr><td class="empty-state">No contraction years in this period.</td></tr>';
  }

  const cols = [['gdp', 'GDP'], ['pc', 'Per capita'], ['growth', 'Growth']];
  $('corr').innerHTML =
    '<tr><th></th>' + cols.map(c => `<th>${c[1]}</th>`).join('') + '</tr>' +
    cols.map(([a, name]) =>
      `<tr><th>${name}</th>` +
      cols.map(([b]) => {
        const val = correlation(rows, a, b);
        if (val === null) return '<td>n/a</td>';
        const alpha = (Math.abs(val) * 0.22).toFixed(2);
        const bg = val >= 0
          ? `rgba(37, 99, 235, ${alpha})`
          : `rgba(220, 38, 38, ${alpha})`;
        return `<td style="background:${bg}">${val.toFixed(2)}</td>`;
      }).join('') +
      '</tr>'
    ).join('');
}

document.querySelectorAll('.seg-btn').forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll('.seg-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    $('metric').value = btn.dataset.metric;
    render();
  };
});

$('metric').onchange = $('log').onchange = render;

document.querySelectorAll('[data-range]').forEach(b =>
  b.onclick = () => setRange(...b.dataset.range.split(',')));

$('download').onclick = () => {
  const text = 'year,gdp_usd_bn,per_capita_usd,growth_pct\n' +
    selected().map(d => [d.year, d.gdp, d.pc, d.growth ?? ''].join(',')).join('\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type: 'text/csv' }));
  a.download = `india_macro_${$('from').value}_${$('to').value}.csv`;
  a.click();
};

$('theme-toggle').onclick = () => {
  const root = document.documentElement;
  const darkPreferred = matchMedia('(prefers-color-scheme: dark)').matches;
  const current = root.dataset.theme || (darkPreferred ? 'dark' : 'light');
  root.dataset.theme = current === 'dark' ? 'light' : 'dark';
  render();
};

matchMedia('(prefers-color-scheme: dark)').onchange = render;
render();
