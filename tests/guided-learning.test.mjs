import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';

const html = readFileSync('dist/index.html','utf8').replace(/<script[^>]*>.*?<\/script>/gs,'');
const dom = new JSDOM(html,{url:'https://example.test/BioLernen1bk2w2/',runScripts:'outside-only'});
const w=dom.window;
w.scrollTo=()=>{};
w.confirm=()=>true;
w.eval(readFileSync('dist/teach.js','utf8') + '\n' + readFileSync('dist/app.js','utf8') + '\nwindow.__test={U,G,open};');
const click = selector => { const el=w.document.querySelector(selector); assert.ok(el,`Missing ${selector}`); el.click(); };
const text = () => w.document.querySelector('#main').textContent;
const coverage = w.__test.U.map((u,i)=>[u.m.length,w.__test.G[i].length]);
assert.equal(coverage.length,7);
for(const [missions,guides] of coverage) assert.equal(guides,missions,'Every mission needs a lesson');
assert.equal(w.__test.U.reduce((n,u)=>n+u.m.length,0),43);
assert.ok(w.__test.G.flat().every(g=>g.length===3&&g.every(x=>x.length>15&&x.length<210)));

click('[data-open="0"]');
assert.match(text(),/Eine Sache verstehen/);
assert.doesNotMatch(text(),/Welche Zelle ist eukaryotisch/);
click('#show-example');
assert.match(text(),/So denke ich/);
assert.match(text(),/Eine Hautzelle/);
click('#now-you');
assert.match(text(),/Welche Zelle ist eukaryotisch/);
click('[data-pick="0"]');click('#check');
assert.match(text(),/Suche die Zelle/);
assert.doesNotMatch(text(),/Tierzellen haben einen Zellkern/);
click('[data-pick="1"]');click('#check');
assert.match(text(),/Genau/);
assert.equal(w.document.querySelector('#xp').textContent,'✦ 10 XP');
assert.equal(JSON.parse(w.localStorage.getItem('bioquest-progress-v1')).done['zellen-0'],true);

w.__test.open(2,3);click('#show-example');
assert.match(text(),/Probier die Teilung aus/);
click('#toy-action');click('#toy-action');
assert.match(text(),/Nach 2 Teilungen: 4 Bakterien/);
console.log('Guided-learning content and flow passed.');
