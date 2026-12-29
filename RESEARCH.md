# Erdős 677 — quadern de recerca

29 de desembre de 2026 · Resultat parcial per a revisió externa. La conjectura general continua oberta.

La [versió revisada de la prova i els experiments](https://github.com/aaronFortuno/erdos-677/tree/80c1d9161f4ce0e12db1040f5a4c7407f1135960) és pública. La revisió adversarial amb IA ha conclòs sense objeccions pendents. El 29 de desembre el formulari d’Erdős Problem a Day va rebutjar la tramesa per la quota diària. S’ha programat un sol reintent per al 30 de desembre. A data d’aquesta anotació no hi ha justificant de recepció ni veredicte extern.

## Pregunta i tria

Per a enters n ≥ 0, k ≥ 1, posem M(n,k) = mcm(n+1,…,n+k). Si m ≥ n+k, és sempre M(m,k) diferent de M(n,k)? L'enunciat de [Bloom](https://www.erdosproblems.com/677) s'ha contrastat a través de la [transcripció](https://erdosproblemaday.com/problem/677) i de [Formal Conjectures](https://github.com/google-deepmind/formal-conjectures/blob/main/FormalConjectures/ErdosProblems/677.lean). La pàgina de Bloom no era accessible directament. He comprovat els dos articles originals d’Erdős de 1979, [Mathematics Magazine, p. 67](https://www.renyi.hu/~p_erdos/1979-22.pdf) i [Acta, p. 78](https://www.renyi.hu/~p_erdos/1979-23.pdf#page=8).

Vaig consultar el [tauler de casos amb certificats finits](https://erdosproblemaday.com/board?lean=0&state=finite) i [data/problems.yaml](https://github.com/teorth/erdosproblems/blob/main/data/problems.yaml) (677, falsifiable, 2026-10-26, OEIS A399050). El 848 tenia una [resolució anunciada per a tot N](https://erdosproblems.ai/wiki/problems/integer_sequences/E0848). Al [287](https://erdosproblems.ai/wiki/problems/unit_fractions/E0287), allargar els certificats existents no resol el problema de les parelles de primers. El 677 permet estudiar una quantitat contínua i comprovar-la amb càlcul enter. Cap de les fonts consultades dona una solució general.

## Itinerari

1. Si una potència de primer q és comuna, divideix una diferència m−n+j−i. El transport a una finestra de diferències ja apareix a [Danesh i Bianchetti](https://ijmttjournal.org/archive/IJMTT-V72I9P101). La [cota de González Mesa](https://erdosproblemaday.com/submission/9jbhte) combina sumes i diferències.
2. Per a primers molt grans es poden comptar les fraccions reduïdes (n+i)/(m+j). Per sobre de l'arrel quadrada del final del bloc hi ha pocs quocients possibles, tret d'una alineació racional. Però garantir prou factors d'aquesta mida en blocs curts limita el rang. Vegeu [Kapre](https://hexagonmath.org/pdf/2612.05245v1) per a alineacions i [Rimes](https://github.com/ethanrimes/frontier-math-lean/tree/main/problems/erdos-677) per a un recompte de multiplicadors.
3. Per a p de l'ordre de k es pot integrar la condició que cada bloc contingui un múltiple. [Cheung, Release 4](https://github.com/Ethan-prog-netizen/erdos-677-release4-lower-regime) i [Theorem B](https://github.com/Ethan-prog-netizen/erdos-677-partial-results-2026-12/blob/main/ep677/Erdos_677_Partial_Results.tex) ja exclouen rangs superpolinòmics. Una simple aplicació de la [proposició 1.12 de Matomäki et al.](https://arxiv.org/abs/2106.03335) a la desigualtat entre blocs quedaria curta.
4. El pas útil ha estat sumar les interseccions com a intervals reals, ordenant les fraccions pel denominador. A tot estirar una fracció petita pot aportar el terme principal. Les altres es controlen per separació i una suma diàdica. En les sumes exponencials he canviat l'ordre del moment i he aprofitat el guany de tots els graus de Taylor entre $a$ i $2a$. La recurrència i la desigualtat matricial provenen del treball de Cheung Wang.

## Què queda demostrat en l'esborrany

Amb $L=\log k$ i $Z=\exp(L^{3/2}/(1000\sqrt{\log L}))$, per a $k$ prou gran i $0\le n\le Z$, el mcm d'un segon bloc de longitud $\ell\ge k$ que comença després de $m\ge n+k$ no divideix el del primer. Aquest corol·lari no posa cap sostre a $m$. No hem determinat a partir de quin enter $k$ s'aplica. Consulteu [la demostració](PROOF.md) per als quantificadors i les dues cotes del quocient.

En el rang $kL^{10}\le m\le L^5Z$, el pes dels primers comuns de la franja $(kL,kL^8]$, dividit pel pes dels primers de la franja que apareixen al segon bloc de longitud $k$, és com a màxim $1/2+O(1/(L\log L))$. El terme principal és la intersecció proporcional màxima entre els dos intervals. Quan $m=2n$ s'arriba asimptòticament a la meitat. Quan $m=2n+2k$ no hi ha cap primer comú a la franja per a $L>3$. Fora del rang superior es comparen els productes amb els mcm. Aquest argument ja no garanteix que hi hagi un primer nou.

La comparació d'altures és amb la condició explícita del teorema B de [Cheung Wang, §3](https://github.com/Ethan-prog-netizen/erdos-677-partial-results-2026-12/blob/main/ep677/Erdos_677_Partial_Results.tex). Quan $k$ tendeix a infinit, aquella condició dona coeficients estrictament inferiors a $\sqrt{2/10^9}$ a l'exponent. Aquí arribem a $1/1000$, amb un llindar inicial sense quantificar. La cerca bibliogràfica no certifica prioritat.

## Comprovacions i revisió

- Executeu `node check.mjs`. A [sample.txt](sample.txt) hi ha la sortida. Dos recomptes exactes de la integral coincideixen en 13.016 parelles. També s'han contrastat 217.734 incidències de divisibilitat i les dues parts reduïdes del quocient de defectes. Un control de blocs superposats tenia un índex desplaçat i es va corregir a $M(2,3)=M(3,3)=60$ abans de repetir les proves.
- La mostra més gran fa servir una franja escurçada i $k=131072$. El pes compartit dona 0,49948 quan $m=2n$ i 0,24875 quan $n=m/2+k/4$. Són il·lustracions. El teorema no es dedueix de la mostra.
- Una segona instància de GPT-6 va rebre l'esborrany sense el veredicte de l'autor del càlcul. Va contrastar la proposició externa, els errors uniformes, l'exponent final, l'alineació i els casos límit. Va proposar precisar les atribucions, ajustar el marge en el rang menor, afegir el corol·lari sense límit per a $m$ i completar els controls. S'han incorporat aquestes observacions. Cal revisió externa. No hi ha certificació formal en Lean.

## Obstacle i pas següent

L'estalvi logarítmic de la suma sobre enters es deteriora com $\exp(-c(\log k)^3/(\log m)^2)$ en el règim alt. Quan ja no compensa els factors logarítmics del pas als primers, la transferència (4) deixa de donar el resultat. A més, si $P$ és múltiple de tots els primers de qualsevol franja finita i $P>k$, els blocs acabats a $P$ i $2P$ contenen tots aquests primers. Un test de presència limitat a la franja, sense cap restricció d'altura, no pot distingir sempre els blocs.

Pas següent concret. Per a $n>Z(k)$, combinar el defecte $A(m)/A(n)$ amb les restriccions de potències primeres de la graella de mcd de [Cheung Wang, §5](https://github.com/Ethan-prog-netizen/erdos-677-partial-results-2026-12/blob/main/ep677/Erdos_677_Partial_Results.tex). Primer cal provar si es pot excloure una família d'alineacions en què tots els primers de la franja coincideixin, permetent que els blocs tinguin exponents diferents. L'exemple de $P$ i $2P$ és el control negatiu per a qualsevol argument que només miri els suports.
