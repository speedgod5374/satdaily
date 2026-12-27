def typography(s):
    # Keep the bundled KaTeX fonts intact; only replace the UI and prose family.
    s=s.replace('Daily,system','SourceSansPro,system')
    s=s.replace('@font-face{font-family:Daily;src:url(n1.ttf)}@font-face{font-family:Daily;font-weight:700;src:url(n3.ttf)}',
        '@font-face{font-family:SourceSansPro;src:url(SourceSansPro-Regular.woff) format("woff");font-weight:400;font-display:swap}'
        '@font-face{font-family:SourceSansPro;src:url(SourceSansPro-Semibold.woff) format("woff");font-weight:500 600;font-display:swap}'
        '@font-face{font-family:SourceSansPro;src:url(SourceSansPro-Bold.woff) format("woff");font-weight:700 900;font-display:swap}'
        '@font-face{font-family:SourceSansPro;src:url(SourceSansPro-It.woff) format("woff");font-style:italic;font-weight:400;font-display:swap}')
    a=s.index('function math(t){')
    b=s.index('\n\nfunction read(',a)
    s=s[:a]+r'''// Delimiters are paired rather than toggled: escaped dollars and unmatched
// currency signs stay text. Inline formulas retain the native KaTeX baseline.
function math(t,display=false){
  const text=String(t??'');
  const tokens=/\$\$((?:\\[\s\S]|[^$\\])+?)\$\$|\\\[((?:\\(?!\])[\s\S]|[^\\])*?)\\\]|\\\(((?:\\(?!\))[\s\S]|[^\\])*?)\\\)|(?<!\\)\$((?:\\[\s\S]|[^$\\])+?)\$/g;
  const plain=v=>esc(v.replace(/\\\$/g,'$'));
  let out='',end=0;
  for(const token of text.matchAll(tokens)){
    const i=token.index, expr=token[1]??token[2]??token[3]??token[4];
    out+=plain(text.slice(end,i));
    const isBlock=token[1]!=null||token[2]!=null||display&&text.trim()===token[0];
    const rendered=katex.renderToString(expr,{displayMode:isBlock,throwOnError:false,trust:false,maxSize:10,output:'htmlAndMathml'});
    out+='<span class="'+(isBlock?'mathDisplay':'mathInline')+'">'+rendered+'</span>';
    end=i+token[0].length;
  }
  return out+plain(text.slice(end));
}
''' +s[b:]
    # Existing article notes already distinguish paragraphs containing only an equation.
    s=s.replace("'+math(s)+'</p>').join('')+'</div>'","'+math(s,/^\\s*\\$[^$]+\\$\\s*$/.test(s))+'</p>').join('')+'</div>'")
    # Avoid overriding inline-math styles from the article's embedded style block.
    s=s.replace('#view .reading .math{vertical-align:middle;padding:1px}','')
    # Render only text nodes containing potential delimiters, avoiding double-rendering.
    s=s.replace("if(n.data.includes('$')&&!n.parentElement.closest('.katex,textarea,script'))",
        "if((n.data.includes('$')||n.data.includes('\\\\(')||n.data.includes('\\\\['))&&!n.parentElement.closest('.katex,.mathInline,.mathDisplay,textarea,script,style'))")
    # Synchronous sizing for dynamic questions; the observer handles later font/viewport changes.
    s=s.replace('styleStudyView(view,head);','styleStudyView(view,head);fitFormulas(view);')
    s=s.replace("if($('check'))$('check').disabled=!a.answer","fitFormulas($('answers'));if($('check'))$('check').disabled=!a.answer")
    s=s.replace("const buttons=host.querySelectorAll('button'),note=host.lastElementChild","fitFormulas(host);const buttons=host.querySelectorAll('button'),note=host.lastElementChild")
    s=s.replace("note.lastElementChild.onclick=()=>{step(i+1);","fitFormulas(note);note.lastElementChild.onclick=()=>{step(i+1);")
    s=s.replace("feedback(ok);D.done[l.id]","fitFormulas($('result'));feedback(ok);D.done[l.id]")
    s=s.replace("el.replaceWith(span)}","el.replaceWith(span)}fitFormulas(doc.getElementById('m'))")
    return s
