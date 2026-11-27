#!/usr/bin/env python3
"""Build the timeline presentation, research register, and explanatory notes."""
from pathlib import Path
import html
import json

ROOT = Path(__file__).resolve().parents[1]
data = json.loads((ROOT / 'data/milestones.json').read_text())
assert len(data) >= 15 and len({m['id'] for m in data}) == len(data)
for m in data:
    for key in ('id', 'year', 'title', 'short', 'layer', 'subfield', 'significance', 'what', 'why', 'industry', 'daily', 'sources'):
        assert m.get(key), (m['id'], key)
    assert all(s['url'].startswith('https://') for s in m['sources'])

def event(m, context=False):
    c = 'event history-event' if context else 'event'
    return f'<button class="{c}" data-milestone="{m["id"]}" aria-pressed="false" aria-label="{html.escape(m["year"]+": "+m["title"], quote=True)}"><span class="year">{html.escape(m["year"])}</span><span class="event-name">{html.escape(m["short"])}</span>'+ ('<span class="context-label">Historical context</span>' if context else '')+'</button>'

layers = [('future', '05', 'Future questions'), ('generative', '04', 'Generative AI & LLMs'), ('learning', '03', 'Learning, search & applied AI'), ('symbolic', '02', 'Symbolic AI & early systems'), ('foundations', '01', 'Foundations of AI')]
pyramid = []
for key, n, title in layers:
    pyramid.append(f'<section class="layer {key}" aria-labelledby="layer-{key}"><div class="layer-head"><span class="layer-n">{n}</span><span id="layer-{key}">{html.escape(title)}</span></div><div class="events">'+''.join(event(m) for m in data if m['layer']==key)+'</div></section>')
    if key == 'learning':
        pyramid.extend(event(m, True) for m in data if m['layer']=='history')

notes = ['# Tier 3 — Explanatory Notes', '', 'The following notes connect each milestone with its significance, AI subfield, and influence on industry and everyday life.', '']
print_notes = []
for i,m in enumerate(data,1):
    notes.extend([f'## {i}. {m["year"]} — {m["title"]}', '', f'**What happened:** {m["what"]}', '', f'**Why it matters:** {m["why"]}', '', f'**Subfield:** {m["subfield"]}.', '', f'**Impact on industry:** {m["industry"]}', '', f'**Impact on everyday life:** {m["daily"]}', '', '**Sources:** '+ '; '.join(f'[{s["label"]}]({s["url"]})' for s in m['sources']), ''])
    print_notes.append('<article><h2>'+html.escape(m['year']+' — '+m['title'])+'</h2>'+''.join('<p><strong>'+label+':</strong> '+html.escape(m[key])+'</p>' for label,key in [('What happened','what'),('Why it matters','why'),('Subfield','subfield'),('Industry impact','industry'),('Everyday impact','daily')])+'<p>'+ '; '.join(f'<a href="{html.escape(s["url"],quote=True)}">{html.escape(s["label"])}</a>' for s in m['sources'])+'</p></article>')

table = ['# Tier 1 — AI History Research', '', '## Overview', '', 'Our timeline follows AI from its early foundations to modern generative models, with an outlook on general intelligence. It contains 20 historical entries and one future-facing entry.', '', 'The research is organised in the squad’s [shared spreadsheet](https://docs.google.com/spreadsheets/d/18OksY8sUXpk-H572MJvmYXrvMajQJvkLQFHejyZZ2Dg/edit). The register below records the year, event, subfield, significance, and supporting sources for each entry. Full explanations appear in [Tier 3](../tier-3-content/explanatory-notes.md).', '', '## Milestone register', '', '| # | Year | Milestone | AI subfield / theme | One-line significance | Source |', '| --- | --- | --- | --- | --- | --- |']
for i,m in enumerate(data,1):
    cells=[str(i),m['year'],m['title'],m['subfield'],m['significance'],'; '.join(f'[{s["label"]}]({s["url"]})' for s in m['sources'])]
    table.append('| '+' | '.join(c.replace('|',' / ').replace('\n',' ') for c in cells)+' |')
table.extend(['', '## Research notes', '', '- The Dartmouth proposal used the term artificial intelligence in 1955; the summer research project took place in 1956.', '- Neural networks and attention mechanisms have histories that predate the influential 1986 backpropagation paper and 2017 Transformer paper.', '- AI-winter dates are approximate and describe shifts in confidence and support rather than a complete halt to research.', '- Deep Blue used specialised search and chess evaluation. AlphaGo combined neural learning with search.', '- ImageNet was introduced in 2009, and its major recognition challenge began in 2010.', '- The final entry considers AGI as an open research direction rather than a dated historical achievement.', ''])

template = (ROOT/'templates/timeline.html').read_text()
options = ''.join(f'<option value="{m["id"]}">{html.escape(m["year"]+" · "+m["short"])}</option>' for m in data)
output = template.replace('__PYRAMID__','\n'.join(pyramid)).replace('__OPTIONS__', options).replace('__PRINT_NOTES__','\n'.join(print_notes)).replace('__DATA__',json.dumps(data,ensure_ascii=False).replace('</','<\\/'))
assert '__PYRAMID__' not in output and '__DATA__' not in output
for folder in ['tier-1-research','tier-3-content','tier-4-presentation']:
    (ROOT/folder).mkdir(exist_ok=True)
(ROOT/'tier-4-presentation/index.html').write_text(output)
(ROOT/'tier-3-content/explanatory-notes.md').write_text('\n'.join(notes))
(ROOT/'tier-1-research/research-document.md').write_text('\n'.join(table))
print(f'Built {len(data)} sourced entries, four-part notes, research table, and self-contained HTML.')
