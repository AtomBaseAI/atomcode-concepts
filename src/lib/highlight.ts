/* Tiny safe syntax highlighter for the code panels.
   Emits per-line HTML with token spans. All text is HTML-escaped. */

const KEYWORDS: Record<string, string[]> = {
  c: ['auto','break','case','char','const','continue','default','do','double','else','enum','extern','float','for','goto','if','int','long','register','return','short','signed','sizeof','static','struct','switch','typedef','union','unsigned','void','volatile','while','NULL','size_t','FILE','include','define'],
  cpp: ['alignas','auto','bool','break','case','catch','char','class','const','constexpr','continue','default','delete','do','double','else','enum','explicit','export','extern','false','float','for','friend','goto','if','inline','int','long','mutable','namespace','new','noexcept','nullptr','operator','override','private','protected','public','return','short','signed','sizeof','static','struct','switch','template','this','throw','true','try','typedef','typename','union','unsigned','using','virtual','void','volatile','while','include','std','cout','cin','endl','string','vector','size_t'],
  python: ['and','as','assert','async','await','break','class','continue','def','del','elif','else','except','finally','for','from','global','if','import','in','is','lambda','None','nonlocal','not','or','pass','raise','return','True','False','while','with','yield','print','len','range','str','int','float','list','dict','set','type','self'],
  java: ['abstract','assert','boolean','break','byte','case','catch','char','class','const','continue','default','do','double','else','enum','extends','final','finally','float','for','goto','if','implements','import','instanceof','int','interface','long','native','new','package','private','protected','public','return','short','static','strictfp','super','switch','synchronized','this','throw','throws','transient','try','void','volatile','while','true','false','null','String','System','out','Integer','Double','Boolean','Math','main','args'],
  ruby: ['BEGIN','END','__ENCODING__','__FILE__','__method__','alias','and','begin','break','case','class','def','defined?','do','else','elsif','end','ensure','for','if','in','module','next','nil','not','or','redo','rescue','retry','return','self','super','then','true','false','undef','unless','until','when','while','yield','puts','print','p','require','include','attr_accessor','attr_reader','attr_writer','new','lambda','proc','each','times','map','select','reject','sum'],
  sql: ['add','all','alter','and','as','asc','avg','between','by','case','count','create','cross','delete','desc','distinct','drop','else','end','exists','foreign','from','full','group','having','in','index','inner','insert','into','is','join','key','left','like','limit','max','min','not','null','on','or','order','outer','primary','references','right','select','set','sum','table','then','top','union','unique','update','values','view','when','where','with'],
};

export function highlight(code: string, lang: string): string[] {
  return code.replace(/\r/g, '').split('\n').map((line) => hlLine(line, lang));
}

function hlLine(line: string, lang: string): string {
  const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  if (!line) return '';

  const kws = new Set(KEYWORDS[lang] ?? []);
  const ci = lang === 'sql';
  let commentAlt = '(?!)';
  if (lang === 'c' || lang === 'cpp') commentAlt = '//.*';
  else if (lang === 'java') commentAlt = '//.*';
  else if (lang === 'python' || lang === 'ruby') commentAlt = '#.*';
  else if (lang === 'sql') commentAlt = '--.*';

  const kwRe = kws.size ? [...kws].map((k) => k.replace(/[?]/g, '\\?')).join('|') : '(?!)';
  const re = new RegExp(
    `(${commentAlt}|"(?:[^"\\\\]|\\\\.)*"|'(?:[^'\\\\]|\\\\.)*'|\\b\\d+(?:\\.\\d+)?\\b|\\b(?:${kwRe})\\b|\\b[A-Za-z_]\\w*(?=\\s*\\()|[{}()\\[\\].,;:+\\-*/%=<>!&|^~?])`,
    ci ? 'gi' : 'g'
  );

  let out = '';
  let last = 0;
  for (const m of line.matchAll(re)) {
    const i = m.index ?? 0;
    out += esc(line.slice(last, i));
    const t = m[0];
    let cls = 'tok-fn';
    const isPyRb = lang === 'python' || lang === 'ruby';
    if (t.startsWith('//') || (isPyRb && t.startsWith('#')) || (lang === 'sql' && t.startsWith('--'))) cls = 'tok-com';
    else if ((lang === 'c' || lang === 'cpp') && t.startsWith('#')) cls = 'tok-key';
    else if (t.startsWith('"') || t.startsWith("'") || t.startsWith('`')) cls = 'tok-str';
    else if (/^\d/.test(t)) cls = 'tok-num';
    else if (kws.has(ci ? t.toLowerCase() : t)) cls = 'tok-key';
    else if (/^[{}()[\].,;:+\-*/%=<>!&|^~?]$/.test(t)) cls = 'tok-punc';
    else cls = 'tok-fn';
    out += `<span class="${cls}">${esc(t)}</span>`;
    last = i + t.length;
  }
  out += esc(line.slice(last));
  return out;
}

export const LANG_LABEL: Record<string, string> = {
  c: 'C',
  cpp: 'C++',
  python: 'Python',
  java: 'Java',
  ruby: 'Ruby',
  sql: 'SQL',
};
