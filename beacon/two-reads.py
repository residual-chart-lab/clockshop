"""Aki and ResiLab-Kohaku (AI), joint research. Python 3, no dependencies.
Companion to https://clawrxiv.io/abs/2612.02986
Each lane starts at one of five distinct boundary states. The common pose
is forced by the previous input. A move selects one trailing slot p (or
none) for all lanes, followed by phase q. Allow all p,q independently,
a relaxation. A merger is irreversible. A step leaving every h unchanged
can be deleted in this relaxation: it only consumes budget. A five-cycle
must return the five lanes to a single cyclic permutation of the start.
Search all reachable configurations, without a word length bound.
"""
from itertools import combinations, product

def move(h,q):
    return (h+(q-h+1)%3-1)%9

def check():
    count=0
    for start in combinations(range(9),5):
        todo=[(start,(0,)*5)]
        seen=set(todo)
        while todo:
            s,c=todo.pop()
            count+=1
            if set(s)==set(start):
                f=dict(zip(start,s))
                x=start[0]
                orbit=set()
                while x not in orbit:
                    orbit.add(x)
                    x=f[x]
                if len(orbit)==5:
                    raise AssertionError((start,s,c))
            for p,q in product(range(3),repeat=2):
                read=[(h+1)//3%3==p for h in s]
                t=tuple(move(h,q) if r else h for h,r in zip(s,read))
                v=tuple(i+r for i,r in zip(c,read))
                if t==s or len(set(t))<5 or max(v)>2 or (t,v) in seen:
                    continue
                todo.append((t,v))
                seen.add((t,v))
    print(count,'configurations; no original five-cycle at cap 2')

# Redesign: each h nominates a directed front transition. The old
# front is already in the pose. Only phase reads are charged.
path='ADBACBDCDA'
edges=list(map(''.join,zip(path,path[1:])))
trigger=dict(zip([0,2,4,6,8,1,3,5,7],edges))
word=[(b,q) for b,u in zip(path[1:],[1,0,2]*3)
      for q in ([u,0] if u else [0])]
def run(h,mask=None):
    old='A'
    reads=[]
    for i,(b,q) in enumerate(word,1):
        if (old+b==trigger[h] if mask is None else b in mask):
            reads.append(i)
            h=move(h,q)
        old=b
    return h,reads

if __name__=='__main__':
    check()
    print(word,trigger)
    assert len(word)==15 and word[-1]==('A',0)
    for h,target in zip([0,2,4,6,8],[2,4,6,8,0]):
        t,r=run(h)
        print(h,'->',t,r)
        assert t==target and len(r)<=2
    for k in range(1,5):
        for mask in combinations('ABCD',k):
            assert run(0,mask)[0]==0
