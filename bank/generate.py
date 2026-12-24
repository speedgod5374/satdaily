"""Builds math.json from templates. Variants of one template share a 'template' id."""
import json, random
from fractions import Fraction as F
from statistics import median
random.seed(1)
r=random.randint
def fmt(v):
    v=F(v); return str(v.numerator) if v.denominator==1 else f"{v.numerator}/{v.denominator}"
T=[]
def t(topic,skill,level):
    def d(f): T.append((topic,skill,level,f)); return f
    return d
# each template returns (question, answer, wrong_answers, explanation)
@t("Algebra","Linear equations","Easy")
def lin1():
    a,x,b=r(2,9),r(2,15),r(1,30); c=a*x+b
    return f"If {a}x + {b} = {c}, what is x?",x,[c-b,x+b,F(c+b,a)],f"Subtract {b}: {a}x = {c-b}. Divide by {a}: x = {x}."
@t("Algebra","Linear equations","Medium")
def lin2():
    a,c,x,b=r(5,9),r(2,4),r(2,12),r(1,20); d=(a-c)*x+b
    return f"If {a}x + {b} = {c}x + {d}, what is 2x?",2*x,[x,x+2,3*x],f"{a-c}x = {d-b}, so x = {x} and 2x = {2*x}."
@t("Algebra","Linear functions","Easy")
def fee():
    f,m,n=r(10,60),r(5,40),r(3,12)
    return f"A club charges a ${f} joining fee plus ${m} per month. What is the total cost, in dollars, for {n} months?",f+m*n,[m*n,(f+m)*n,f*n+m],f"{f} + {m}({n}) = {f+m*n}."
@t("Algebra","Linear functions","Medium")
def slope():
    x,y,m,k=r(-5,5),r(-9,9),r(2,9),r(2,6)
    return f"A line passes through ({x}, {y}) and ({x+k}, {y+m*k}). What is its slope?",m,[F(1,m),-m,m*k],f"Slope = {m*k}/{k} = {m}."
@t("Algebra","Systems","Medium")
def system():
    x,y=r(2,30),r(1,20)
    return f"If x + y = {x+y} and x - y = {x-y}, what is y?",y,[x,x+y,2*y],f"Subtract the equations: 2y = {2*y}."
@t("Algebra","Inequalities","Medium")
def ineq():
    a,b,n=r(3,9),r(1,20),r(4,15); c=a*n+b+r(1,a-1)
    return f"What is the greatest integer x for which {a}x + {b} < {c}?",n,[n+1,n-1,c-b],f"x < {fmt(F(c-b,a))}, so the greatest integer is {n}."
@t("Advanced math","Quadratics","Medium")
def roots():
    p=r(1,9); q=p+r(1,8)
    return f"What is the greater solution of x^2 - {p+q}x + {p*q} = 0?",q,[p,p+q,p*q],f"It factors as (x - {p})(x - {q}) = 0."
@t("Advanced math","Quadratics","Hard")
def one_sol():
    h=r(2,20)
    return f"For what positive value of b does x^2 + bx + {h*h} = 0 have exactly one solution?",2*h,[h,h*h,4*h],f"b^2 - 4({h*h}) = 0, so b = {2*h}."
@t("Advanced math","Functions","Easy")
def evalf():
    a,b,x=r(2,6),r(1,15),r(2,9)
    return f"If f(x) = {a}x^2 - {b}, what is f({x})?",a*x*x-b,[(a*x)**2-b,a*x*2-b,a*x*x+b],f"{a}({x*x}) - {b} = {a*x*x-b}."
@t("Advanced math","Exponentials","Medium")
def expo():
    a,b,n=r(2,9),r(2,4),r(2,4)
    return f"If f(x) = {a}({b})^x, what is f({n})?",a*b**n,[(a*b)**n,a*b*n,a+b**n],f"{b}^{n} = {b**n}, then multiply by {a}."
@t("Data","Percentages","Easy")
def pct():
    p,n=5*r(1,19),20*r(2,30)
    return f"What is {p}% of {n}?",F(p*n,100),[F(p*n,10),n-F(p*n,100),F(n,p)],f"{p/100} times {n} = {fmt(F(p*n,100))}."
@t("Data","Percentages","Medium")
def rise():
    n,p=20*r(2,30),5*r(1,12); a=F(n*(100+p),100)
    return f"A price of ${n} rises by {p}%. What is the new price, in dollars?",a,[n+p,F(n*p,100),F(n*(100-p),100)],f"{n} times {1+p/100} = {fmt(a)}."
@t("Data","Center and spread","Easy")
def med():
    s=random.sample(range(2,60),5); m=median(s)
    return f"What is the median of {', '.join(map(str,s))}?",m,[x for x in s if x!=m][:3],f"In order: {', '.join(map(str,sorted(s)))}. The middle value is {m}."
@t("Data","Center and spread","Medium")
def mean():
    s=[r(5,40) for _ in range(3)]; m=r(10,30); x=4*m-sum(s)
    while x<1: m+=1; x=4*m-sum(s)
    return f"The mean of four numbers is {m}. Three are {s[0]}, {s[1]} and {s[2]}. What is the fourth?",x,[m,3*m-sum(s),x+4],f"The total is {4*m}. Subtract {sum(s)}."
@t("Geometry & trig","Right triangles","Easy")
def pyth():
    a,b,c=random.choice([(3,4,5),(5,12,13),(8,15,17),(7,24,25),(20,21,29),(9,40,41)]); k=r(1,8)
    return f"A right triangle has legs {a*k} and {b*k}. What is the hypotenuse?",c*k,[(a+b)*k,c*k+1,b*k+1],f"The square root of {(a*k)**2} + {(b*k)**2} is {c*k}."
@t("Geometry & trig","Circles","Medium")
def circ():
    x,y,rad=r(1,12),r(1,12),r(2,15)
    return f"A circle has equation (x - {x})^2 + (y + {y})^2 = {rad*rad}. What is its radius?",rad,[rad*rad,2*rad,F(rad*rad,2)],f"The right side is r^2, so r = {rad}."
@t("Geometry & trig","Angles","Easy")
def ang():
    a,b=r(25,85),r(25,80)
    return f"Two angles of a triangle measure {a} and {b} degrees. What is the third, in degrees?",180-a-b,[a+b,360-a-b,90-min(a,b) if a+b!=90 else 45],f"180 - {a} - {b} = {180-a-b}."

bank,seen=[],set()
for n,(topic,skill,level,f) in enumerate(T):
    made=tries=0
    while made<60 and tries<3000:
        tries+=1
        q,a,wrong,why=f()
        if q in seen: continue
        ans=fmt(a); ws=[]
        for w in map(fmt,wrong):
            if w!=ans and w not in ws: ws.append(w)
        if len(ws)<3: continue
        ch=ws[:3]+[ans]; random.shuffle(ch); seen.add(q); made+=1
        bank.append(dict(id=f"{f.__name__}-{made}",template=f.__name__,topic=topic,skill=skill,difficulty=level,question=q,choices=ch,answer=ch.index(ans),explanation=why))
assert all(len(set(q['choices']))==4 for q in bank)
json.dump(bank,open('math.json','w'),indent=1)
print(len(bank),'questions from',len(T),'templates')

# Browser copy: [topic, question, choices (correct first), explanation, difficulty]
def web(s): return s.replace('$','\\$').replace('^2','²')
rows=[]
for q in bank:
    c=q['choices']; ordered=[c[q['answer']]]+[x for i,x in enumerate(c) if i!=q['answer']]
    rows.append([q['topic'],web(q['question']),[web(x) for x in ordered],web(q['explanation']),q['difficulty']])
open('../questions.js','w').write('window.BANK='+json.dumps(rows,separators=(',',':'))+';\n')
