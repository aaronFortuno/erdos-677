# Erdős 677 — quadern de recerca

29 de desembre de 2026 · Vint línies de recerca amb resultats parcials per a revisió externa. La conjectura general continua oberta.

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

## Obstacle del primer argument

L'estalvi logarítmic de la suma sobre enters es deteriora com $\exp(-c(\log k)^3/(\log m)^2)$ en el règim alt. Quan ja no compensa els factors logarítmics del pas als primers, la transferència (4) deixa de donar el resultat. A més, si $P$ és múltiple de tots els primers de qualsevol franja finita i $P>k$, els blocs acabats a $P$ i $2P$ contenen tots aquests primers. Un test de presència limitat a la franja, sense cap restricció d'altura, no pot distingir sempre els blocs.

Pla que va motivar el segon intent. Per a $n>Z(k)$, combinar el defecte $A(m)/A(n)$ amb les restriccions de potències primeres de la graella de mcd de [Cheung Wang, §5](https://github.com/Ethan-prog-netizen/erdos-677-partial-results-2026-12/blob/main/ep677/Erdos_677_Partial_Results.tex). Primer cal provar si es pot excloure una família d'alineacions en què tots els primers de la franja coincideixin, permetent que els blocs tinguin exponents diferents. L'exemple de $P$ i $2P$ és el control negatiu per a qualsevol argument que només miri els suports.

## Segona via. Totes les llargades per a gairebé tots els inicis

La [segona demostració](DENSITY.md) compta els enters $0\le n\le X$ per als quals **existeixen** $k\ge1$, $\ell\ge k$ i $m\ge n+k$ amb $M(n,k)=M(m,\ell)$. N'hi ha com a màxim

$$
O\left(\frac{X}{\log X\,\log\log X}\right).
$$

Per tant, llevat d’un únic conjunt de densitat zero, cada inici funciona per a totes les llargades simultàniament. La cota podria incloure una infinitat d'excepcions i no dona un percentatge garantit per a un $X$ concret. És una afirmació sobre la igualtat. El primer article proporciona la no-divisibilitat, més forta, dins del seu rang.

- [Cheung Wang, teorema H](https://github.com/Ethan-prog-netizen/erdos-677-partial-results-2026-12/blob/main/ep677/Erdos_677_Partial_Results.tex) ja limita el nombre de col·lisions per a cada $k$ fix i longituds iguals. Una unió numerable de conjunts finits pot cobrir tots els enters. Ha calgut una cota que controli les llargades alhora. No he trobat una estimació equivalent en la cerca feta. Això no certifica prioritat.
- Per a $k$ petit, el quocient dels productes pren pocs valors possibles. Cada valor fixa una corba estrictament còncava en el tram rellevant. La separació dels vectors enters entre punts successius limita el recompte. Per als $k$ més grans s'aplica el teorema dels nombres primers o la cota del mcm dels múltiples de cada denominador.
- Un primer esborrany intermedi feia servir el [teorema 1.1 de Matomäki](https://arxiv.org/pdf/2012.11565#page=2) per trobar dues entrades de la forma $pq$ amb $p$ gran i els dos cofactors coprimers. Això donava $O(X/\log\log X)$ i depenia del resultat anterior per a les llargades grans. En comptar quantes vegades pot repetir-se cada fracció reduïda, hem pogut prescindir de tots dos ingredients i guanyar un factor $\log X$ en aquella cota.
- En el rang intermedi, si un bloc té massa entrades amb una potència de primer gran, els quocients entre múltiples comuns s'han de concentrar en poques fraccions. La suma dels inversos dels denominadors limita les repeticions. Les fraccions amb denominador petit queden excloses gràcies a les entrades que no segueixen la proporció, una idea relacionada amb [Kapre, lema 3](https://hexagonmath.org/pdf/2612.05245v1) i Cheung Wang, §4.
- Si hi hagués una coincidència, la suma dels logaritmes de les potències petites, comptant cada $p^a$ amb pes $\log p$, seria anormalment alta. El teorema xinès del residu permet estimar la variància d'aquesta suma. Triar finestres disjuntes evita comptar moltes vegades el mateix inici excepcional.

### Comprovacions de la segona via

Executeu `node density.mjs`. S'han comprovat 8.224 blocs, 7.936 comparacions de curvatura, 14.976 parelles de blocs amb 34.502 direccions en total i 720 combinacions de potències primeres i llargades per al càlcul de la covariància. Els llindars petits de la prova de direccions permeten que es repeteixin les fraccions. La part il·lustrativa usa $X=4.000.000$, amb finestres de 8 a 512 termes. La desviació quadràtica mitjana, expressada com a arrel del quadrat mitjà respecte de $\mu$, passa d'1,21717 a 0,23449. Aquest experiment no estima el nombre d'excepcions.

Una instància de GPT-6 va revisar la primera versió de la segona via, va contrastar les referències i va comprovar l'argument reforçat. Una altra instància el va revisar de nou sense conèixer el veredicte previ. S'hi han afegit detalls sobre els marges de les desigualtats, els extrems de les corbes i l'elecció de les finestres. No queden objeccions matemàtiques obertes d'aquestes revisions amb IA. Continua pendent la revisió externa. El reintent programat del formulari correspon a la primera nota.

### Per què el recompte no tanca la conjectura

Una variància petita admet finestres excepcionals. A més, si fixem la llargada $k$, no podem exigir sempre que algun dels seus termes contingui una potència de primer més gran que $\sqrt n$. Aquí hi ha una construcció de control, relacionada amb els blocs sense factors primers grans de [Balog i Wooley, 1998](https://www.math.purdue.edu/~twooley/publ/1998%20consec.pdf). Detallem el pas a les potències, ja que controlar només els primers no és suficient.

Per a $1\le i\le k$ triem enters senars $d_i>1$ coprimers dos a dos amb $\varphi(d_i)<d_i/2$. Es poden formar amb grups disjunts de primers senars per la divergència de la suma dels seus inversos. Posem $D=\prod_i d_i$. Per a cada primer $p\le k$ triem $e_p\ge\max_{j\le k}v_p(j)$ amb $e_p\equiv v_p(i)\pmod{d_i}$ per a cada $i$, pel teorema xinès del residu. Si $A=\prod_{p\le k}p^{e_p}$ i $T$ recorre els múltiples positius de $k!D$, llavors

$$
n=A T^D,\qquad n+i=i(w_i^{d_i}+1),\qquad w_i=(A/i)^{1/d_i} T^{D/d_i}\in\mathbb Z.
$$

Tot primer de $i d_i$ divideix $w_i$ i queda exclòs de $w_i^{d_i}+1$. Els factors ciclotòmics $\Phi_{2s}(w_i)$ amb $s\mid d_i$ d'aquest darrer enter són coprimers dos a dos. Un primer comú donaria una arrel múltiple de $z^{d_i}+1$ mòdul aquell primer, que hauria de dividir $d_i$. Cada factor és $O_k(n^{\varphi(d_i)/d_i})$ perquè $\varphi(2s)=\varphi(s)\le\varphi(d_i)$. Així, per a $T$ prou gran, totes les potències de primer que divideixen alguna entrada són inferiors a $\sqrt n$. Aquesta construcció no proporciona cap parella de mcm iguals ni arriba al rang intermedi $k\ge H(X)$.

**Pla de treball per a la tercera via.** Dins dels casos excepcionals, treballar amb les condicions conjuntes sobre els dos blocs. Per a $k=7$ i cada quocient de defectes admissible, contrastar les restriccions de la corba de productes amb el repartiment de les potències de primer entre les 49 cel·les dels mcd. Caldrà una condició que no se segueixi ja de la mateixa equació de productes. La construcció anterior serveix de control per descartar vies que requereixin una potència gran en un sol bloc.

## Tercera via. Unicitat per quocient per als blocs de set

El 29 de desembre de 2026 hem obtingut una [cota del nombre de coincidències per a set termes](SEVEN.md). Si $F(X)=X(X^2-1)(X^2-4)(X^2-9)$, una coincidència amb centres $X=n+4$ i $Y=m+4$ exigeix $F(Y)=rF(X)$ amb un dels 22 quocients $r$. Per a cadascun d'aquests quocients, la prova dona com a màxim un punt enter amb $Y>X\ge2^{100\,000\,000}$. El recompte no localitza cap punt.

Per sota del llindar, [Julsgaard](https://github.com/T-Julsgaard/Erdos677) comunica una exclusió fins a $n=2^{134\,217\,728}$ i [Cheung Wang, teorema G](https://github.com/Ethan-prog-netizen/erdos-677-partial-results-2026-12/blob/main/ep677/Erdos_677_Partial_Results.tex) fins a $2^{176\,000\,000}$. Acceptant qualsevol d'aquests dos càlculs previs, sense haver-los repetit, el límit global és de **21 parelles com a màxim**. Hi ha 20 quocients amb una cota individual d’una parella i dos quocients, el 2 i el 4, amb una cota conjunta d’una parella. El teorema H de la segona referència dona, en substituir $k=7$, una cota general d'aproximadament $4,95\cdot10^{25}$. Aquesta comparació és amb un resultat concret i no certifica prioritat.

### Itinerari i obstacle

1. A la graella de 49 mcd he provat d'explotar la reciprocitat quadràtica entre les parts dels termes que només tenen primers superiors a 5. No he pogut eliminar cap quocient. En el cas $r=4$ l'aparent relació diagonal es redueix a una identitat. Per exemple, en la notació additiva dels símbols de Hilbert, $(x,-y)=(x/y,x-y)$. Prenent $x=X+i$, $y=Y+i$ i sumant, queda $(1/4,X-Y)=0$.
2. En comptes d'allargar les cerques finites, he suposat que hi havia dos punts grans amb el mateix quocient. L'aproximació simètrica de Julsgaard i el producte truncat de Cheung Wang obliguen el quocient dels logaritmes dels primers centres a ser més gran que 1,7.
3. Entre 1,7 i 16 es pot construir un polinomi enter en els dos punts, amb un únic terme dominant després de les cancel·lacions. L'avaluació seria un enter no nul de valor absolut inferior a un. Els rangs de les matrius garanteixen les cancel·lacions i el terme supervivent.
4. Per damunt de 16 no podem resoldre una llista finita de matrius d'aquesta mena. Mantenint el segon grau en 3, el principi del colomar produeix un polinomi auxiliar. El control de les derivades força una multiplicitat de zero que el wronskià de sis funcions com a màxim no pot assolir.
5. Els quocients 2 i 4 comparteixen el mateix cos de grau set. Repetir l'argument per a les dues ordenacions, ara també per a logaritmes molt propers, demostra que només hi pot haver un punt gran en el conjunt de les dues corbes. Així la cota passa de 22 a 21.
6. Les dues vies necessiten dos punts. Encara que la cota fos exacta a cada corba, queda pendent excloure un punt aïllat. La conjectura continua oberta.

### Reproducció i revisió

Executeu `node seven.mjs`. Vegeu [la sortida](seven-output.txt). Les primeres 242 matrius corresponen a 22 quocients per 11 intervals. Les 24 restants cobreixen els dos ordres de 2 i 4 per 12 intervals. El càlcul és una part finita de la prova i no mostreja possibles valors de $n$. El verificador s'ha executat amb JavaScript V8. La sessió local de Windows no ha permès iniciar processos ni escriure la còpia local. Aquesta revisió s'ha desat directament al repositori públic.

Dues revisions adversarials independents amb IA han treballat sobre les dues parts de l'argument. La primera ha reproduït els 266 rangs amb una recurrència diferent. La segona ha indicat que la cota directa del grau del wronskià és $36D+75\le41D$ per a $D\ge16$, mentre que $40D$ quedava sense justificar per a alguns $D$ petits. També ha precisat el factor d'escala a les resultants crítiques. S'han incorporat totes dues correccions. Una tercera revisió ha comprovat la redacció de la versió individual i ha reproduït els 242 primers rangs per inversió de Lagrange. També s’ha explicitat la cota dels productes durant la normalització dels pivots. Cal revisió externa. El reintent programat per al 30 de desembre correspon a la primera nota.

**Pla que origina la quarta via.** Per a un punt únic, estudiar si es pot construir un polinomi auxiliar que utilitzi una aproximació racional independent a l'arrel setena en lloc del segon punt enter. He fet el primer recompte per a una aproximació $p/q$ amb error d'ordre $q^{-2}$. Amb grau $d$ en l'aproximació i grau $e$ de paritat fixada en el punt de la corba, tenim aproximadament $7de/2$ coeficients. Si $d\log q=e\log X$, els índexs de Taylor que caldria cancel·lar ocupen el triangle $i/d+j/e\le1$, amb set condicions racionals per parella. El terme principal torna a ser $7de/2$. Així el recompte de dimensions, tot sol, no garanteix el marge que sí teníem amb dos punts enters grans. Caldrà justificar qualsevol guany quantitatiu i controlar els denominadors. L'argument de dues solucions no proporciona aquest guany per si sol.

## Quarta via. On falla la substitució i què s'estén a totes les llargades

29 de desembre de 2026. La [nota sobre aproximacions racionals](ANCHOR.md) i el [recompte uniforme per quocient](BANDS.md) són resultats diferents. Cap dels dos resol la conjectura. La cota específica de set termes es manté en 21 parelles com a màxim, amb la dependència dels càlculs externs ja indicada.

### El punt aïllat

Una coincidència de llargada set amb centre $X=n+4$ i centre posterior $Y$ ja proporciona dues fraccions, $Y/X$ i $(Y^2-4)/(X^2-4)$. Les hem de reduir abans de comparar els denominadors amb els d'altres aproximacions. Si $r$ és el quocient de productes, les dues fraccions s'aproximen respectivament a $\alpha=r^{1/7}$ i $\alpha^2$.

- **Obstrucció aritmètica.** En presència d'aquest punt, a una distància prou gran de l'origen, les fraccions reduïdes independents d'error com a màxim $C/q^2$ no poden tenir $\log q/\log X$ estrictament dins de certs intervals amb un marge fix als extrems. Els intervals són $(6/7,8/7)$ per a $\alpha$ i $(10/7,18/7)$ per a $\alpha^2$. És conseqüència de la separació entre fraccions diferents i de la mida de la fracció que subministra el punt.
- **Obstrucció algebraica.** En els mateixos intervals, incloent-hi ara els extrems, demanar totes les cancel·lacions del model equilibrat obliga el polinomi auxiliar a anul·lar-se sobre el gràfic de la funció que dona aquella fracció. Substituir-hi la fracció del punt mateix tampoc no dona l'enter no nul que necessitem. Hem demostrat la versió general per a una corba plana llisa amb els punts de l'infinit conjugats i una funció racional que compleix les hipòtesis de la nota.

Aquesta és una limitació precisa del mètode provat. No implica que tots els usos d'aproximacions racionals estiguin exclosos.

### Una cota uniforme per a $k\ge7$

Per a cada llargada i cada quocient de productes fix, si $x=2n+k+1\ge 2^{60}k^5$, la quantitat de parelles amb mcm igual està limitada per

$$
4\big(\lceil10\log_2 k\rceil+\lceil\log_2(32k)\rceil\big).
$$

Per a $k$ prou gran, la primera nota ja exclou tots els inicis per sota d'aquest llindar. El recompte total és per tant $O(A_k\log k)$, on $A_k$ és el nombre de quocients candidats segons les valoracions primeres. $A_k$ també creix amb $k$. El factor logarítmic és **per quocient**, no pas un límit logarítmic per al total de tots els casos.

1. Per a punts de mides comparables, el determinant enter de quatre files $(x^2,xy,y^2,1)$ és massa petit per ser diferent de zero. Si hi hagués cinc punts dins de $[U,U^2]$, una funció inversa coincidiria en cinc llocs amb un polinomi de grau dos. Les derivades tercera i quarta donen la contradicció.
2. Una sola derivada no bastava per al nostre test uniforme. En explorar els paràmetres reals, el numerador de la tercera derivada canviava de signe. La combinació amb la quarta separa els casos $7\le k\le15$ i $k\ge16$. El buit entre $1/16^2$ i $1/15^2$ és important per al certificat.
3. Per a $h=\log_2 x\ge k^{10}$, dues coincidències d'un mateix quocient no poden tenir un quocient dels logaritmes dels primers centres igual o superior a $32k$. El wronskià té com a màxim sis columnes independentment de $k$. Això controla la multiplicitat de l'anul·lació i permet comptar franges de logaritmes.
4. La comparació és amb el teorema H de [Cheung Wang](https://github.com/Ethan-prog-netizen/erdos-677-partial-results-2026-12/blob/main/ep677/Erdos_677_Partial_Results.tex). Per als punts grans, el seu terme $2kT_k$ per quocient té ordre $k\log k\log\log k$. Es tracta d'una comparació amb aquesta cota concreta, sense certificació de prioritat.

Si acceptem el càlcul extern del teorema G de la mateixa font fins a $x<2^{65537}$, podem concretar els primers recomptes nous.

| Llargada | Quocients candidats | Màxim per quocient | Màxim total |
|---:|---:|---:|---:|
| 8 | 13 | 88 | 1.144 |
| 9 | 31 | 100 | 3.100 |
| 10 | 37 | 108 | 3.996 |

Són cotes superiors. No s'ha trobat cap coincidència. El teorema general per sobre del llindar no fa servir aquesta cerca externa.

### Verificació

Executeu `node bands.mjs`. Les 448 desigualtats de coeficients s'han comprovat amb enters de precisió arbitrària. El codi també enumera els quocients de la taula i recompta les franges per duplicació. Una revisió adversarial amb IA ha recalculat el certificat mitjançant les sèries de les funcions hiperbòliques i coeficients de Bernstein. Una altra ha revisat l'argument per a centres molt allunyats i ha comprovat la taula. S'hi ha explicitat la integralitat dels polinomis en la cota de les resultants i el cas $n=0$ en la via alternativa que usa el teorema A. Una tercera revisió ha comprovat les dues obstruccions. Totes tres són revisions amb IA. Continua pendent la revisió externa.

La còpia local torna a estar disponible. S'hi han recuperat les notes i els càlculs de set termes que ja eren públics. El reintent programat del formulari continua vinculat a la primera nota.

### Prova conjunta de les dues fraccions i límit actual

També he provat de combinar les dues fraccions del mateix punt. Si $g_1=\gcd(X,Y)$ i $g_2=\gcd(X^2-4,Y^2-4)$, els divisors comuns de $g_1$ i $g_2$ divideixen 4. Passa el mateix amb els dos denominadors reduïts. Tot i així, hem comprovat que cancel·lar tots els termes de Taylor fins al pes indicat a la [nota de mètode](ANCHOR.md) obliga el polinomi a anul·lar-se sobre els dos gràfics alhora. La mateixa prova funciona amb qualsevol nombre finit de funcions racionals del mateix punt. Aquesta extensió també ha superat la revisió adversarial amb IA.

### El cas límit, primer per separat i després conjuntament

He estudiat què passa si permetem conservar tots els termes de Taylor que es troben exactament al llindar. El recompte elemental de zeros i pols deixa oberta la possibilitat d’una igualtat. Si el polinomi encara funcionés, dues classes de divisors de la corba quocient haurien de satisfer una relació lineal.

- Per a cadascuna de les dues fraccions per separat, la [primera prova](ANCHOR.md) usa l’absència de torsió racional demostrada segons la proposició de Julsgaard sobre les corbes de llargada set. No hem repetit els seus recomptes. Amb `node boundary.mjs` es comproven 22 matrius de còniques i 22 de quàrtiques, amb rangs 6 i 15 respectivament mòdul 10007. La revisió independent ha reproduït els mateixos rangs mòdul 1009.
- Per a les dues juntes, el [suplement](JOINT.md) prova la independència de $7O'-H'$ i $7S'-2H'$ mòdul torsió per als **22 quocients**. Així queda descartada la igualtat conjunta. Aquest certificat també cobreix les dues proves individuals, prescindint del resultat extern sobre la torsió. Es basa en el mètode de [Khuri-Makdisi](https://arxiv.org/abs/math/0409209) i en la idea del [verificador de rang de Julsgaard](https://github.com/T-Julsgaard/Erdos677/blob/master/src/verification/length_seven_curves/verify_677_length_seven_rank_six.py). La independència d’aquestes dues classes concretes no es dedueix de la cota inferior del rang global.
- Executeu `node joint.mjs --controls`. S’han usat els primers 11, 13 i 17. El programa comprova directament els multiplicadors proposats i totes les direccions possibles mòdul $p$, treballant mòdul $p^2$. No cal suposar correctes els ordres dels grups finits. Els controls comproven que detectem també la classe zero i la dependència. Per exemple, per al quocient 4, amb $p=11$ la direcció $V+9U$ s’anul·la. Canviant a $p=13$ cap direcció s’anul·la. Per als quocients 12 i $10/3$ s’ha fet servir $p=17$.

La revisió adversarial amb IA ha comprovat els graus, les multiplicitats, l’aritmètica modular i el criteri de no anul·lació. Ha fet explicitar a l’enunciat del suplement que el polinomi ha de ser racional. S’hi ha inclòs un contraexemple si es retira aquesta hipòtesi. Encara cal una revisió externa.

**Què hem après.** Amb un sol punt no ens serveix substituir el segon per aquestes dues aproximacions i cancel·lar tots els termes per sota del pes previst. L’enter que volíem fer menor que 1 en valor absolut ja és zero per construcció. La prova depèn de la racionalitat dels coeficients, necessària per transportar les cancel·lacions a les set branques conjugades. Això delimita aquest mètode. Encara cal una manera d’excloure una coincidència aïllada.

**Pla a l’inici de la cinquena via.** Tornar al recompte de set termes amb tres quocients alhora. Provar primer $3,5,15$, per als quals $\sqrt[7]{15}=\sqrt[7]{3}\sqrt[7]{5}$. Així el grup és disjunt del parell $2,4$ ja estudiat. El cos conjunt té dimensió com a màxim 49. En el model de graus iguals $d=23$ i pesos iguals de la secció 3 de [SEVEN.md](SEVEN.md), hi ha $75^3=421\,875$ monomis i com a màxim $49\binom{38}{3}=413\,364$ equacions per als índexs de suma fins a 35. Això deixa espai per anul·lar coeficients, però no justifica que puguem prescriure'n un de no nul. Primer cal estudiar el rang de la projecció al grau 35 explotant l’estructura de producte, sense construir la matriu densa. Després caldria cobrir pesos diferents i centres molt allunyats. Només si es cobrissin tots els casos es podria reduir el 21.

## Cinquena via. Els quocients 3, 5 i 15

**Resultat d’aquesta iteració.** Hem demostrat restriccions conjuntes sobre les mides de tres possibles coincidències. La cota global continua sent 21. Les demostracions de [TRIPLES.md](TRIPLES.md) i [AFFINE.md](AFFINE.md) tracten punts enters de les corbes. Els recomptes també fan servir la unicitat i l’exclusió conjunta del 2 i el 4 de [SEVEN.md](SEVEN.md).

El centre del primer bloc de set és $X=n+4$ i el del segon és $Y=m+4$. La corba associada a un quocient $r$ ve donada per $F(Y)=rF(X)$, on $F(X)$ multiplica els set enters centrats en $X$. Per passar a 20 n’hi hauria prou de descartar que hi hagués simultàniament un punt per a cadascun dels tres quocients, encara que fossin tres parelles de blocs del tot diferents.

### Dues escales diferents

- **Distància en nombres enters.** Si $T$ és el menor dels tres primers centres i $T\ge 2^{100\,000\,000}$, el més gran ha de superar $T+T^{1/40000}$. A l’extrem inferior, la separació exigida supera $2^{2500}$ unitats. Com a fracció de $T$ és minúscula. La prova més general també cobreix centres que segueixin tres expressions afins d’un mateix enter amb coeficients petits.
- **Distància en logaritmes.** Ordenem $h_i=\log_2 X_i$. Si $h_1\ge2^{40}$, no es poden donar alhora $h_2\ge65536h_1$ i $h_3\ge1024h_2$. Aquest llindar és superior al de les cerques finites reportades. Quan $h_1\ge10^8$, també hi ha d’haver una relació lineal aproximada amb coeficients enters entre els tres logaritmes. La desigualtat (1) de TRIPLES.md explicita els límits dels coeficients i de l’error. Pot ser poc restrictiva a prop del llindar.

### Per què funcionen aquestes proves

1. **El primer terme que sobreviu.** L’assaig amb grau 23 deixa 8.511 incògnites més que equacions. No sabem si podem imposar el valor d’un coeficient concret de grau total 35. Hem canviat els graus segons les mides i hem acotat on pot aparèixer el primer terme que no s’anul·la. Si no hi hagués cap altre terme de pes prou proper, el primer dominaria la suma. En deduïm la relació aproximada.
2. **Punts molt allunyats.** Un polinomi auxiliar hauria de tenir moltes derivades nul·les en les dues primeres variables. Un wronskià amb derivades mixtes elimina el tercer punt i dos wronskians d’una variable donen cotes de multiplicitat incompatibles. Fer el primer determinant sobre les constants evita introduir denominadors dependents del primer punt.
3. **Punts molt propers.** El mètode de Runge aprofita que a l’infinit només calen 49 coordenades racionals, mentre que sobre un paràmetre afí variable les arrels permeten 343 combinacions independents. Les permutacions de les arrels al voltant dels punts de ramificació justifiquen aquesta independència. Un recompte amb 3.430 monomis i 931 condicions produeix un enter de valor absolut menor que 1. La norma polinòmica impedeix que s’anul·li per a un paràmetre massa gran.

### De tres quocients a tots els candidats

Els exponents del 2, el 3 i el 5 de cada quocient permeten representar els candidats com a punts del pla projectiu sobre set elements. El 2 i el 4 hi comparteixen posició. Hi ha 152 grups de tres punts alineats i les proves s’apliquen a cadascun d’aquests grups. En qualsevol intent d’arribar a 21 calen almenys 13 vectors de coeficients independents per a les relacions aproximades. Si tots utilitzen les tres coordenades, en calen almenys 19. La independència es refereix als vectors de coeficients. Els errors de les relacions entre els logaritmes continuen sent presents.

Per a qualsevol $N\ge 2^{100\,000\,000}$, prenguem intervals $[N,N+N^{1/40000}]$ de primers centres. Cadascun pot tenir un inici diferent.

| Nombre d’intervals | Màxim de coincidències en la unió |
|---:|---:|
| 1 | 8 |
| 2 | 15 |
| 3 | 19 |

Per tant, si hi hagués 20 o 21 coincidències grans, caldrien almenys quatre intervals d’aquest tipus per cobrir-les. En canvi, en escala logarítmica n’hi ha prou amb nou intervals molt més amples $[u,65536u)$ per cobrir les 21 alçades. Són afirmacions compatibles. Les cotes locals no requereixen reproduir els càlculs externs per sota del llindar. Per al recompte global sobre tots els inicis mantenim la dependència dels treballs de Julsgaard o Cheung Wang descrita en la tercera via.

### Controls, revisió i límit de l’argument

Executeu `node triples.mjs`. El programa verifica marges amb aritmètica entera, contrasta dues enumeracions dels subconjunts sense tres punts alineats, calcula les unions i comprova les constants de la prova afí. Els recomptes en les dues opcions, conservant el 2 o el 4, coincideixen. Les quatre revisions adversarials amb IA han cobert el terme inicial, les multiplicitats, l’extensió projectiva i l’argument de Runge. S’ha corregit un factor 100 sobrer en un test de la mida del sistema triangular. La desigualtat corregida dona un quocient inferior a 0,891, per sota de 0,90. L’observació d’un revisor sobre els subconjunts de vuit elements ha motivat el recompte de les unions. Ni la revisió amb IA ni els controls substitueixen una revisió matemàtica externa.

**Bloqueig comprovat.** La família de centres enters $L^2+iL$, amb $0\le i\le20$ i $L$ prou gran, supera alhora les condicions necessàries de mida dels dos textos. Ho justifiquem al final d’AFFINE.md. No hi ha cap segon centre $Y$ construït en aquest control. Això mostra que, si ens quedem només amb aquestes desigualtats, no podem descartar el 21.

**Pla de la cinquena via.** Per als quocients 3, 5 i 15, estudiar les cancel·lacions quan diversos pesos gairebé coincideixen. Normalitzar per $X_1$ i mantenir les dues proporcions $X_1^2/X_2^2$ i $X_1^2/X_3^2$ en els coeficients principals. Primer cal determinar si els polinomis homogenis del primer grau supervivent tenen algun zero comú positiu a prop de $(1,1)$. Un certificat d’absència de zeros i una cota efectiva del mínim permetrien cobrir una zona que s’escapa de la prova afí. En preparar-lo caldrà conservar els coeficients de les branques de les corbes que s’han perdut en passar només a desigualtats de mides.

## Sisena via. Recuperar els coeficients de les equacions originals

29 de desembre de 2026 · [Demostració i certificat](DIAGONAL.md) · [Càlcul del rang](DiagonalRank.cs) · [Execució](VerifyDiagonal.ps1) · [Comprovacions aritmètiques](diagonal.mjs)

### Què ha canviat

Per a la terna de quocients 3, 5 i 15, siguin $X_i$ els primers centres i $T$ el més petit. Si $T\ge 2^{100\,000\,000}$, les tres equacions $F(Y_i)=r_iF(X_i)$ amb $Y_i>X_i$ enters impliquen

$$
\max X_i-T>2^{-600000}T^{4/7}>T^{13/23}.
$$

En particular, per a qualsevol $N$ a partir del mateix llindar, dins de $[N,N+N^{13/23}]$ hi pot haver **com a màxim 20 coincidències de mcm en total** per a blocs de set. També val per a l’interval una mica més ample que dona la primera desigualtat. Per arribar a 21 caldria esgotar els 21 llocs possibles, amb el 2 i el 4 compartint-ne un. Això obligaria a tenir alhora el 3, el 5 i el 15. Ara almenys un dels tres ha de quedar fora de l’interval. La unicitat per quocient ve de [SEVEN.md](SEVEN.md).

L’amplada anterior per a aquesta terna era $N^{1/40000}$. En aquella escala més petita es manté la cota de 8 perquè l’argument afí s’aplica a les 152 ternes. La nova demostració d’espaiament s’ha fet només per a una terna. **La cota global continua sent 21.** Per als inicis per sota del llindar mantenim la dependència dels treballs de Julsgaard o Cheung Wang esmentats més amunt. La nova cota local n’és independent.

### On es perdia la informació

Prenem $F(x)=x(x^2-1)(x^2-4)(x^2-9)$. Si $F(y)=3F(x)$ i $F(z)=5F(y)$, automàticament $F(z)=15F(x)$. També podem intercanviar els dos passos. Això dona dues famílies algebraiques sobre les quals restringir qualsevol polinomi auxiliar. En normalitzar les coordenades per $X_3$ conservem les proporcions $s=(X_3/X_1)^2$ i $t=(X_3/X_2)^2$. El subíndex segueix l’ordre dels quocients 3, 5 i 15.

La proposta inicial de graus $(23,23,23)$ pretenia deixar viu un sol monomi a la capa 35 després d’anul·lar totes les anteriors. **És impossible.** Les dues cadenes obliguen la primera capa a anul·lar-se en els dos punts positius $(1,3^{-2/7})$ i $(5^{-2/7},1)$. Un sol monomi no ho pot fer. És una obstrucció demostrada sobre els racionals, independent de la mida de l’ordinador.

Hem aprofitat aquestes restriccions per eliminar 44 condicions redundants. N’hem obtingut tres més a partir dels set zeros enters de $F$, la paritat i la derivada a l’origen. Als ordres més alts només anul·lem els primers termes del desenvolupament de Taylor al voltant de $(1,1)$. Així podem imposar que el valor final en aquest punt sigui un enter no nul. Si els tres centres fossin massa propers, el polinomi avaluat en els punts enters tindria valor absolut estrictament entre 0 i 1.

### Proves intermèdies i comprovacions reproduïbles

- Amb graus $(10,11,12)$, ordre 17 i pes 4, les 34.888 condicions inicials queden en 34.841 després de les 47 omissions. El rang complet es va verificar mòdul 43 i 101. Augmentar el pes a 4,5 mantenint els graus no va donar rang complet mòdul 43. Un fracàs modular per si sol no demostra una dependència sobre els racionals.
- Amb graus $(12,11,12)$, ordre 18 i pes 4,5, hi ha 45.177 monomis i 41.944 condicions inicials. Després de les 47 omissions, les 41.897 restants són independents tant mòdul 43 com mòdul 101. Un sol menor no nul mòdul 43 ja és suficient per a l’afirmació central. El segon primer estén la família de direccions racionals que podem excloure al §5.
- L’estimació del determinant dona 8.241.610 bits. Inicialment vam obtenir l’exponent $9/16$. Separant els quatre termes d’error, els exponents de $T$ per a l’escala final són $-3/7,-1/7,-2/7,0$. L’últim terme incorpora el factor $(2^{-600000})^{14}$, suficient per dominar el cost del determinant. Això dona l’exponent $4/7$ amb constant explícita i, per damunt del llindar, $13/23$ amb constant 1.

```sh
node diagonal.mjs
pwsh -NoProfile -File ./VerifyDiagonal.ps1
pwsh -NoProfile -File ./VerifyDiagonal.ps1 -SecondPrime
node seven.mjs
node triples.mjs
```

Les dues execucions de PowerShell 7.6 de 64 bits fan servir aproximadament 1,90 GB cadascuna per a la matriu, més memòria de treball. Convé fer-les seguides en processos separats. El primer programa de Node comprova omissions, mides i marges. Els dos últims verifiquen els resultats previs, inclosos els 266 casos de rang. Dues revisions adversarials amb IA han examinat la demostració i la implementació per separat. La revisió del codi ha contrastat 2.765.202 entrades de la matriu per a cada primer amb una altra implementació i ha comparat l’eliminació amb Gauss en casos petits. Les revisions han motivat la comparació exacta de les dues cadenes i l’ajust de l’exponent. Continua pendent la revisió matemàtica externa.

### Què impedeix encara el 20 global

Els 21 centres artificials $L^2+iL$ de la cinquena via ja queden descartats. En canvi, $L^4+iL^3$ amb $0\le i\le20$ i $L$ prou gran passen les desigualtats de mides, el test afí i els de la nova nota, fins i tot el de les altres direccions racionals. La justificació figura al final de [DIAGONAL.md](DIAGONAL.md). En cap dels dos exemples s’han construït segons centres. Són controls dels límits del mètode.

Hi ha una via per evitar haver de resoldre el cas de les cadenes en cada terna per separat. Si hi hagués 21 coincidències grans, hi serien els quatre quocients $3,5,15,5/3$. Escrivim $C_r$ per al primer centre del quocient $r$. Les dues ternes comparteixen $C_3,C_5$. El valor exacte $S=F(C_5)/F(C_3)$ hauria de pertànyer a conjunts disjunts si totes dues fossin cadenes.

| Terna | Valors de $S$ en les dues cadenes exactes |
|---|---|
| $3,5,15$ | $3,\ 1/5$ |
| $3,5/3,5$ | $1,\ 3/5$ |

La distància mínima és $2/5$. Per tant $R=(C_5/C_3)^7$ ha de quedar almenys a $1/5$ d’un dels dos conjunts. Per baixar a 20 globalment seria suficient excloure, per a cada terna, totes les solucions grans amb $R$ a distància almenys $1/5$ del seu conjunt. L’existència dels dos zeros forçats no garanteix que les solucions hi siguin a prop.

**Pla de la sisena via.** Treballar amb diverses formes inicials simultànies que s’anul·lin als dos punts forçats. Per a cada terna, calcular l’espai de formes obtingudes després d’anul·lar totes les capes anteriors i comprovar si tenen altres zeros comuns positius. Si no n’hi ha, cal una cota inferior efectiva fora de les dues zones i controlar també les proporcions molt grans o molt petites. Un test de rang en una llista finita de direccions no cobreix aquest darrer pas.

## Setena via. Tres progressions geomètriques disjuntes

29 de desembre de 2026 · [Demostració](PROGRESSIONS.md) · [Certificat](VerifyProgressions.ps1) · [Matriu](DiagonalRank.cs) · [Comprovacions petites](progressions.mjs)

### Resultat i abast

Per a $N\ge2^{100\,000\,000}$, dins de $[N,N+N^{31/40}]$ hi ha com a màxim **18** parelles de blocs disjunts de llargada set amb el mateix mcm, comptant pel primer centre $X=n+4$. El resultat precís admet una amplada de $2^{-1050000}N^{11/14}$. La cota anterior de 20 es referia a una amplada més petita. En els intervals molt curts d’amplada $N^{1/40000}$ continua sent millor la cota de 8.

La restricció a un interval és essencial. **El màxim global que sabem demostrar continua sent 21** per damunt del llindar. Per sota, l’extensió a tots els inicis fa servir els càlculs externs ja citats a [SEVEN.md](SEVEN.md). No intervenen en el nou recompte local.

### L’intent amb les cadenes

Vaig començar amb $3,5,15$ i l’objectiu d’anul·lar també la capa 15 completa per als graus $(12,11,12)$. En aplicar la regla de la part principal de [DIAGONAL.md, §2](DIAGONAL.md) queda grau $35-2\cdot15=5$ sobre cada cadena. La prova exploratòria imposa 56 restriccions pels monomis absents, dues pels eixos i quatre per les coincidències de signes a la graella d’arrels. Són 62 en total, a més de les 47 dels graus anteriors.

Vaig provar 18 restriccions addicionals. La derivació tangent $F'(y_i)\partial_{x_i}+r_i F'(x_i)\partial_{y_i}$ conserva l’equació de la parella i augmenta el grau com a màxim en cinc. En grau 10 queden tres índexs prohibits $(5,6),(6,5),(6,6)$ per derivada i cadena. Sobre la primera cadena, la part principal de cada derivació multiplica per l’exponent corresponent i per un dels factors $7y^6/x,7z^6/y,7z^6/x$. Sobre la segona s’intercanvien les dues primeres parelles. El programa calcula els pivots d’aquestes restriccions mòdul 43. Són proves de diagnòstic, independents del certificat de la nova cota.

| Prova mòdul 43 | Graus | Condicions retirades | Primer panell fallit, índex inicial | Rang dins del panell |
|---|---|---:|---:|---:|
| Gran | $(12,11,12)$ | $47+62$ | 39.552 | 326 de 384 |
| Petita | $(10,9,10)$ | $47+80$ | 21.888 | 344 de 384 |

Aquests dèficits de 58 i 40 pertanyen al primer panell que falla en cadascuna de les dues proves. No són mesures del dèficit total sobre els racionals. La segona prova també canvia els graus i les condicions finals, de manera que la diferència de 18 no es pot atribuir només a les derivades. No s’ha resolt el problema dels zeros comuns de les dues cadenes. Per reproduir aquests experiments hi ha [probe-chain.mjs](probe-chain.mjs) i [ProbeChain.ps1](ProbeChain.ps1). L’aturada en un panell amb rang insuficient és el resultat esperat.

### Canvi d’estratègia

En comptes de requerir un producte de dos quocients igual al tercer, es pot exigir que el producte dels extrems sigui el quadrat del central. Si hi hagués 21 coincidències, les nou etiquetes següents hi serien totes.

| Terna | Residus mòdul 11 |
|---|---|
| $5/4,\ 5/2,\ 5$ | $4,-3,5$ |
| $3/2,\ 3,\ 6$ | $-4,3,-5$ |
| $15,\ 30,\ 60$ | $4,-3,5$ |

Com que $F$ és senar, els canvis de signe es poden absorbir en els coeficients i en la base de les arrels setenes quan es redueix la matriu. No cal intercanviar els dos centres. Així una sola comprovació serveix per a les tres ternes. En cada terna, els tres primers centres no poden cabre dins de l’interval indicat. Com que les ternes no comparteixen cap etiqueta, dins d’aquest interval falten almenys tres de les 21 possibilitats.

El primer assaig per a $3,6,12$ va donar rang complet mòdul 43 amb graus $(10,9,10)$ i 23.226 condicions. El mateix disseny petit va funcionar mòdul 11 per al patró $4,3,5$. El certificat definitiu treballa amb graus $(12,13,12)$ i conserva totes les capes fins a la 16. A les capes 17, 18 i 19 conserva els coeficients de Taylor fins als ordres totals 14, 5 i 0. No s’elimina cap coordenada.

L’altra millora consisteix a tenir cinc polinomis enters disponibles. Segons la desviació més gran $\epsilon$ de les dues proporcions quadràtiques respecte d’1, es tria un terme de mida màxima entre $X_3^4\epsilon^{14},X_3^2\epsilon^5,1$. Així podem demostrar que el valor enter és diferent de zero fins i tot quan la constant deixa de dominar. L’acotació superior continua sent inferior a 1. El §5 de la nota també exclou entorns d’altres direccions racionals amb les dues coordenades congruents a 1 mòdul 11, amb les condicions d’alçada que s’hi especifiquen.

### Comprovacions reproduïbles

```sh
node progressions.mjs
pwsh -NoProfile -File ./VerifyProgressions.ps1
node seven.mjs
```

La matriu transposada té 54.760 files i 54.439 columnes. L’execució completa ha retornat rang 54.439 mòdul 11. Calen aproximadament 2,98 GB per a la matriu, més memòria de treball, amb PowerShell 7.6 de 64 bits. El límit de Hadamard és de 12.006.339 bits. També s’han tornat a comprovar els 266 casos de [SEVEN.md](SEVEN.md). L’altra branca de compilació del codi compartit conserva el càlcul anterior.

Dues revisions adversarials amb IA han comprovat per separat la demostració i el certificat. La segona ha contrastat 381.073 entrades de set files completes amb una expansió diferent i vuit proves petites d’eliminació amb rang conegut, tant per la via vectorial com per l’escalar. Els revisors no han repetit el càlcul gran. No hi ha objeccions obertes de les dues revisions. Continua pendent la revisió externa.

Experiments opcionals de les cadenes, cadascun en un procés separat.

```sh
node probe-chain.mjs
pwsh -NoProfile -File ./ProbeChain.ps1
pwsh -NoProfile -File ./ProbeChain.ps1 -Large
```

### Límit i pas següent

L’exemple anterior $L^4+iL^3$ per a $0\le i\le20$ queda descartat perquè l’amplada $20L^3$ és inferior a $L^{31/10}$. Amb $L^5+iL^4$ les distàncies ja superen la nova cota i l’exemple passa també els altres tests de mides, tal com es comprova al §7. Aquests centres artificials no satisfan necessàriament les congruències dels defectes i no hem construït cap segon centre $Y$.

**Bloqueig.** Amb els graus actuals, demanar totes les coordenades fins a la capa 19 requeriria 75.460 sortides per a 54.760 incògnites. Això impossibilita la sobrejectivitat de l’aplicació completa però deixa oberta la possibilitat d’obtenir alguna forma concreta. La prova local no exclou que les 21 coincidències es reparteixin entre intervals diferents.

**Pla de la setena via.** Aprofitar els 321 graus de llibertat de la matriu actual. Després d’imposar que les 54.439 sortides siguin nul·les, calcular sobre el nucli les formes de grau 15 de la capa 17 en les desviacions $s-1,t-1$. Comprovar si tenen un zero projectiu comú. Si no en tenen, caldrà convertir el resultat modular en una cota real efectiva per a les formes i controlar els denominadors. L’objectiu de fons és poder tractar una regió sencera de proporcions, incloses les que no s’acosten a 1. Fer créixer només l’exponent local no bastarà per resoldre el problema global.

## Vuitena via. Què podem imposar amb els 321 graus de llibertat

**Resultat.** Per als blocs de set, baixem de 18 a **17** en intervals més amples. Les dues estimacions exactes són a [KERNEL.md](KERNEL.md). N'hi ha prou de recordar aquestes versions simplificades, sempre amb $X=n+4$ i sense restringir el segon centre.

| Llindar de $N$ | Amplada a partir de $N$ | Màxim |
|---|---:|---:|
| $2^{100\,000\,000}$ | $N^{409/500}$ | 17 |
| $2^{650\,000\,000}$ | $N^{5/6}$ | 17 |

La resposta a la pregunta pendent és que les formes de grau 15 de la capa 17 **no tenen cap zero projectiu comú**. Hem mantingut les 54.439 condicions racionals i hem afegit només set coordenades per cada coeficient nou sobre el cos $E=\mathbb Q(c^{1/7})$. El rang de la matriu ampliada és 54.719. Per tant, dels 321 graus de llibertat en podem emprar 280 simultàniament després d'estendre els escalars. En queden 41. No es pot inferir d'això que totes les prescripcions es puguin fer amb coeficients racionals.

El segon canvi és posar grau 13 als tres parells. Cada monomi conté ara un factor de cadascun dels tres mcd. L'argument del producte truncat de Cheung Wang dona $\gcd(X,Y)>X^{7/50}$ amb constants explícites. Així, qualsevol valor enter no nul de l'auxiliar és almenys el producte dels tres mcd, fins i tot si comparteixen primers. Això permet guanyar amplada ja amb la matriu racional. Per obtenir la segona cota prenem la norma a través de les set immersions d'$E$. A les altres sis només tenim les anul·lacions de la matriu inicial. Aplicar a totes set les cancel·lacions addicionals seria incorrecte.

La quarta terna disjunta és $(5/3,10/3,20/3)$. Amb les tres de la via anterior cal ometre com a mínim quatre de les 21 etiquetes. La cinquena terna $(15/2,15,30)$ se solapa amb $(15,30,60)$ i no podem descomptar una cinquena etiqueta. Si n'hi hagués exactament 17 haurien de faltar 15 o 30. El verificador troba 54 patrons mínims d'omissió entre les etiquetes de les cinc ternes.

També obtenim la cota de 17 **en total** per a algunes unions d'intervals separats. Per exemple, per al primer llindar, els intervals d'amplada $N^{81/100}/4$ que comencen a $N$, $7N/4$ i $23N/12$. La progressió d'índexs del §6 permet augmentar el nombre d'intervals amb $N$.

### Càlculs i revisió

Els [tres càlculs de rang](https://github.com/aaronFortuno/erdos-677/actions/runs/52527126862) han donat rang complet mòdul 11 a la [versió del verificador](https://github.com/aaronFortuno/erdos-677/tree/de42deae3a3b491ca53072f2ba32e186d7b3a032). La primera execució local dels graus 13 es va interrompre i no l'hem comptada. El cas original sí que s'havia completat localment. La reproducció pública va emprar AVX-VNNI al cas original i AVX2 als altres dos.

| Cas | Monomis | Files racionals | Files afegides | Rang comprovat |
|---|---:|---:|---:|---:|
| Original | 54.760 | 54.439 | 280 | 54.719 |
| Odd | 64.000 | 63.602 | 350 | 63.952 |
| Fourth | 64.000 | 63.602 | 350 | 63.952 |

Dues revisions adversarials amb IA han separat la demostració matemàtica i el codi. La segona ha contrastat dotze files de mostra amb un càlcul diferent, ha provat quatre matrius petites i ha revisat l'alternativa AVX2. Els revisors no han tornat a executar les tres grans eliminacions per si mateixos. Les comprovacions aritmètiques s'han ampliat després del càlcul dels rangs.

Per reproduir les comprovacions, cal executar cada eliminació en un procés independent de PowerShell 7.6 de 64 bits. La matriu més gran ocupa uns 4,1 GB més la memòria de treball.

```sh
node kernel.mjs
pwsh -NoProfile -File ./VerifyKernel.ps1 -Case Original
pwsh -NoProfile -File ./VerifyKernel.ps1 -Case Odd
pwsh -NoProfile -File ./VerifyKernel.ps1 -Case Fourth
```

## Novena via. Quatre coincidències amb un paràmetre comú

**Resultat.** La [prova polinòmica](POLYNOMIAL.md) redueix de 8 a **3** el màxim en intervals curts i amplia l'exponent d'$1/40000$ a $1/38000$. Per a $N\ge2^{10^8}$ la mateixa cota de tres s'aplica al conjunt sencer

$$
\bigcup_{\substack{1\le a\le N^{1/10000000}\\ a\in\mathbb Z}}
[aN,aN+N^{1/38000}].
$$

Al llindar ja són 1.024 intervals. Amb sis unions com aquesta, encara que tinguin bases diferents, cobrim com a màxim 18 coincidències grans.

Per què quatre punts ajuden? Amb tres etiquetes no alineades, el nombre de coordenades dels radicals podia ser tan gran com el de combinacions de les arrels. Amb quatre etiquetes hi ha 2.401 combinacions i com a màxim 343 coordenades. El problema és demostrar que el polinomi que construïm no s'anul·la idènticament. Un primer argument de continuació exigia controlar els valors crítics dels polinomis. En la revisió ha sorgit una manera de prescindir d'aquesta hipòtesi. Les rotacions de les arrels setenes a l'infinit permeten moure les arrels d'una equació i deixar quietes les d'una altra. Amb una transposició local i commutadors successius podem actuar sobre un sol factor. Això prova la independència necessària sobre $\mathbb Q(Z)$.

El recompte uniforme dels coeficients era massa car per recuperar l'amplada de la sisena via. Hem escollit com a paràmetre la part entera del menor quocient $X_i/a_i$. Per a aquest índex el residu és menor que $a_i$. A la resta els assignem límits diferents segons el grau de cada monomi. Amb 43.218 monomis i 10.290 condicions la desigualtat final encara té més de 178.000 bits de marge al llindar. El §3 detalla el càlcul.

**Famílies a escales molt diferents.** Per a un mateix enter $L\ge2^{10^8}$, tots els centres $h(L)$ de polinomis enters de grau entre 1 i 400, coeficient principal positiu i suma dels valors absoluts dels coeficients com a màxim 21 permeten en conjunt tres coincidències com a màxim. Això inclou els 8.400 centres $L^j+iL^{j-1}$, $1\le j\le400$, $0\le i\le20$. L'exemple de grau 5 cau amb la cota de 17. El de grau 7 sobreviu als tests de distància però queda exclòs per aquest argument si hi volem posar quatre coincidències. No s'ha trobat cap coincidència real.

La primera revisió adversarial amb IA ha proposat el pas a quatre punts i l'argument de les rotacions. Una altra ha examinat de manera independent la prova completa i les constants dels graus fins a 400. La tercera ha revisat l'elecció de coeficients de mides diferents, la unió d'intervals i el control probabilístic. El fitxer de comprovacions aritmètiques de la vuitena via inclou també els recomptes d'aquesta. La revisió humana externa continua pendent.

### Per què encara hi caben 21 etiquetes

El §5 de la nota polinòmica dona un control que no depèn d'un patró triat a mà. Si per a cada etiqueta triem un primer centre a l'atzar entre $N$ i $2N$ en una classe admissible mòdul 60, la probabilitat que els 21 passin alhora tots els tests de mides, distàncies, direccions racionals i paràmetres comuns de les notes tendeix a 1. La prova és un recompte asimptòtic. Només se satisfan les restriccions examinades. No es construeixen els segons centres que exigeix l'equació de productes. No és una estimació de la probabilitat d'una coincidència.

**Bloqueig global.** La cota per a tots els inicis continua sent 21, condicionada a les exclusions finites externes de [SEVEN.md](SEVEN.md). No hem demostrat que la conjectura sigui certa per a longitud set ni per a totes les longituds.

### Pla de la novena via

El [§8 de la vuitena nota](KERNEL.md) trasllada el producte truncat a les 49 cel·les de la graella de mcd. Totes satisfan $X^{7/50}<\gcd(X-i,Y-j)<1440X^{4/25}$ per a $-3\le i,j\le3$. En el primer dels tres parells, imposar que el factor polinòmic s'anul·li a $(1,\eta)$, $\eta=\pm1$, força també el zero a $(-1,-\eta)$. Amb el zero de l'origen obtenim dos divisors més i el divisor de l'avaluació passa de $T^{21/50}$ a més de $T^{7/10}/2$.

Cal provar el rang amb una base de 39 binomis en aquest parell i 40 en cadascun dels altres dos. Per als ordres $14,3,0$ hi ha 62.400 columnes i 62.279 files. El canvi de signe $\sigma$ de la primera arrel transforma $\eta$ en $\sigma\eta$. Per això es pot triar $\eta=\sigma$ a cada terna. Primer cal contrastar les files generades per diferències. Després cal verificar el rang i recalcular el cost dels determinants. Les 121 columnes de marge no garanteixen el rang. L'objectiu de fons és aprofitar aquesta informació aritmètica també quan els primers centres no són propers.

## Desena via. Els mcd desplaçats i les 121 columnes de marge

Hem recuperat la còpia local conservant els esborranys previs. Abans dels canvis d'aquesta iteració hem comprovat que l'arbre Git local coincideix amb el de la [versió publicada anterior](https://github.com/aaronFortuno/erdos-677/tree/c36bb7008046147b4ca621a1752f071635529317).

**Resultat.** Per als blocs de set, es manté el màxim de 17 i augmenta l'amplada dels intervals on el podem garantir. La [prova amb els mcd desplaçats](SHIFT.md) dona els canvis següents.

| Llindar de $N$ | Exponent anterior | Nou exponent simplificat |
|---|---:|---:|
| $2^{100\,000\,000}$ | $409/500$ | $33/40$ |
| $2^{650\,000\,000}$ | $5/6$ | $169/200$ |

Cada factor de la nova base del primer parell s'anul·la en tres punts. Per exemple, si el signe és positiu, el valor de cada binomi és divisible pels mcd de $(X,Y)$, $(X-1,Y-1)$ i $(X+1,Y+1)$. Fins i tot després de descomptar tots els factors repetits, el divisor garantit en els tres parells junts passa de $T^{21/50}$ a més de $T^{7/10}/2$.

Hem calculat directament una ampliació de la matriu prevista. Hem conservat les 62.279 files racionals i hi hem afegit set coordenades per als 16 coeficients de grau 15 de la capa 18. Els dos grups han donat **rang 62.391 sobre 62.400 elements de base** mòdul 11. Això certifica alhora el rang original de 62.279 i la sobrejectivitat de les 112 condicions noves després d'estendre els escalars. Queden nou graus de llibertat. Aquí les sis immersions no principals també tenen zeros fins al grau 14 a la capa 18. Per això es pot emprar la mateixa majoració en totes set.

Les dues execucions de PowerShell 7.6.9 a Windows amb AVX-VNNI han durat 294,2 i 460,7 segons. El programa ha comparat 20 sumes de comprovació per grup abans de l'eliminació. La revisió independent ha comparat 4.991.280 entrades amb signes i ha provat l'eliminació sobre dotze exemples petits amb rang conegut. Una altra revisió ha comprovat els determinants, l'argument de divisibilitat i els errors analítics.

## Onzena via. Com repartir les 21 etiquetes

La [nota sobre les set ternes](COVER.md) dona dues millores per a amplades intermèdies. Totes dues parteixen de $N\ge2^{10^8}$. Restringim només el centre del primer bloc. En cada fila el màxim és per a la unió sencera.

| Amplada de cada interval | Exemple d'inicis | Màxim anterior | Màxim nou |
|---|---|---:|---:|
| $N^{2/3}$ | $N,153N/122,188N/122,219N/122$ | 17 per a un interval | 14 en conjunt |
| $N^{3/8}$ | $N,226N/115$ | 17 per a un interval | 12 en conjunt |

**Com passem a 14.** De les cinc ternes que ja teníem en retenim tres. Recol·loquem les etiquetes dels altres grups i cobrim totes les 21 amb set ternes disjuntes. La darrera té dues variants perquè 2 i 4 comparteixen etiqueta. Si no poden aparèixer simultàniament els tres membres de cap terna, han de faltar com a mínim set etiquetes.

**Com passem a 12.** Tornem a incorporar les dues ternes antigues i n'afegim onze amb solapaments. L'enumeració dels $2^{21}$ subconjunts i un argument a mà basat en les omissions donen el mateix resultat. Un conjunt de 13 etiquetes sempre conté una terna prohibida. El recompte no construeix cap coincidència.

### Càlculs, fallada i recuperació

| Casos | Graus | Elements de base | Rang certificat | Primer |
|---|---|---:|---:|---:|
| 1–5 | 11, 11, 11 | 35.937 | 35.868 | 31 |
| 6 | 9, 9, 9 | 17.576 | 17.444 | 37 |
| 7–16 | 9, 9, 9 | 17.576 | 17.444 | 31 |

La primera execució del cas 6 mòdul 31 només va trobar 382 pivots dels 384 del panell que comença a la posició 5.760. El programa no calcula la deficiència total quan falla un panell. Hem conservat la prova fallida com a control. El mateix sistema racional ha donat rang complet mòdul 37 en dues execucions, inclosa la del verificador definitiu. Això és suficient per al rang sobre els racionals. També explica la condició addicional per a les unions de la cota de 12, que requereixen la congruència dels quadrats mòdul $12617=11\cdot31\cdot37$. Per a la cota de 14 n'hi ha prou amb $341=11\cdot31$.

Les revisions adversarials amb IA han contrastat separadament el codi, les desigualtats i els dos arguments combinatoris. La revisió del codi ha comparat més de vuit milions d'entrades per a 31 i ha comprovat el canvi de primer al cas 6. Les comprovacions parcials no substitueixen els rangs. Els revisors no han repetit les grans eliminacions. No hi ha cap veredicte humà extern sobre aquestes notes.

### Reproducció

Cal obrir un procés nou de PowerShell de 64 bits per a cada ordre de verificació. El programa de les ternes encadena els casos i allibera cada matriu abans de començar la següent.

```sh
node shift.mjs
node cover.mjs
node remaining.mjs
pwsh -NoProfile -File ./VerifyShift.ps1 -Group I
pwsh -NoProfile -File ./VerifyShift.ps1 -Group II
pwsh -NoProfile -File ./VerifyCover.ps1
```

El control negatiu `pwsh -NoProfile -File ./VerifyCover.ps1 -Case 6 -Control31` ha de fallar. No forma part de la verificació positiva.

### Límit i pas següent concret

[remaining.mjs](remaining.mjs) troba 1.868 subconjunts de 12 etiquetes compatibles amb les vint prohibicions en cadascuna de les dues variants. També verifica una selecció de 14 ternes addicionals que, **si aconseguim justificar-les**, eliminarien aquests 1.868 subconjunts. Les tres primeres són $(15/4,5,20/3)$, $(5/4,5/2,10)$ i $(5,12/5,60)$. El pas següent és provar llurs matrius amb graus 9 i talls $8,5,1,0$. Encara no tenim la cota d'11.

Hi ha també un límit combinatori a aquesta estratègia. Fins i tot prohibint hipotèticament totes les ternes alineades en què cap dels tres quocients és el producte dels altres dos, encara quedarien conjunts de nou etiquetes. Per arribar a vuit amb aquest mètode caldria afrontar les relacions de producte que generen les cadenes de [DIAGONAL.md](DIAGONAL.md), o bé introduir altres restriccions.

**El màxim global continua sent 21** amb les exclusions finites externes de [SEVEN.md](SEVEN.md). No hem demostrat que existeixi cap coincidència. El [control de centres artificials](POLYNOMIAL.md) segueix vigent amb les noves amplades. Per avançar globalment cal controlar també punts que no s'acostin a les proporcions tractades.

## Dotzena via. De dotze a nou en intervals més amples

**29 de desembre de 2026.** La [nota amb la demostració](ELEVEN.md) estudia les coincidències de mínim comú múltiple entre blocs disjunts de set enters, comptant cada parell de blocs una sola vegada. En concret, per a $N\ge2^{10^8}$ hi ha **com a màxim nou parells** amb primer centre $X=n+4$ dins $[N,N+N^{2/5}]$. El segon centre $Y=m+4$ pot ser fora de l'interval. La cota anterior era dotze a l'amplada $N^{3/8}$.

### Les catorze ternes i els dos passos addicionals

El pla anterior s'ha provat amb graus $(9,9,9)$ i ordres $8,5,1,0$ a les capes 11–14. Cada matriu té 17.444 condicions i 17.576 monomis. Els catorze primers casos han donat rang 17.444 mòdul 31. Dels 1.868 conjunts de dotze etiquetes inicials, després de cada terna en queden

$$
1413,\ 1057,\ 729,\ 503,\ 295,\ 207,\ 152,\ 97,\ 61,\ 37,\ 20,\ 9,\ 2,\ 0.
$$

Hem passat a dues tandes de tretze matrius més. D'aquestes, vint-i-cinc han donat rang complet mòdul 37. Els índexs de la taula són els de [les dades de les ternes noves](eleven-data.mjs), començant per 1. Sempre fem servir les vint exclusions anteriors de [COVER.md](COVER.md). Els resultats són els mateixos per a cadascuna de les dues tries de 2 o 4.

| Ternes noves utilitzades | Mida màxima compatible | Conjunts d'aquesta mida |
|---|---:|---:|
| Cap | 12 | 1.868 |
| 1–14 | 11 | 731 |
| 1–25 i 27 | 11 | 2 |
| 1–25, 27 i 35 | 10 | 768 |
| 1–25 i 27–40 | 9 | 1.981 |

Els recomptes són de combinacions d'etiquetes. No són exemples de coincidències. El cas 26, $(6/5,6,30)$, ha fallat al panell de la posició 5.760 mòdul 37 amb 382 pivots de 384, i a la posició 1.536 mòdul 31 amb 377. Aquestes fallades no decideixen el rang sobre els racionals. Hem descartat la terna de tots els recomptes provats. Les dues combinacions d'onze que haurien quedat després de la segona tanda contenen $(5/3,10/3,6/5)$. És el cas 35, que hem tornat a executar per separat amb rang complet mòdul 37.

### Per què nou

La demostració final es pot seguir sense enumerar els subconjunts. Les 21 etiquetes es reparteixen en grups de 5, 5, 5 i 6. Als tres primers grups hem prohibit totes les maneres de triar-ne tres. Així en podem prendre com a màxim dues de cadascun. Al quart, $(3/2,3,6)$ i $(4/3,12,*)$ són dues ternes prohibides, on $*$ és 2 o 4. Si tenim dues etiquetes de la primera terna, tant $4/3$ com 12 queden eliminades. Si en tenim com a màxim una, la segona terna només en pot aportar dues. Són $2+2+2+3=9$. Per a cada tria de $*$ n'hi ha prou amb 14 ternes anteriors i 24 de noves. La taula del §1 de la nota les identifica una per una.

### Millores de l'amplada i de les unions

Hem refet l'argument del màxim comú divisor amb $N_0=4999$ i $s_0=710$. Això dona $\gcd(X,Y)>X^{71/500}$ per a qualsevol dels quocients admesos. Per al grau nou, fins a l'ordre 14, n'hi ha prou amb $7^{\lfloor n/3\rfloor}$ per eliminar els denominadors en 7 de la sèrie normalitzada. La norma de cada columna té en compte quantes potències ja aporta el seu monomi. Així estalviem com a mínim 726.654 bits en l'estimació dels determinants. Finalment, per traslladar un coeficient de Taylor d'ordre $j$ només queden $n-j$ potències del centre. El cost ponderat baixa de 39.200 a 23.912. El marge més ajustat a l'amplada $N^{2/5}$ és de 91.540 bits al llindar inicial.

La cota de nou s'aplica al conjunt de tots els intervals permesos en una mateixa unió. Els inicis són $dN/D$, amb $D\le d<2D$, $D$ coprimer amb 12.617 i $d^2\equiv D^2\pmod{12617}$. Per a l'amplada $N^{2/5}$ demanem $2D\le N^{1/10000000}$. El valor $D=345$ dona tres inicis ja al llindar, amb $d=345,469,678$. Per a $N^{3/8}$ n'hi ha prou amb $2D\le N^{1/3000000}$. Ara podem agafar $D=400000\cdot12617+1$ i comptar **3.200.001 intervals disjunts** de cop. Tenen grans espais entre ells.

### Comprovacions, revisió i reproducció

S'han executat les eliminacions modulars completes en tres tandes i s'han contrastat setze files de cada càlcul amb una segona construcció de les sèries. Les revisions adversarials amb IA han reproduït els recomptes per altres recorreguts, han contrastat les identitats algebraiques i han comprovat els denominadors, els marges i la prova dels quatre grups. Una revisió ha detectat que la comprovació de desbordament de la convolució encara feia servir el màxim antic de 26. L'hem canviat pel màxim real de cada primer, 30 o 32. L'estimació corregida cap en un enter de 32 bits. Els revisors no han repetit les grans eliminacions. No hi ha encara revisió humana externa.

```sh
node cover.mjs
node eleven.mjs
node remaining.mjs
pwsh -NoProfile -File ./VerifyEleven.ps1
```

La darrera ordre executa les 39 matrius noves utilitzables en un procés nou de PowerShell 7.6 de 64 bits. Per repetir el control fallit per separat cal afegir `-Case 26`. Les ordres dels rangs anteriors són a [COVER.md](COVER.md) i [KERNEL.md](KERNEL.md).

### El límit de nou i el pas següent

Fins i tot prohibint hipotèticament totes les ternes alineades sense relació de producte, encara quedarien 24 conjunts de nou en la variant del 2 i 16 en la del 4. En aquest escenari, per cobrir-los amb ternes de producte en calen almenys quatre i dues, respectivament. Són experiments combinatoris condicionals.

Partint de les prohibicions que sí que hem demostrat, una via suficient per arribar a vuit seria completar les vint ternes del quart grup. En falten dotze per variant, tres de comunes. [remaining.mjs](remaining.mjs) imprimeix la llista de 21 proves pendents. Catorze són candidates al mateix procediment. Les altres set tenen relacions de producte, com $(3/2)\cdot2=3$. Començaria per aquesta identificant les dependències de les dues cadenes i els coeficients que cal ometre, seguint [DIAGONAL.md, §2](DIAGONAL.md). No podem extrapolar el rang de la terna $(3,5,15)$ a les altres sense aquesta comprovació.

**La cota de vuit està pendent. La cota global continua sent 21** amb les exclusions finites externes detallades a [SEVEN.md](SEVEN.md). El control de centres artificials de [POLYNOMIAL.md, §5](POLYNOMIAL.md) segueix vigent per a les noves unions. L'argument local encara permet que els primers centres es trobin molt allunyats i fora de les proporcions estudiades.

## Tretzena via. Les set ternes de producte i la cota de vuit

**29 de desembre de 2026.** Hem completat les 21 ternes que faltaven a la dotzena via. La [demostració](EIGHT.md) estableix que, per a $N\ge2^{10^8}$, hi ha **com a màxim vuit** parells $0\le n$, $m\ge n+7$, $M(n,7)=M(m,7)$ amb $X=n+4$ dins $[N,N+N^{41/100}]$. La restricció només afecta el primer centre. El segon pot quedar fora de l'interval.

La cota de vuit també s'aplica al total de cadascuna de les unions de [la nota anterior](ELEVEN.md), amb les mateixes condicions aritmètiques i les mateixes amplades $N^{2/5}$ i $N^{3/8}$. Això inclou els exemples de tres i de 3.200.001 intervals disjunts. L'amplada més gran, $N^{41/100}$, correspon a un sol interval.

### Què ha canviat al quart grup

Als tres primers grups ja en podíem triar dues com a màxim. Al quart, $\{3/2,3,6,4/3,12,*\}$, amb $*=2$ o 4, en podíem triar tres. Hi ha vint maneres de triar-ne tres. Vuit ja estaven prohibides i en faltaven dotze per variant. Tres de les dotze són comunes. Per això hem necessitat $12+12-3=21$ proves noves. Un cop demostrades, cada grup admet com a màxim dues etiquetes. La suma baixa de $2+2+2+3$ a $2+2+2+2=8$.

Per a cada tria de $*$ hem revisat els 1.981 conjunts de nou etiquetes que passaven les 59 prohibicions anteriors. Cadascun conté exactament una de les dotze ternes noves aplicables.

| Tria | Descartats per les ternes sense producte | Descartats per les ternes de producte | Restants de nou |
|---|---:|---:|---:|
| 2 | 1.314 | 667 | 0 |
| 4 | 1.496 | 485 | 0 |

### Com hem resolt l'obstacle algebraic

Les catorze ternes sense producte funcionen amb el sistema de graus $(9,9,9)$. Per a les altres set hem escollit graus $(10,9,10)$ i ordres $9,5,2,0$ a les capes 12–15. El canvi de paritat fa que només puguem comptar de manera automàtica amb el màxim comú divisor de la segona parella. Les noves estimacions d'error donen marge suficient amb aquest únic divisor.

La dificultat es veu en el primer exemple, $(3/2,2,3)$. Multiplicar primer per $3/2$ i després per 2 produeix el mateix factor que multiplicar directament per 3. Si invertim els dos primers passos, també. Quan imposem les equacions originals, aquestes dues maneres d'encadenar-les creen dependències entre les files de la matriu.

Per a $(r,s,rs)$ hem adaptat les dues cadenes de [DIAGONAL.md](DIAGONAL.md). Dues equacions a la capa 9, dotze a la 10 i trenta a l'11 es recuperen perquè demanarien monomis de grau superior al disponible en les restriccions. Per a les tres últimes hem utilitzat els set zeros de $F$, quatre combinacions de signes i la derivada a l'origen al llarg de cada cadena. La tria de la tercera coordenada, $(\ell,m,k,a,b)=(6,0,5,6,1)$, fa aparèixer els factors $r^2$ i $s^{-1}$. La igualtat final és

$$
36(s^{-1}-sr^2)W=0.
$$

Com que $rs>1$, el factor de $W$ és diferent de zero. Per tant, les 47 equacions que traiem es dedueixen de les que mantenim quan imposem els zeros de les capes completes. Aquesta és la justificació algebraica que faltava. Els càlculs de rang modular només entren després.

| Casos de la nova llista | Monomis | Condicions inicials | Equacions omeses | Rang comprovat mòdul 31 |
|---|---:|---:|---:|---:|
| 1–7 | 23.400 | 21.903 | 47 | 21.856 |
| 8–21 | 17.576 | 17.444 | 0 | 17.444 |

Les 21 matrius han donat rang complet després de les omissions justificades. El llindar és el mateix que a la dotzena via. Per a un sol interval el centre de Taylor és exactament $(1,1)$, cosa que estalvia el cost del trasllat. A l'exponent $41/100$ el marge més estret és de 95.844 bits en el cas de grau nou. Per a les unions, el marge més estret és de 91.540 bits.

### Revisió, incidències i reproducció

S'han executat les set matrius de producte i les catorze ordinàries en dues tandes. Després s'han repetit totes 21 amb el verificador definitiu en una sola execució i s'han confirmat tots els rangs. També s'ha repetit el cas 35 de la dotzena via mòdul 37. Les revisions adversarials amb IA han contrastat separadament la demostració, les matrius i els recomptes. La revisió del codi ha trobat una incompatibilitat amb l'antic experiment de grau cinc. Hem limitat el bloc d'omissions nou a la compilació que li correspon i s'han comprovat les dues variants antigues. El resultat negatiu d'aquell experiment continua vigent. La prova actual manté la capa 12 parcial i no necessita recuperar totes les equacions de grau cinc.

La revisió ha comparat 672 sumes de comprovació de files per als dos primers 31 i 37 i ha confirmat que les 1.792 anteriors es mantenen. També ha provat l'eliminació sobre vuit casos de rang conegut. Els revisors no han repetit les grans eliminacions. No hi ha encara revisió humana externa.

```sh
node probe-chain.mjs
node cover.mjs
node eleven.mjs
node eight.mjs
node remaining.mjs
pwsh -NoProfile -File ./VerifyEight.ps1 -PrimeMode 31
```

Per executar només les set ternes de producte en una sessió nova de PowerShell 7.6 de 64 bits, feu servir `./VerifyEight.ps1 -Case (1..7) -PrimeMode 31`. Les dades ordenades són a [eight-data.mjs](eight-data.mjs). La matriu més gran necessita uns 512 MB més la memòria de treball. Les verificacions de les ternes anteriors es detallen a [ELEVEN.md](ELEVEN.md).

### Per què no n'hi haurà prou amb més ternes alineades

Amb les 71 exclusions emprades per al recompte de cada variant, queden 3.037 conjunts de vuit etiquetes per variant. Són combinacions abstractes. Per a un sol interval, la prohibició addicional de $(3,5,15)$ de [DIAGONAL.md](DIAGONAL.md) en deixa 2.951 per variant. Fins i tot si prohibíssim totes les 152 ternes amb determinant nul mòdul set, encara en quedarien nou. Un exemple és

$$
\{5/4,15/4,5/2,6,6/5,12,20/3,60\}.
$$

En aquest exemple cap de les 56 ternes té determinant nul mòdul set. En conseqüència, aquesta família de prohibicions per si sola no permet baixar a set.

Hem obtingut una altra condició necessària. **Si hi ha vuit coincidències**, quatre quocients diferents satisfan $r_1r_2=r_3r_4$ o $r_1r_2r_3=r_4$, amb totes les ternes d'aquests quatre independents mòdul set. El programa ho comprova sobre els dos conjunts de 3.037 possibilitats. El recompte independent ha partit de les 15.000 maneres de triar dos elements de cada grup i ha filtrat les 21 prohibicions que connecten grups diferents. Els dos procediments coincideixen. Les exclusions entre grups són importants. Si només apliquéssim les 50 ternes internes, encara quedarien 152 conjunts sense cap d'aquestes identitats per variant. Amb el filtre de 71 ternes, estudiar només els productes de dos contra dos deixaria encara 155 conjunts en una variant i 178 en l'altra.

**Següent pas concret.** Començaria per $(5/4)(5/2)(6/5)=15/4$. És l'única identitat d'aquest tipus, amb totes les ternes independents, en un dels conjunts de vuit que encara admet el filtre. Cal estudiar les sis ordenacions dels tres primers factors com a cadenes i deduir-ne les equacions dependents abans de construir la matriu. No hem demostrat que aquesta quaterna sigui impossible.

L'assaig directe de [eight.mjs](eight.mjs) amb quatre graus senars iguals i el patró de talls del §6 de la nota és massa gran. A grau 9 ja hi ha més condicions que monomis. El primer grau amb prou monomis per a aquest recompte brut és 33. Una matriu densa de 144.345.033 per 146.410.000 entrades, a un byte per entrada, ocuparia més de 21 petabytes. És un càlcul de dimensions. No hem construït aquesta matriu ni en deduïm cap resultat de rang.

La conjectura general continua oberta. **El límit global de 21** manté les condicions sobre les exclusions finites externes de [SEVEN.md](SEVEN.md). No hem demostrat l'existència de cap coincidència.

## Catorzena via. Quatre quocients simultanis

**29 de desembre de 2026.** Hem estudiat la quaterna $(5/4)(5/2)(6/5)=15/4$ i també el patró de dos productes iguals, amb $6\cdot12=(6/5)\cdot60$ com a exemple. Hem obtingut un avenç per a intervals curts i hem identificat què impedeix traslladar el mètode de les ternes a l'amplada gran.

### Resultat per a quatre punts

La [prova amb un paràmetre comú](FOUR-AFFINE.md) funciona per a qualssevol quatre etiquetes projectives diferents dels quocients admesos. Per tant, inclou les dues famílies de quaternes que ens interessaven. Es manté el llindar $N\ge2^{10^8}$. Per a cada fila de la taula comptem els parells disjunts de blocs de set enters amb el mateix mcm i amb primer centre $X=n+4$ dins de la unió de tots els intervals indicats. L'altre centre és lliure.

| Inicis dels intervals | Amplada | Intervals al llindar | Cota total |
|---|---:|---:|---:|
| $N$ | $N^{1/28200}$ | 1 | 3 |
| $aN$, enters $1\le a\le N^{1/10000000}$ | $N^{1/28500}$ | 1.024 | 3 |
| $aN$, enters $1\le a\le N^{1/5000000}$ | $N^{1/29000}$ | 1.048.576 | 3 |
| $aN$, enters $1\le a\le N^{1/2000000}$ | $N^{1/30000}$ | 1.125.899.906.842.624 | 3 |

Abans teníem amplada $N^{1/38000}$ per als mateixos inicis de la segona fila. Ara, en aquesta fila, l'exponent creix exactament un terç. Al llindar, cada interval és $2^{10^8/114000}$ vegades més ample. Els intervals múltiples tenen buits molt grans. No es pot interpretar la unió com si cobrís tot l'espai entre el primer i l'últim.

Per veure com funciona la prova, suposem que hi ha quatre primers centres. Cadascun es pot escriure com $X_i=a_iT+c_i$, amb un mateix enter $T$ molt gran i uns desplaçaments petits. Triant bé $T$ fem que un dels desplaçaments sigui particularment petit. Així podem treballar amb les quatre equacions alhora mitjançant una sola variable principal.

La construcció aprofita la independència **lineal** dels monomis amb exponents del 0 al 6 sobre el cos de funcions racionals demostrada a [POLYNOMIAL.md, §1](POLYNOMIAL.md). Tallem a grau 23. Hi ha 24.402 monomis i com a màxim 8.232 equacions racionals. La novetat és controlar separadament el pes dels tres desplaçaments més grans i les potències altes de la variable principal. També separem el terme polinòmic inicial de la correcció, que comença dos ordres més avall.

Hem comprovat què passa si ignorem aquesta separació. El coeficient de $\log_2 A$ en el marge del recompte passa a ser $-7864,5$, cosa que impedeix justificar el mètode amb aquests paràmetres per a tot $N$. Amb la separació és $+24,5$. El recompte dona un polinomi enter no nul que hauria de prendre un valor enter de mòdul inferior a un. Per evitar que el zero sigui legítim, fem servir el producte sobre les 2.401 tries de les arrels. El polinomi resultant és no nul i hauria de tenir una arrel entera més gran del que permeten els seus coeficients. La contradicció exclou els quatre punts. La matriu de 24.402 columnes no s'ha d'eliminar per demostrar-ho.

### Les sis cadenes

La [nota de les sis cadenes](FOUR-CHAINS.md) segueix el camí proposat a la tretzena via. Les sis ordenacions dels tres primers factors produeixen sis punts diferents on podem estudiar el polinomi auxiliar. Per al segon patró, $r_1r_2=r_3r_4$, n'hi ha prou amb recórrer l'aresta de l'etiqueta 3 en sentit invers. Les equacions es mantenen.

En restringir el polinomi apareixen tres radicals independents, cadascun amb exponents de 0 a 6. Si un monomi necessita més grau que el disponible, el coeficient corresponent ha de ser zero. Hem aplicat aquest principi tant al valor com a quatre derivades tangents. Una relació d'Euler evita comptar dues vegades una mateixa condició. La interpolació simultània dels valors i les primeres derivades demostra la independència dels tests sobre la capa formal.

| Capa a grau 9 | Condicions recuperables pel valor | Addicionals per derivades | Total |
|---|---:|---:|---:|
| 10 | 24 | 0 | 24 |
| 11 | 120 | 0 | 120 |
| 12 | 336 | 24 | 360 |
| 13 | 702 | 234 | 936 |
| Total | 1.182 | 258 | 1.440 |

Per a les dues quaternes de prova hem identificat també coordenades concretes per ometre, amb pivots verificats mòdul 31. Això dona una manera de reconstruir aquestes equacions quan s'anul·len les anteriors i les que conservem. Els rangs calculats són els dels tests sobre els coeficients, sense cap afirmació de rang complet de la matriu original.

### Per què l'amplada gran continua pendent

Per a l'amplada $N^{41/100}$, a grau 9 encara tenim 1.141.093 condicions per a 456.976 monomis. Amb el patró de talls assajat, a partir de grau senar comú 19 totes les capes completes tenen prou grau perquè ja no hi falti cap dels monomis que busquem. Fins i tot repeticions de les mateixes derivades deixen de donar estalvis per aquest criteri.

Hem explorat també tots els repartiments dels quatre graus, admetent paritats diferents. Per al patró del §5 i els marges estudiats, fins i tot sobreestimant l'estalvi de les derivades d'ordres superiors, el primer encaix de dimensions apareix a grau total 127. La tria $(31,32,32,32)$ dona 126.140.994 condicions i 126.179.429 monomis. Una matriu densa a un byte per entrada passaria de 21,13 a 15,92 petabytes. No s'ha construït. No és un límit de memòria per a tots els algorismes possibles.

### Què passa a la primera capa parcial

A $(31,32,32,32)$, les capes fins a la 49 s'anul·len senceres. A la 50 el grau residual és 27 i només demanem que els coeficients de Taylor fins a l'ordre 46 siguin zero al punt central $(1,1,1)$. Hem estudiat si es pot recuperar algun d'aquests coeficients a partir de les sis cadenes. La [prova per a la capa 50](FOUR-JETS.md) dona una resposta negativa si només fem servir els valors i totes les derivades fins a l'ordre vuit de la capa als sis punts de les cadenes.

La distinció important és entre dues preguntes. La primera és si les dades de les cadenes comparteixen informació amb les del punt central. Fins a ordre tres són independents per interpolació. A partir de l'ordre quatre sí que hi ha informació compartida. En una recta que surt del centre, després d'imposar els zeros centrals, el polinomi només pot contenir les potències 47 a 50. Això explica la primera relació a cada cadena. L'operador d'Euler de la nota permet comptar-les totes fins a ordre vuit.

| Ordre màxim a les sis cadenes | Condicions compartides sobre el cos dels radicals | Condicions centrals recuperables només amb aquests tests |
|---:|---:|---:|
| 3 | 0 | 0 |
| 4 | 6 | 0 |
| 5 | 24 | 0 |
| 6 | 60 | 0 |
| 7 | 120 | 0 |
| 8 | 210 | 0 |

La segona pregunta és si les equacions originals forcen alguna anul·lació en aquesta informació compartida. Hem construït polinomis admissibles que compleixen totes les condicions anteriors i poden donar qualsevol valor a les 210 coordenades compartides. La clau ha estat passar de 128 a 216 monomis de la capa amb multiplicador arbitrari al cos dels radicals. Per representar una mateixa coordenada hi ha set tries dels exponents mòdul set. Podem admetre més d'una variable amb exponents restringits si les quatre restriccions juntes descarten com a màxim sis tries.

Hem obtingut rang 210 sobre 216 columnes mòdul 10.007 en les 846 quaternes ordenades del tipus de tres factors i les 1.944 de dos contra dos. Comptem ordenacions, no conjunts diferents de quatre etiquetes. El resultat exclou aquest tipus de deducció a la capa 50. No afirma que la matriu auxiliar sencera tingui rang complet ni que siguin inútils altres relacions entre capes.

### Reproducció i revisió

```sh
node four-affine.mjs
node four-chains.mjs
node four-chains.mjs --pivots
node four-degrees.mjs
node four-jets.mjs
node four-boxes.mjs
node remaining.mjs
node seven.mjs
```

La variant `--pivots` escriu en JSON les coordenades recuperables de les dues quaternes. Les revisions adversarials amb IA han contrastat separadament la prova amb paràmetre comú i les sis cadenes. S'han verificat els marges amb aritmètica entera, les dues orientacions i les llistes de pivots mitjançant una segona reducció per valoracions primeres. També s'han repetit els 266 rangs de la reducció de [SEVEN.md](SEVEN.md). Una tercera revisió ha repetit els 2.790 rangs de la capa parcial amb extracció de coeficients sobre les rectes, independent de la recurrència que utilitza el verificador. No hi ha encara revisió humana externa.

### Pas següent concret

A l'ordre nou, la projecció de la nota té 336 coordenades sobre el cos dels radicals, és a dir, 115.248 sobre els racionals. Els 216 monomis amb multiplicador lliure ja no basten. El recompte de `four-boxes.mjs` dona 560 posicions possibles. Les altres 344 aporten 62.090 coordenades racionals amb multiplicadors restringits. En total en tenim 136.178 provinents de monomis que comencen directament a la capa 50.

Començaria per $(5/4,5/2,6/5,15/4)$. Cal calcular el rang de la projecció d'ordre nou amb els 216 multiplicadors lliures, passar al quocient per la seva imatge i afegir-hi les coordenades parcials de les altres 344 posicions. Si encara falta rang, caldrà comprovar quines combinacions de monomis que comencen abans de la capa 50 poden anul·lar les capes anteriors i aportar les direccions que falten. Un dèficit en aquesta primera prova tot sol no demostraria cap estalvi.

**La cota de vuit es manté a l'amplada gran.** No hem exclòs les quaternes en tot aquest rang. La cota global continua sent 21 sota les hipòtesis externes de [SEVEN.md](SEVEN.md). Les proves locals no les necessiten. El control de centres artificials de [POLYNOMIAL.md, §5](POLYNOMIAL.md) s'ha actualitzat per incloure les noves unions.

## Quinzena via. La cònica i les cancel·lacions entre capes

**29 de desembre de 2026.** Hem resolt la qüestió d'independència de l'ordre nou per a les dues quaternes de prova. La resposta depèn de si admetem les cancel·lacions de la capa anterior. Hem avançat també a l'ordre deu, on cal retrocedir una capa més.

### Què hem verificat a l'ordre nou

Mantenim els graus $(31,32,32,32)$ i la primera capa parcial $n=50$. Per als quatre quocients estudiem alhora les sis cadenes. A cada cadena, de les derivades fins a l'ordre nou en queden 56 combinacions que comparteixen informació amb els coeficients centrals. Això dona $6\cdot56=336$ coordenades sobre el cos $K$ dels radicals, cadascuna equivalent a 343 coordenades racionals. La [prova completa d'aquest càlcul](NINTH.md) explica també per què la interpolació de l'ordre vuit encara funciona amb l'ordre nou.

| Quaterna ordenada | Rang racional només amb la capa 50 | Incorporant la capa 49 | Objectiu |
|---|---:|---:|---:|
| $(5/4,5/2,6/5,15/4)$ | 114.905 | 115.248 | 115.248 |
| $(6,12,6/5,60)$ | 114.905 | 115.248 | 115.248 |

La pregunta era si les 136.178 dimensions disponibles cobrien les 115.248 sortides. **Per si soles, no.** La projecció perd 343 dimensions de sortida i té un nucli de dimensió 21.273 entre les entrades. Les entrades eren independents abans de projectar-les. Després de projectar-les ens importa la independència de les files, perquè volem poder prescriure totes les sortides.

### L'origen exacte del dèficit

El primer indici va ser el mateix rang 335 sobre 336 en els dos patrons, tant mòdul 101 com mòdul 10.007. Una baixada de rang modular no demostra una dependència sobre els racionals. Hem buscat la causa en les equacions.

Invertint les coordenades, els sis punts de les cadenes són en un mateix pla i en una mateixa cònica llisa. Les dues equacions apareixen sumant les diferències entre els extrems successius de cada cadena, primer amb els quadrats i després amb les quartes potències. En els monomis que comencen a 50, després de treure un factor comú, la projecció actua sobre formes de grau 17. Sobre la cònica només disposen de 35 coeficients independents. Els sis punts, en canvi, demanen sis dades cadascun al llarg de la corba. D'aquí surt la condició que faltava, perquè $6\cdot6=36$.

### Com recuperem la direcció que faltava

A la capa 49 prenem l'índex $(15,12,11,11)$. Dues combinacions de monomis poden donar-hi valors oposats. La suma s'anul·la en aquesta capa com exigeix el sistema, però a la 50 deixa un terme que els monomis directes no podien donar, amb índex $(16,12,11,11)$. Les altres tres contribucions s'eliminen amb monomis directes. Podem triar qualsevol multiplicador de $K$ per al nou terme.

Hem demostrat que aquesta nova direcció queda fora de l'espai anterior per a les **2.790 quaternes ordenades**. El rang sobre $K$ passa de 335 a 336 en totes, i la família afegida aporta exactament 343 dimensions racionals noves a cadascuna. El rang racional de partida s'ha determinat completament per a les dues quaternes de la taula. Per a la resta encara no sabem si s'arriba a 115.248.

Això resol un possible parany. Si haguéssim descomptat les 343 condicions a partir dels termes directes, hauríem ignorat polinomis que satisfan totes les anul·lacions anteriors. **En els dos exemples, aquests tests fins a l'ordre nou no permeten eliminar cap equació central per si sols.** No afirmem que totes les equacions centrals siguin independents sobre l'espai real de polinomis auxiliars.

### Com hem certificat el rang racional

Hem escollit el primer 72.661, on tenim les set arrels de cadascun dels tres radicals. Per comprovar el rang sobre $K$ ens serveix una especialització amb determinant no nul. Per certificar el rang racional hem treballat amb les 343 especialitzacions alhora. Una transformada inversa sobre els tres exponents mòdul set retorna les coordenades que havíem de mantenir separades.

En les dues quaternes, 335 monomis directes ben triats aporten 106.855 dimensions racionals. En falten 8.050 per arribar a 114.905. N'hem triat 44 més i hem projectat els seus 9.303 multiplicadors admesos sobre aquestes 8.050 coordenades pendents. La matriu resultant té rang 8.050 en tots dos casos. La versió densa que treballem ocupa uns 600 MB. No hem construït ni la matriu rectangular original d'aquest test ni la gran matriu auxiliar de quatre quocients.

### Un pas més enllà, l'ordre deu

La [nota de l'ordre deu](TENTH.md) estudia les mateixes 2.790 quaternes. Ara la projecció té 504 coordenades sobre $K$, equivalents a 172.872 sobre els racionals. La cònica ens permet comptar també què passa en les direccions transversals. Hem obtingut els rangs següents per a totes les quaternes.

| Capes d'inici admeses abans de cancel·lar | Rang de l'espai generat sobre $K$ | Dèficit sobre $K$ |
|---|---:|---:|
| 50 | 484 | 20 |
| 49 i 50 | 494 | 10 |
| 48, 49 i 50 | 504 | 0 |

A la capa 48 hem pogut combinar tres termes amb pesos $1,-2,1$ i cancel·lar la resta de la contribució a 49. Això torna a aportar direccions abans inaccessibles. Els càlculs sobre $K$ permeten multiplicadors que en l'argument racional cal justificar un a un.

Sobre els racionals, fins i tot admetent totes les cancel·lacions des de 49, hi ha **com a màxim 163.583 dimensions**. En faltarien almenys 9.289. En incorporar 48 hem construït una família de 185.801 vectors racionals independents **abans de projectar**. Són 136.178 de directes, 14.427 de primeres diferències i 11.732 de segones diferències per cadascuna de les tres parelles de grau parell. En la revisió hem pogut admetre també els empats triant sempre el primer índex admissible. Això hi afegeix 1.372 vectors i porta el total a **187.173**. El recompte supera l'objectiu, però l'experiència de l'ordre nou mostra per què cal verificar el rang de la imatge.

### Reproducció i revisió

```powershell
node four-boxes.mjs
node tenth-counts.mjs
pwsh -NoProfile -File ./VerifyNinth.ps1
```

El verificador admet les opcions `-Case Field`, `-Case Product`, `-Case Balanced` i `-Case Ten` per separar els càlculs. La versió completa comprova les dues orientacions i les dues projeccions.

Dues revisions adversarials amb IA han contrastat separadament els arguments i la implementació. S'han reproduït els 2.790 rangs de l'ordre nou i les dues eliminacions racionals amb una fórmula alternativa per a les entrades, unes altres arrels, una altra transformada inversa i una altra eliminació. A l'ordre deu s'han revisat els límits de dimensió, la construcció de les columnes i els recomptes. La comparació independent de la matriu generada ha comprovat 848.064 entrades entre els dos ordres i els dos exemples. No s'ha repetit de manera independent tota l'eliminació de les 2.790 quaternes a l'ordre deu. No hi ha encara revisió humana externa.

### Pas següent concret

Començar amb $(5/4,5/2,6/5,15/4)$ i generar la família ampliada de 187.173 vectors de [TENTH.md, §4](TENTH.md) mantenint les correccions de cada índex. Per fer reproduïble la tria, es pot escollir el primer representant admissible en ordre lexicogràfic per a cada classe de la capa 49 que cal cancel·lar. Comprovar que les capes 48 i 49 s'anul·len abans de projectar a 50. Després cal calcular el rang sobre els racionals de les 172.872 sortides de l'ordre deu, començant pels blocs que admeten tots els multiplicadors. Si el rang és insuficient, quedaran altres combinacions de la mateixa capa i les capes anteriors per estudiar.

**Abast.** El pas de 8 a 7 a l'amplada $N^{41/100}$ continua obert. Es manté la cota local de tres dels intervals curts de [FOUR-AFFINE.md](FOUR-AFFINE.md) i la cota global de 21 sota les hipòtesis externes de [SEVEN.md](SEVEN.md).

## Setzena via. Rang racional complet de l'ordre deu

**29 de desembre de 2026.** Hem resolt el test pendent de la quinzena via per a les dues quaternes de prova. La família de 187.173 vectors de la capa 50 cobreix totes les 172.872 coordenades després de projectar a l'ordre deu. La [demostració i el certificat de rang](TENTH-RANK.md) parteixen de la construcció de [TENTH.md, §4](TENTH.md) amb les correccions triades en ordre lexicogràfic.

| Quaterna ordenada | Rang racional | Dimensió del nucli en aquesta família |
|---|---:|---:|
| $(5/4,5/2,6/5,15/4)$ | 172.872 | 14.301 |
| $(6,12,6/5,60)$ | 172.872 | 14.301 |

En termes planers, podem prescriure qualsevol combinació de valors de sortida i sempre hi ha alguna combinació de les entrades que la produeix. Diverses entrades poden donar el mateix resultat. La diferència entre dues entrades que produeixen la mateixa sortida pertany a un espai de dimensió 14.301. Aquesta xifra no representa un estalvi d'equacions. Les equacions que volíem comprovar són independents.

### Què ha permès acabar el càlcul

Primer hem reconstruït els 136.178 vectors directes, les 14.427 primeres diferències i les 36.568 segones diferències. Per a cada signe hem inclòs 53.488 termes de correcció per anul·lar la capa 49. Hem comprovat també el coeficient que cada correcció deixa a la capa 50. Ometre'l hauria alterat el problema.

La simplificació consisteix a introduir una forma lineal $\Lambda(t)=\sum s_i c_i t_i$, on $c_i=2(\alpha_i^{-2}-1)$ i els signes provenen de la identitat de productes. Molts dels vectors es poden escriure com un monomi multiplicat per $\Lambda$ o $\Lambda^2$, després de restar termes que ja tenim entre els vectors directes. Hi ha una explicació algebraica. Si a cada costat de la identitat multipliquem les sortides $Y_i$ i completem amb les entrades $X_i$ de l'altre costat, la diferència dels dos productes perd el seu terme principal. En dividir pel producte de les quatre entrades, el primer terme que queda és un múltiple de $\Lambda$. El quadrat produeix la cancel·lació doble.

El primer intent de substituir directament tots els vectors per aquestes formes deixa 5.187 segones diferències amb errors que el test de suport directe no absorbeix. Les hem deixat fora del certificat reduït. Amb els 181.986 vectors restants ha estat suficient. La revisió independent ha proposat una segona manera de generar-los mitjançant intervals d'exponents. Els dos procediments coincideixen exactament en els 837 grups de cada signe. La prova explica també per què funciona la tria de representants de les correccions.

### De 172.872 a 24.094 coordenades pendents

L'operador projectat és $J_{10}=B_6 D^4$. Hi ha 84 coeficients per punt, sis punts i 343 coordenades racionals per element de $K$. Com a l'ordre nou, una única especialització mòdul 72.661 permet triar una base candidata sobre el cos dels radicals. Hem comprovat la inversibilitat de la mateixa base a les 343 especialitzacions. Després hem desfet la transformada per recuperar les restriccions racionals de cada multiplicador.

Dels 504 grups de la base, 255 admeten tots els multiplicadors. Entre tots 504 aporten 148.778 coordenades. Ens en falten 24.094. De les 33.208 columnes suplementàries hem pres les primeres 24.576. La transposada de la matriu del quocient, de 24.576 files per 24.094 columnes, ha donat 24.094 pivots en els dos exemples.

$$
148778+24094=172872,\qquad 187173-172872=14301.
$$

La matriu rectangular inicial hauria tingut 32.356.970.856 entrades. La matriu reduïda en té 592.134.144. Amb enters de 32 bits i dues columnes de farciment ocupa uns 2,37 GB, a més de les taules auxiliars. L'eliminació per blocs conserva exactament els enters abans de reduir-los. El certificat utilitza un menor no nul en un cos finit, que implica el mateix límit inferior sobre els racionals. No hi ha cap decisió de rang basada en una tolerància numèrica.

### Què implica per a l'objectiu de baixar de vuit a set

En aquests dos exemples, les identitats que només fan servir les dades de Taylor de les sis cadenes fins a l'ordre deu, amb les anul·lacions anteriors, no permeten recuperar cap condició central. Les capes 49 i 50 juntes no havien estat suficients. La 48 completa la imatge. Això evita descomptar condicions que cal conservar. No determina el rang de la matriu auxiliar sencera.

La verificació racional afecta aquestes dues quaternes. Per a les 2.790 ordenacions mantenim el resultat sobre l'espai generat amb coeficients a $K$ de la quinzena via. La cota de vuit a l'amplada $N^{41/100}$ i l'abast de les cotes anteriors no canvien.

### Primera exploració de l'ordre onze

La [nota sobre l'ordre onze](ORDER-ELEVEN.md) estudia les mateixes dues quaternes. L'objectiu passa a 720 coordenades sobre $K$, equivalents a 246.960 sobre els racionals. Hem demostrat aquests rangs de l'espai generat sobre $K$.

| Capes d'inici admeses | Rang sobre $K$ | Dèficit sobre $K$ |
|---|---:|---:|
| 50 | 555 | 165 |
| 49 i 50 | 632 | 88 |
| 48 a 50 | 710 | 10 |
| 47 a 50 | 720 | 0 |

La cònica continua donant informació. A les capes 50 i 49 hem identificat explícitament cinc i sis direccions del nucli, respectivament, que expliquen els rangs corresponents juntament amb els menors calculats. A la 48, fins i tot admetent totes les cancel·lacions, el màxim és 710. A la 47, les terceres diferències porten el rang a 716. Per arribar a 720 hem utilitzat el terme cúbic del desenvolupament original i hem anul·lat el terme quadràtic en una de les parelles.

A diferència de l'ordre deu, a l'onze encara no disposem de prou entrades racionals explícites. N'hem afegit 8.071 amb el cub de la diferència de productes i 10.290 amb la segona construcció de la capa 47. Juntament amb les 187.173 anteriors, sumen 205.534 vectors independents abans de projectar. A aquesta llista li falten com a mínim 41.426 entrades. Això no demostra que l'espai complet sigui insuficient.

### Reproducció i revisió

```powershell
node tenth-family.mjs
pwsh -NoProfile -File ./VerifyTenth.ps1 -Threads 7
node order-eleven.mjs
```

Les opcions `-Stage Basis` i `-Stage Split` permeten comprovar les etapes prèvies sense reservar la matriu gran. Per al resultat racional cal l'execució completa. `-Case Product` i `-Case Balanced` separen les dues quaternes. Durant la revisió hem detectat i corregit una distinció entre majúscules i minúscules que podia fer que una petició de comprovació breu executés el càlcul complet.

Les revisions adversarials amb IA han reconstruït totes dues llistes de 181.986 classes per una via independent, contrastat 12.096 entrades projectades i comprovat les transformades, els desplaçaments i l'eliminació per blocs amb intercanvis de files i un cas dependent. No s'han repetit independentment les dues eliminacions grans completes. A l'ordre onze una altra eliminació, mòdul 65.537 i amb una fórmula diferent, ha reproduït la seqüència de cinc rangs en els dos exemples. No hi ha encara revisió humana externa.

### Pas següent concret

Abans de preparar una matriu racional a l'ordre onze, cal ampliar l'espai d'entrades. Per a la primera quaterna, construir una matriu dispersa que agrupi els monomis que comencen a 47, 48, 49 o 50 per índex i classe del radical. Cal conservar els termes fins a grau tres de la sèrie de cada branca. Si $P$ dona les capes 47 a 49 i $Q$ dona la 50, la dimensió exacta disponible és el rang de la matriu apilada de $P$ i $Q$ menys el rang de $P$. Una cota inferior modular de cadascun dels dos rangs per separat no justificaria la resta sobre els racionals. El primer objectiu és obtenir vectors nous amb anul·lacions anteriors exactes i comprovar la seva independència mòdul un primer, o trobar una cota superior que obligui a incorporar la capa 46.

## Dissetena via. Les quatre capes exactes i un quocient complet a l'ordre onze

29 de desembre de 2026. La [demostració i el certificat](LAYERS.md) corresponen a les dues quaternes ordenades $(5/4,5/2,6/5,15/4)$ i $(6,12,6/5,60)$. Totes dues donen els mateixos nombres.

### Què hem guanyat

Hem resolt la pregunta que havia quedat pendent. La llista anterior tenia 205.534 entrades independents. Ara sabem que l'espai sencer en té exactament **286.258** abans de projectar. Després de projectar, hem demostrat que almenys **211.232** direccions continuen sent independents. Per cobrir les 246.960 coordenades de sortida de l'ordre onze, encara en cal certificar 35.728.

La diferència entre els dos recomptes és important. Dues combinacions diferents poden donar els mateixos valors i derivades a les sis cadenes. Per això, tenir 39.298 entrades més que coordenades de sortida deixa oberta la qüestió del rang complet.

### El càlcul sobre els racionals

Escrivim $W_a$ per a tot el que podem obtenir a la capa 50 començant a la capa $a$ o més tard i anul·lant totes les capes anteriors. Per comptar-ho hem treballat amb els 343 coeficients racionals de cada element de $K$ i amb enters de precisió arbitrària.

| Primera capa admesa | Monomis afegits | Rang fins a 49 | Rang fins a 50 | Dimensió de $W_a$ | Guany |
|---|---:|---:|---:|---:|---:|
| 50 | 292.418 | 0 | 136.178 | 136.178 | 136.178 |
| 49 | 396.004 | 172.340 | 335.902 | 163.562 | 27.384 |
| 48 | 522.571 | 418.614 | 639.177 | 220.563 | 57.001 |
| 47 | 674.513 | 786.219 | 1.072.477 | 286.258 | 65.695 |

Fins i tot esgotant totes les combinacions que comencen a 48 o més tard, manquen 26.397 direccions abans de projectar. La capa 47 és imprescindible si volem arribar al rang complet per aquesta via. Encara no sabem si és suficient.

El canvi que ha facilitat el càlcul és prendre $Z_i=F(X_i)^{1/7}$ i substituir cada potència $x^k$ per la part polinòmica de $F(x)^{k/7}$ a l'infinit. Això conserva la primera capa que no s'anul·la. En mirar només tres capes més enllà de l'inici, totes les potències de grau almenys sis queden sense cap correcció. La taula necessària es redueix als graus de l'u al cinc.

### Com hem garantit la independència a la sortida

Hem triat 720 posicions els monomis de les quals donen una base de la sortida quan admetem coeficients de $K$. Hem comptat quines combinacions de les entrades racionals es poden concentrar només en aquestes posicions. Per fer-ho, hem conservat totes les condicions fins a 49 i hem eliminat de la matriu les coordenades seleccionades de la capa 50. La caiguda exacta del rang mesura les combinacions que només tenen suport en les posicions eliminades. Com que la projecció és injectiva en aquest espai, totes aquestes combinacions independents continuen sent-ho a la sortida.

| Primeres posicions de la base | Rang després d'eliminar-les | Direccions racionals certificades | Capacitat sobre els racionals |
|---|---:|---:|---:|
| 555 | 909.230 | 163.247 | 190.365 |
| 632 | 891.429 | 181.048 | 216.776 |
| 720 | 861.245 | 211.232 | 246.960 |

**Una part queda resolta del tot.** Quan considerem equivalents dues sortides que només es diferencien en les primeres 632 direccions sobre $K$, queden 88 direccions sobre $K$, és a dir, 30.184 sobre els racionals. Les cobrim totes perquè $211232-181048=30184$. La resta és vàlida perquè els espais són encaixats i el més petit és exactament el nucli de la projecció al quocient dins del més gran. La construcció també cobreix les 3.430 coordenades que quedaven fora de les primeres 710. Les 55 posicions amb primer exponent 17 han resultat prescindibles per escollir aquesta base.

### Obstacles i comprovacions

* L'eliminació directa s'alentia molt quan les files guanyaven milers de termes. Hem separat les reduccions costoses i les hem reprès fent servir les coordenades menys freqüents. El verificador conserva tots els residus i comprova que al final totes les files pendents s'han anul·lat.
* Els càlculs mòdul 10.007 van suggerir les dimensions de les capes. Restar dos límits inferiors modulars no hauria provat el resultat. Les dues matrius de cada resta s'han calculat exactament.
* Hem provat de limitar tota la capa 50 a la caixa d'exponents $(16,17,17,17)$. Hi caben exactament 234.647 entrades amb les anul·lacions anteriors, ja que el rang després de la supressió és 837.830. L'espai de sortida que genera aquesta caixa sobre $K$ té capacitat per a 243.530 direccions racionals. Si hi ha rang complet, caldrà obtenir almenys 8.883 direccions dins d'aquest espai fent servir també posicions externes.
* Una revisió adversarial amb IA ha recalculat les quatre dimensions modulars amb el primer 10.009, un ordre diferent de les coordenades i sense reescalar la taula. Una segona revisió ha comprovat la base de 720 amb el primer 1.013 i una recurrència diferent, ha recalculat exactament la capa 49 amb les branques originals i ha contrastat l'eliminació dispersa amb una de densa en 1.500 matrius petites. No s'ha repetit amb una implementació independent tot el càlcul exacte de les matrius grans. Queda pendent la revisió humana.

### Reproducció

~~~powershell
node order-eleven.mjs
pwsh -NoProfile -File ./VerifyLayers.ps1
~~~

El primer programa verifica els rangs sobre $K$ i la base. El segon torna a verificar la base i passa les posicions exactes al càlcul racional de [Layers.cs](Layers.cs). Les opcions `-Case Product` i `-Case Balanced` permeten separar els dos exemples.

### Pas següent concret

Ens queden **75.026 dimensions d'entrada per explorar en un espai de sortida de 35.728**. Podem dividir la comprovació en dues parts. En oblidar provisionalment les primeres 555 direccions sobre $K$, hi ha $165\cdot343-(211232-163247)=8610$ coordenades per cobrir. Si les cobrim, caldrà calcular el nucli d'aquest primer pas i utilitzar-lo per a les $555\cdot343-163247=27118$ restants.

Començarem per la primera quaterna. Cal conservar els vectors de la capa 50 de l'eliminació modular, amb les posicions externes a les 720 ordenades primer. Abans d'emprar el primer descompost de l'ordre deu, cal verificar-hi el rang del prefix, els rangs de les restriccions i la invertibilitat de la base a totes les especialitzacions. Després cal expressar les imatges en aquesta base i eliminar les direccions ja cobertes al quocient per les primeres 555 direccions. Un menor de mida 8.610 certificaria el primer pas. Un rang modular inferior necessitaria una comprovació addicional.

La cota local de vuit a amplada $N^{41/100}$ es manté. Aquests resultats afecten dues quaternes i una prova concreta sobre les sis cadenes. La conjectura general continua oberta.

## Divuitena via. Les 8.610 coordenades, la matriu conjunta i les parelles actives

29 de desembre de 2026. Seguim amb les dues quaternes ordenades de la via anterior. En tots els recomptes ens referim a la capa 50 i demanem que les anteriors s'anul·lin.

### Ordre onze. Quin marge queda realment

**Hem completat la primera etapa.** Quan deixem de banda les 555 primeres direccions sobre $K$, queden $165\cdot343=56595$ coordenades racionals. La via anterior en cobria 47.985. Les noves combinacions han donat les 8.610 restants. Això resol el quocient sencer en totes dues quaternes.

Per anar més enllà hem tornat a incloure les 555 direccions i hem fet una prova conjunta sobre les 35.728 coordenades que faltaven a la dissetena via. Els resultats d'aquesta prova ja inclouen el progrés de la primera etapa.

| Quaterna | Rang nou certificat a la matriu conjunta | Rang racional mínim sobre 246.960 | Com a màxim en falten |
|---|---:|---:|---:|
| $(5/4,5/2,6/5,15/4)$ | 35.670 | 246.902 | 58 |
| $(6,12,6/5,60)$ | 35.670 | 246.902 | 58 |

En tots dos exemples passem del 85,53 % al 99,98 % de les direccions certificades. És una proporció de coordenades de la prova d'ordre onze. No té cap interpretació percentual sobre la resolució de la conjectura d'Erdős.

Les dues matrius donen els mateixos rangs parcials. Amb 17.920 columnes encara tenim rang complet. A les 19.040, 34.048, 35.616 i 35.728 columnes falten respectivament 1, 1, 5 i 58 pivots.

La [demostració del límit inferior](JET-RANK.md) explica com aprofitem el rang exacte 786.219 del prefix. Afegim les dades projectades a les condicions anteriors, certifiquem un menor mòdul 72.661 i restem el rang conegut del prefix. Això evita suposar que dos límits inferiors es puguin restar o que cada solució modular sigui automàticament racional.

### Intents que han fallat i què ha canviat

* A la primera quaterna hem provat 34 grups de direccions amb una sola coordenada i després 54. En tots dos casos, l'eliminació s'aturava després dels primers 8.405 pivots. Aquests experiments no determinaven el rang total. Barrejant direccions senzilles amb files de fins a 32 termes addicionals, una selecció de 10.000 files sí que ha cobert les 8.610 coordenades.
* La primera prova conjunta s'ha aturat després de 18.871 pivots. Hem modificat el programa per saltar les columnes dependents i continuar amb la resta. També hem inclòs les 75.026 files exteriors, agrupant-les en 36.512 sumes de dues o tres files. Cada suma és una combinació legítima, però agrupar pot perdre rang.
* La matriu de 36.512 per 35.728 té més de mil tres-cents milions d'entrades. Amb 17 bits per residu, les dades ocupen uns 2,77 GB, més la memòria de treball. Hem utilitzat enters exactes en tots els passos, incloent-hi les operacions vectoritzades dins dels límits demostrats.

**Què falta aclarir.** Una columna dependent en aquest càlcul pot ser conseqüència de les sumes de files, de l'elecció del primer o d'una identitat real. Per ara el nombre que figura a l'última columna de la taula és una cota superior del dèficit.

### Una simplificació vàlida per a tots els ordres

Els sis punts de les cadenes pertanyen a un mateix pla que no conté el centre. Hem triat una coordenada transversal que val zero en aquest pla. La derivada $D$ es converteix en la derivada respecte d'aquesta coordenada. Això permet integrar quatre vegades des del pla i controlar simultàniament els sis punts.

La [prova del quocient formal](FORMAL-JETS.md) dona una fórmula exacta per a qualsevol ordre. Les dades completes de les sis cadenes tenen la primera dependència a l'ordre 16. La part compartida amb les condicions centrals manté el rang formal complet fins al 18. A l'ordre 19, de les 4.896 direccions previstes sobre $K$, només n'hi ha 4.892 en l'espai formal. Aquestes quatre dependències ja existeixen sense imposar les restriccions aritmètiques i, per tant, no ens estalvien equacions centrals.

### Ordre dotze. Per què cal retrocedir fins a la capa 45

La [nota sobre les parelles actives](TWELFTH.md) dona els resultats següents sobre l'espai generat amb coeficients a $K$.

| Primera capa admesa | Rang mínim sobre $K$ | Rang màxim sobre $K$ |
|---|---:|---:|
| 47 | 982 | 986 |
| 46 | 985 | 989 |
| 45 | 990 | 990 |

El límit superior a la capa 46 és decisiu. Ni tan sols amb multiplicadors lliures a $K$ es pot arribar a 990 començant tan tard. La capa 45 és la darrera que permet assolir el rang complet sobre aquest cos. La pregunta sobre les 339.570 coordenades racionals continua oberta.

La idea és treballar amb dues de les quatre variables alhora i fixar les altres dues mitjançant interpolació. Queden set eleccions compatibles de les arrels que cal controlar conjuntament. A la capa 46, unes matrius amb 99 o 70 columnes exclouen totes les contribucions a partir d'una determinada suma dels dos exponents. A la 45 hem pogut construir vectors just en aquestes posicions. Per justificar les cancel·lacions hem calculat el rang exacte dels prefixos amb enters i després hem comprovat els vectors finals en un cos finit.

### Reproducció i revisió

~~~powershell
pwsh -NoProfile -File ./VerifyLayers.ps1
pwsh -NoProfile -File ./VerifyJetRank.ps1 -Stage Quotient -Threads 7
pwsh -NoProfile -File ./VerifyJetRank.ps1 -Stage Full -Threads 8
pwsh -NoProfile -File ./VerifyJetRank.ps1 -Stage Twelve
~~~

La primera ordre verifica el certificat anterior que fem servir com a base. La segona comprova les 8.610 coordenades. La tercera executa la matriu conjunta, que és el càlcul més costós. La quarta verifica la fórmula formal, les parelles i els rangs de l'ordre dotze. Es poden separar les quaternes amb `-Case Product` i `-Case Balanced`.

La revisió adversarial amb IA ha contrastat 23.040 entrades de Taylor amb una altra fórmula i ha comprovat la selecció de les branques i el pas als racionals. Durant la revisió, la prova de les arrels ha detectat que l'esborrany de l'ordre dotze havia conservat dues arrels del primer 10.007 en el càlcul mòdul 72.661 de la segona quaterna. Hem corregit les arrels i el vector que en depenia, i hem repetit el càlcul. El rang final es manté. El codi d'eliminació amb columnes dependents ha superat 118 comparacions amb una implementació independent en matrius petites, inclosos blocs sencers de zeros. No hi ha una segona execució independent de les matrius grans ni revisió humana externa.

### Pas següent concret

Començar per la primera quaterna. Cal conservar els vectors pivot normalitzats de la matriu conjunta i reconstruir per substitució enrere una base de les 58 formes lineals que anul·len les 36.512 files agrupades. Comprovar-les contra les 75.026 files originals sense agrupar. N'hi ha prou de calcular la seva acció sobre aquestes 58 formes. Cada pivot nou redueix en una unitat la cota del dèficit. Per a les formes que sobrevisquin, provar separadament les combinacions de les parelles actives, mantenint **les 343 avaluacions** en lloc de quedar-nos només amb la principal. Un segon primer pot donar un altre límit inferior, però no certificaria per si sol una identitat racional.

La cota local de vuit coincidències a l'amplada $N^{41/100}$ es manté. La conjectura general continua oberta.

## Dinovena via. Les 58 formes lineals, la cúbica i els límits per parelles

### Quin és el progrés

El problema continua sent descartar dues tires disjuntes d'enters consecutius amb el mateix mínim comú múltiple. Aquí estudiem què ens poden dir sis maneres d'encadenar quatre quocients per a tires de set enters. Treballem amb les mateixes dues quaternes ordenades, $(5/4,5/2,6/5,15/4)$ i $(6,12,6/5,60)$, i els graus $(31,32,32,32)$.

Pensem en la capa 50 com la fila de coeficients que ens interessa. Si permetem començar abans, entren polinomis nous. Els seus primers termes s'han de cancel·lar tots abans d'arribar a la capa 50. Com més aviat comencem, més possibilitats tenim de crear combinacions. L'ordre indica fins a quines derivades mirem les sis cadenes. A mesura que l'apugem, hi ha més dades per prescriure.

**A l'ordre onze hem completat les 246.960 coordenades racionals de la primera quaterna.** La capa 46 és suficient. La 48 ja queda descartada perquè només ofereix 220.563 dimensions racionals. La 47 és l'única que falta decidir per saber fins on podem endarrerir l'inici. A l'ordre dotze hem tancat els dos rangs que teníem en un interval quan permetem multiplicar per elements de $K$. Del 13 al 18 hem trobat límits necessaris i hem identificat fins on arriben les restriccions per parelles.

### Ordre onze. Què passa amb les files sense agrupar

Els resultats d'aquest apartat són per a la primera quaterna. De la segona hem verificat la matriu agrupada i la creació de les 58 formes lineals. La connexió local s'ha interromput abans de poder comprovar el registre de la fase final. L'esborrany local de la nota dual anticipava el resultat per a les dues quaternes. La versió publicada limita el resultat a la primera fins a completar la comprovació. Per tant, mantenim la cota inferior de 246.902 per a la segona.

La [nota sobre les formes lineals](DUAL.md) descriu la construcció. Hem modificat l'eliminació per conservar les files pivot normalitzades a l'espai de la mateixa matriu. A les 58 coordenades que havien quedat lliures hi posem, una a una, les 58 coordenades bàsiques. Desfent les equacions en ordre invers obtenim 58 regles que donen zero en aplicar-les a totes les files agrupades. Cada direcció independent que detectin en una família nova ens fa guanyar una unitat de rang.

Això ens permet comprovar les 75.026 files sense agrupar amb només 58 resultats per fila. També comprovem que en repetir les sumes anteriors es recupera zero a les 36.512 files. Per passar a les parelles actives, ara conservem les 343 avaluacions, repartides en 49 grups de set.

**L'agrupació no havia perdut cap direcció mòdul 72.661.** Totes les files originals donen zero. Això determina el rang exacte de la projecció de la capa 47 en aquest càlcul modular, 246.902. No demostra que les 58 dependències existeixin sobre els racionals.

El primer assaig amb les tres parelles que inclouen el primer índex i els exponents passius $(10,10)$ tampoc no ha fet guanyar res. A la capa 45, amb $(9,9)$, cadascuna de les tres recupera les 58 direccions per si sola. Hem tornat a la 46 i hem canviat el repartiment dels exponents fins a trobar el resultat de la taula per a la primera quaterna.

| Parella activa | Exponents passius | Guany per separat | Guany acumulat | Coordenades cobertes |
|---|---|---:|---:|---:|
| $(1,2)$ | $(9,10)$ | 40 | 40 | 246.942 |
| $(1,3)$ | $(9,10)$ | 40 | 54 | 246.956 |
| $(1,4)$ | $(9,10)$ | 40 | 58 | 246.960 |

**Fins i tot n'hi ha prou amb dues famílies.** Les parelles $(2,3)$ i $(2,4)$ amb exponents passius $(8,10)$ donen 54 direccions cadascuna. En comparteixen 50 i entre totes dues en donen 58. També serveix prendre $(1,2)$ amb $(9,10)$ i $(3,4)$ amb $(8,10)$. Hem comprovat les quinze combinacions de dues famílies de la llista de sis de la nota.

Per passar als racionals utilitzem els rangs exactes dels blocs que cal anul·lar. Amb les dues primeres famílies de l'exemple anterior hi ha 799.939 direccions independents en aquests blocs i la matriu conjunta en té almenys 1.046.899. La diferència és 246.960. Hem cobert totes les coordenades possibles i, per tant, la cota inferior ja és una igualtat. Les dimensions de les interseccions de parelles descriuen el càlcul modular.

Per al problema original, això tanca una possibilitat d'estalvi. Les sis cadenes, fins a l'ordre onze, no detecten per si soles cap equació central que es pugui suprimir mitjançant aquesta projecció.

### Un control que detecta termes fàcils d'oblidar

El mecanisme per triar una arrel passiva anul·la les altres branques fins a la capa 49. Just a la 50 una branca descartada pot contribuir. Hem calculat aquesta correcció per separat per a cadascuna de les dues variables passives. El producte de les dues correccions requeriria més passos dels disponibles.

Amb els índexs tercer i quart del càlcul anterior, si ens quedem a l'avaluació principal i fixem els exponents passius a $(8,9)$, recuperem una direcció, amb els sis coeficients exactes de l'experiment anterior. Si sumem per a cada exponent de la tercera variable totes les posicions passives, en surten dues. Això passa a les dues quaternes. Aquest control posa de manifest la diferència entre observar només la posició escollida i observar tota la capa.

### Ordre dotze. Dos intervals de valors es converteixen en igualtats

| Primera capa admesa | Abans, sobre $K$ | Ara, sobre $K$ | Dèficit respecte de 990 |
|---|---:|---:|---:|
| 47 | 982 a 986 | 982 | 8 |
| 46 | 985 a 989 | 985 | 5 |
| 45 | 990 | 990 | 0 |

La pista ha sortit d'un experiment. Hem deixat entrar qualsevol monomi que respectés els límits de cada exponent i de cada parella d'exponents. Fins i tot amb aquesta llibertat hem obtingut els mateixos rangs mòdul 72.661 que amb les combinacions originals. En treure el límit de parelles, el rang tornava a pujar quatre unitats en cada cas. Això suggeria on buscar la prova de la cota superior.

La [demostració amb una cúbica](CUBIC.md) explica aquestes quatre unitats. Invertim les coordenades i separem el valor al pla de les sis cadenes i el primer coeficient en una direcció transversal. Dels 990 valors n'hi ha 486 en aquestes dues parts. Una mateixa cúbica s'anul·la als sis punts i cada monomi seu ja compleix una unitat de totes les restriccions per parelles. Multiplicant per aquesta cúbica obtenim moltes combinacions que donen zero. Una combinació independent addicional surt de la cònica elevada a la vuitena potència. El recompte deixa com a màxim 478 o 481 valors independents dels 486. Els 504 restants, fins i tot si fossin tots independents, només permetrien arribar a 982 o 985. Com que ja els havíem assolit, el rang queda determinat.

Els valors d'aquesta taula permeten multiplicar per elements del cos $K$ **després** d'imposar les anul·lacions racionals. La pregunta sobre les 339.570 coordenades racionals de l'ordre dotze continua oberta.

### Fins a l'ordre divuit. Quan cal començar

Les [restriccions per parelles](CEILINGS.md) s'han verificat per a les sis parelles de cada quaterna, entre 4 i 18 passos, és a dir, 180 comprovacions en total. Cada càlcul aprofita totes les columnes de la prova anterior. A partir de les desigualtats de parelles, la mateixa cúbica permet comptar les direccions que falten al pla. En tres dels ordres parells, la cònica ens permet excloure encara una capa més.

| Ordre | Coordenades sobre $K$ | Inici que ja és massa tard | Falten com a mínim | Cal començar com a molt tard a |
|---|---:|---:|---:|---:|
| 12 | 990 | 46 | 5 | 45 |
| 13 | 1.320 | 44 | 4 | 43 |
| 14 | 1.716 | 41 | 1 | 40 |
| 15 | 2.184 | 40 | 4 | 39 |
| 16 | 2.730 | 37 | 1 | 36 |
| 17 | 3.360 | 36 | 4 | 35 |
| 18 | 4.080 | 33 | 1 | 32 |

A l'ordre dotze sabem que la capa 45 és suficient sobre $K$. Del 13 al 18 l'última columna és una condició necessària. Per exemple, si volem arribar a totes les 4.080 coordenades de l'ordre divuit, podem descartar d'entrada qualsevol estratègia que només admeti inicis a partir de la capa 33.

### Fins on arriba el criteri de les parelles

Hem repetit la prova en un espai més ampli que només imposa les sis desigualtats de parelles i permet triar tots els coeficients a $K$. Això ens permet saber si val la pena insistir en aquestes desigualtats soles. La primera versió de la prova donava un mínim de tres direccions perdudes. En calcular-ne el rang sempre en faltaven quatre. La quarta apareix de dues maneres diferents segons la paritat. En un cas cal aplicar dues vegades la cúbica al pla. En l'altre cal conservar també el primer coeficient transversal. En tots dos casos hi ha una combinació independent que conté una potència de la cònica.

| Ordre | Primera capa de la prova | Rang en aquest espai ampliat | Una capa abans | Dues capes abans, si cal |
|---|---:|---:|---:|---:|
| 12 | 46 | 986 | 990 | |
| 13 | 44 | 1.316 | 1.320 | |
| 14 | 42 | 1.712 | 1.715 | 1.716 |
| 15 | 40 | 2.180 | 2.184 | |
| 16 | 38 | 2.726 | 2.729 | 2.730 |
| 17 | 36 | 3.356 | 3.360 | |
| 18 | 34 | 4.076 | 4.079 | 4.080 |

Els valors de la taula són exactes en aquest espai ampliat. A l'ordre 12 i la capa 46 podem distingir els dos efectes. Amb les restriccions de parelles soles arribem a 986 i, quan també limitem cada exponent per separat, baixem a 985. Per exemple, a l'ordre 13 les sis desigualtats permeten omplir les 1.320 coordenades començant a la 43. Si els polinomis originals no ho aconsegueixen, hi ha d'haver alguna restricció addicional. Aquesta distinció ens indica què hem de buscar a continuació.

### Un límit que afecta directament l'ordre dotze racional

Hem comptat també què passaria si afegíssim a tot l'espai de la capa 47 **totes** les famílies amb dos índexs actius i dos selectors independents com els que han funcionat a l'ordre onze. Només cal considerar 24 possibilitats. A partir de sis passos, les restriccions de grau dels selectors obliguen a començar tan amunt en les variables actives que les seves equacions ja són injectives. No queda cap combinació útil.

El primer recompte sobreestimava l'aportació perquè incloïa les combinacions que comencen un pas més tard. Amb quatre passos, aquestes combinacions ja pertanyen a la capa 47. Hem calculat els rangs exactes d'aquests subespais amb enters. El [límit de les parelles](PAIR-LIMIT.md) dona com a màxim 33.222 dimensions addicionals. Sumant-les a les 286.258 inicials obtenim 319.480. Fins i tot si la projecció les conservés totes, faltarien **20.090 de les 339.570 coordenades**.

Això descarta resoldre l'ordre dotze racional acumulant més casos de la mateixa construcció. El límit només s'aplica al mètode dels dos selectors complets amb les anul·lacions imposades separadament a cada grup.

### Reproducció i revisió

Els detalls dels càlculs i les referències són a [DUAL.md](DUAL.md), [CUBIC.md](CUBIC.md), [CEILINGS.md](CEILINGS.md) i [PAIR-LIMIT.md](PAIR-LIMIT.md).

~~~powershell
node cubic-count.mjs
node pair-lift.mjs
pwsh -NoProfile -File ./VerifyJetRank.ps1 -Stage Ceilings -Threads 2
pwsh -NoProfile -File ./VerifyJetRank.ps1 -Stage Relaxed
foreach ($cas in 'Product') {
    $fitxer = "../jet11-$cas.bin"
    pwsh -NoProfile -File ./VerifyJetRank.ps1 -Case $cas -Stage Full -Threads 8 -SaveDual $fitxer
    if ($LASTEXITCODE) {throw 'Error de rang'}
    pwsh -NoProfile -File ./VerifyJetRank.ps1 -Case $cas -Stage Dual -Threads 8 -ReadDual $fitxer
    if ($LASTEXITCODE) {throw 'Error de la comprovació dual'}
}
~~~

La prova parteix dels certificats de capes anteriors, reproduïbles amb `VerifyLayers.ps1` i l'etapa `Twelve`. L'etapa `Full` continua sent la més costosa. La primera vegada hem perdut un fitxer temporal quan s'ha tancat la sessió. Hem refet el càlcul desant els vectors fora de la carpeta temporal i hem separat la comprovació dual. Cada fitxer ocupa 8.289.140 bytes. S'ha de triar un nom nou per generar-lo i es pot tornar a utilitzar amb `ReadDual`. No cal publicar els fitxers intermedis.

La revisió adversarial amb IA ha comprovat la prova de la cúbica, els dos casos de paritat, el recompte de monomis, 4.642 coeficients de Taylor i els 60 rangs petits de les parelles amb un altre primer. La revisió del mètode dual ha mostrat que el control de rang dos podia passar encara que faltés una de les correccions. Hem afegit un control de rang tres amb les posicions separades i una comprovació dels coeficients de les dues correccions en les 49 eleccions. Tots dos controls han passat a les dues quaternes. El programa verifica també el rang de les tres famílies de quatre passos sense utilitzar les de cinc. Els revisors no han repetit les grans eliminacions. No hi ha encara revisió humana externa.

### Pas següent concret

Primer cal comprovar el registre de la fase dual de la segona quaterna o repetir només aquesta fase amb el fitxer que ja s'ha generat.

~~~powershell
pwsh -NoProfile -File ./VerifyJetRank.ps1 -Case Balanced -Stage Dual -Threads 8 -ReadDual ../E677-jet11-Balanced-37e9fe02.bin
~~~

A l'ordre dotze provarem d'acoblar set grups abans d'imposar totes les anul·lacions. Un primer assaig concret és fixar la parella activa $(1,2)$, els exponents passius $(11,10)$ i quatre passos. A l'índex amb exponent 11 queden deu graus. Hi caben els set poders per fixar l'arrel als passos 0, 1 i 2, però al pas 3 només en caben cinc. En lloc de descartar el cas, cal escriure les contribucions d'aquest pas a la capa 49 i anul·lar-les conjuntament entre les set eleccions de la primera arrel passiva. El primer càlcul serà el rang exacte d'aquest prefix acoblat i del subespai que comença un pas més tard. Després caldrà mesurar què aporta realment sobre l'espai anterior.

A l'ordre onze queda una altra pregunta ben delimitada. Per decidir si la capa 47 ja és suficient, cal provar que alguna de les 58 formes lineals es pot definir en característica zero o trobar un certificat de rang racional complet en aquesta capa. Repetir la mateixa agrupació a 72.661 no pot millorar el resultat.

La cota local de vuit coincidències a l'amplada $N^{41/100}$ es manté. La conjectura general continua oberta.

## Vintena via. Les dues quaternes i els grups acoblats

### Tancament de l'ordre onze

Hem recuperat el registre complet de la segona quaterna. La comprovació havia acabat abans de perdre's la connexió. L'última matriu té rang 35.670 sobre 35.728 columnes. Totes les 75.026 files sense agrupar donen zero en aplicar-hi les 58 formes lineals. Les tres famílies amb exponents passius $(9,10)$ arriben successivament a 40, 54 i 58 direccions noves. Coincideixen també les 22 aportacions individuals i les quinze unions de dues famílies amb les de la primera quaterna.

Per tant, **a les dues quaternes tenim rang racional complet de 246.960 a l'ordre onze començant a la capa 46**. La [prova actualitzada](DUAL.md) inclou tots dos casos. Queda obert si la 47 ja és suficient. La revisió independent ha comprovat els registres, el signe, les arrels, l'ordre de les comprovacions i els guanys. També ha llegit el fitxer desat de 8.289.140 bytes i ha verificat les 3.364 entrades de la matriu identitat de les coordenades lliures. No ha repetit l'eliminació gran.

El pas següent és l'assaig acoblat de la parella $(1,2)$ amb exponents $(11,10)$ definit al final de la dinovena via. Cal quantificar quantes direccions noves queden després de descomptar les que ja teníem a la capa 47.

### Un selector incomplet encara pot servir

En lloc d'imposar a cada variable passiva que anul·li per si sola totes les correccions, fem servir les set potències inicials i cancel·lem successivament tot el que permet el grau disponible. Si falta una potència en l'últim pas, la seva contribució queda com una equació més de la capa 49. Permetem que es cancel·li amb les altres eleccions passives de la mateixa família. Cada família ha d'anul·lar el seu propi prefix. Totes comparteixen les coordenades finals de la capa 50.

La primera prova amb $(1,2)$, exponents passius $(11,10)$ i quatre passos té 25.970 entrades. El rang del prefix ordinari és 9.947 i el de les equacions conjuntes és 11.172. Per tant, les correccions costen 1.225 condicions independents i queden 14.798 combinacions al nucli. A la primera quaterna, afegir aquesta família a $W_{47}$ ha donat 343 dimensions noves mòdul 72.661, i intercanviar els dos exponents n'ha afegit 343 més. El guany depèn de l'ordre d'inserció.

Hem ampliat els 24 grups anteriors amb 42 famílies de quatre passos i 30 de cinc. Per a cada quaterna es generen 1.454.418 entrades entre les 96 famílies, amb 18.305.322 termes abans d'agrupar-los. La suma dels rangs modulars dels prefixos privats és 920.787. Les 96 aportacions modulars han coincidit una a una per a les dues quaternes.

| Famílies | Guany modular | Aportació mínima demostrada sobre els racionals |
|---|---:|---:|
| 18 inicials de quatre passos | 9.849 | 9.849 |
| 6 inicials de cinc passos | 1.617 | 1.617 |
| 42 noves de quatre passos | 10.962 | 10.920 |
| 30 noves de cinc passos | 17.346 | 16.674 |

### Què ha fallat i com hem pogut certificar el resultat

L'eliminació directa amb enters de totes les capes a partir de la 46 ha sobrepassat els límits de l'assaig. També s'ha interromput l'intent de combinar $W_{47}$ i una sola família en una mateixa eliminació exacta. Els recomptes intermedis d'aquestes proves no intervenen en cap cota. Fins i tot treballant per famílies, alguns enters de l'eliminació dels prefixos superaven els 2.000 bits. Hem provat l'ordre transposat, la correcció dels factors actius i l'ajornament de files costoses. Els prefixos ordinaris d'una, dues o tres capes deixaven massa llibertat a les correccions.

La clau ha estat retenir quatre capes ordinàries i totes les equacions residuals. Per als cinc passos recuperem per separat el cost de la cinquena capa ordinària amb el càlcul exacte de les parelles actives. Quan totes dues variables passives es queden curtes en les parelles que inclouen el primer índex, acotem per separat les dues correccions al mateix nucli. Si ometem una família, les que vénen després poden guanyar més dimensions, així que podem conservar els increments modulars de les altres com a mínims en el càlcul modular reduït. Elevem el rang conjunt d'aquest subconjunt i en restem les **cotes superiors racionals** dels prefixos.

Partim de 286.258 dimensions conegudes a $W_{47}$. De les 326.032 obtingudes mòdul 72.661, en reservem 42 per una família de quatre passos, 525 per tres famílies de cinc i 147 per dotze famílies petites que encara no hem certificat en aquest sentit. La [prova](COUPLED.md) i la [taula completa](coupled.tsv) donen
$$
 \dim_{\mathbb Q} W_{46}\ge 307027,\qquad
 \dim_{\mathbb Q} W_{45}\ge 325318.
$$
Guanyem almenys **5.838 dimensions fora de l'abast de la construcció anterior**, que tenia sostre 319.480. Les 714 que no comptem són el marge de la certificació actual. No sabem si es perden realment. Tampoc podem interpretar la diferència amb 339.570 com el dèficit de l'ordre dotze. La projecció $J_{12}$ encara pot identificar direccions independents.

La revisió adversarial ha detectat que el límit provisional de 30.000 termes no justificava l'acumulació en un enter de 32 bits. L'hem substituït per $\binom{13}{8}=1287$ a partir de les vuit quantitats no negatives que reparteixen fins a cinc passos. El recompte exhaustiu ha donat un màxim de 73 per fila en totes dues quaternes. La revisió també ha recalculat la taula de Faber per inversió de Lagrange, els totals i set mostres de rangs modulars en cadascuna de les quaternes amb una altra base. No ha repetit les grans eliminacions. Per reproduir el càlcul, executeu `pwsh -NoProfile -File ./VerifyLayers.ps1` i `pwsh -NoProfile -File ./VerifyCoupled.ps1`. Es poden separar les etapes `Active`, `Prefixes` i `Modular`.

### El quocient que només poden cobrir divuit famílies

Fins i tot disposant de tot $W_{46}$, les sis famílies antigues de cinc passos sumen com a màxim 1.617 dimensions i en calen almenys 1.715 per la cota de rang 985 sobre $K$. Falten com a mínim 98. Per veure on han d'actuar les noves famílies, hem pres l'espai $S$ generat sobre $K$ per les projeccions dels monomis amb sumes per parelles com a màxim 31 o 32, segons si la parella conté el primer índex o no. Té dimensió 986 sobre $K$. El quocient de la sortida per $S$ té doncs dimensió racional $4\cdot343=1372$.

Entre les 96 famílies només 18 poden aportar-hi res. Són les de cinc passos en què la suma activa arriba a 32 o 33 respectivament. Només cal conservar els termes finals que no mouen cap exponent passiu. Els nuclis d'aquestes 18 famílies sumen com a màxim 1.764 dimensions. Aquí el rang modular del prefix sí que serveix directament per acotar per dalt la dimensió del nucli racional. Podem perdre com a màxim 392 dimensions si volem cobrir aquest quocient. Cadascuna de les tres famílies amb exponents $(9,9)$ ha de donar almenys 98 dimensions independents de totes les altres. Aquesta condició afecta la construcció de prefixos separats i es manté encara que hi afegim tot $W_{46}$.

El pas següent és calcular sobre aquest quocient les tres famílies $(9,9)$ i les tres $(8,9)$ amb selectors complets, conservant els 343 components de la sortida. El resultat local de vuit en intervals d'amplada $N^{41/100}$ es manté. La conjectura general continua oberta.

## Vint-i-unena via. Les direccions que sobreviuen a la projecció

La resposta a la prova proposada és la mateixa per a les dues quaternes. A cada component hem construït el quocient per l'espai $S$ de rang 986 i hi hem conservat les quatre coordenades restants. Això dona un càlcul sobre $4\cdot343=1372$ coordenades. Les sis famílies completes de cinc passos tenen els rangs modulars següents.

| Parella activa | Exponents passius | Rang individual | Rang acumulat |
|---|---|---:|---:|
| $(1,2)$ | $(9,9)$ | 343 | 343 |
| $(1,3)$ | $(9,9)$ | 343 | 686 |
| $(1,4)$ | $(9,9)$ | 343 | 1.029 |
| $(2,3)$ | $(8,9)$ | 49 | 1.078 |
| $(2,4)$ | $(8,9)$ | 49 | 1.127 |
| $(3,4)$ | $(8,9)$ | 49 | 1.155 |

El rang de les columnes de $S$ i el dels prefixos actius es coneixen exactament en característica zero. Per tant, el rang conjunt modular dona una **cota inferior racional de 1.155** al quocient. Dins de $S$ tenim almenys les 246.960 dimensions demostrades a l'ordre onze, perquè truncar els jets de l'ordre dotze recupera els de l'onze. Així obtenim ara **almenys 248.115 dimensions racionals després de projectar a l'ordre dotze**. Aquesta quantitat i les 325.318 d'abans de projectar mesuren espais diferents.

### D'on surt el límit de 343

Les tres famílies que comencen pel primer índex tenen 490 graus de llibertat cadascuna. Sospitàvem que el rang modular de 343 podia ser un efecte de la reducció. La [prova dels apartats 6 i 7](COUPLED.md) explica per què és un límit exacte sobre els racionals. Un cop eliminat el que ja pertany a $S$, cada família només pot aportar el valor d'una forma de dues variables sobre una recta fixada per la cúbica $G$. Això dona com a màxim una dimensió sobre $K$, és a dir, 343 sobre els racionals.

El punt clau és que el càlcul antic del rang 986 continua donant la mateixa cota si permetem tots els múltiples de la cúbica de grau total 46 en coordenades invertides. Això permet restar-ne un múltiple i comprovar que la resta compleix les desigualtats de parelles anteriors. La revisió independent ha comprovat tant aquest pas com l'equivalència de les dues bases per a les famílies completes i l'elevació del rang del quocient. No ha repetit els 343 càlculs de cada quaterna.

Les sis famílies completes poden donar com a molt 1.176 dimensions al quocient. El solapament de 21 que apareix al càlcul modular encara no és una relació demostrada sobre els racionals. Fins i tot si totes 21 es recuperessin i les dotze famílies petites aportessin les 147 dimensions que tenen com a màxim, arribaríem a 1.323. **En faltarien almenys 49**. La limitació es manté encara que hi afegim tot $W_{46}$, i afecta la construcció en què cada família anul·la el seu propi prefix. El problema general permet altres cancel·lacions.

Per reproduir la projecció, després de l'etapa `Active`, executeu `pwsh -NoProfile -File ./VerifyJetRank.ps1 -Stage Boundary -Threads 4`. La prova d'impossibilitat de les 96 famílies és independent del dèficit numèric del càlcul modular.

### Les altres 72 distribucions i el bloc següent

Hem provat les quinze distribucions possibles de la suma passiva 18 o 17 per a cada parella activa. Tres ja eren a la taula de cada parella. Les dotze restants per parella formen 72 famílies noves, amb 450.513 entrades per quaterna. Quan el grau inicial és inferior a sis només hem utilitzat les potències disponibles. Amb la mateixa correcció triangular, totes les noves famílies tenen prefix injectiu mòdul 72.661 i, per tant, també sobre els racionals. No hi ha cap combinació no nul·la que pugui arribar sola a la capa 50. Es pot comprovar amb `pwsh -NoProfile -File ./VerifyCoupled.ps1 -Stage Splits`.

Tampoc no ajuda combinar abans de temps aquestes quinze distribucions per a una mateixa parella activa i una mateixa suma extrema. Qualsevol correcció passiva que sobrevisqui en el prefix acaba amb exponent almenys 13 o 14. La suma passiva final és com a màxim 22. Això permet reconstruir unívocament la distribució inicial a partir de cada coordenada del prefix. Les diferents distribucions no comparteixen cap equació on es puguin compensar.

El pas següent és canviar la suma inicial. Per exemple, per a $(1,2)$ i $(10,8)$, la correcció passiva de quatre passos arriba a $(14,8)$ a la capa 49. Cal admetre termes independents que **comencin** precisament allà, amb suma activa 27, i calcular el residu després d'eliminar les coordenades radicals que aquests termes poden cobrir. Els termes de reparació també s'han d'incorporar a la sortida de grau 50. Com que les reparacions comencen a la capa 49, cal comprovar si el nou prefix deixa més llibertat a la part extrema de la sortida.

El límit local de vuit en intervals d'amplada $N^{41/100}$ es manté. Encara no tenim la surjectivitat racional de l'ordre dotze ni una resolució general del problema d'Erdős.

## Vint-i-dosena via. Reparacions independents a les capes 49 i 48

Hem canviat la suma passiva inicial tal com suggeria el bloqueig anterior. A les dotze famílies extremes que no havíem comptat a la cota racional, la correcció de quatre passos arriba a un lloc ben identificat de la capa 49. Hi afegim monomis que hi comencen directament. Podem decidir-ne els coeficients després de conèixer el residu de la família. Això amplia l'espai de la construcció sense sortir dels inputs admesos a $W_{45}$.

Per a les parelles que inclouen el primer índex, els cinc blocs que poden rebre la correcció disposen de 245, 343, 343, 343 i 294 coordenades radicals. El primer no té res a corregir perquè les seves entrades inicials són independents. Al darrer podrien faltar 49 coordenades de les 490 disponibles al nucli ordinari. Per a les altres parelles els dos extrems tenen entrades inicials independents i els tres blocs interiors són complets. Això ja permetia recuperar almenys $6\cdot441+6\cdot49=2940$ dimensions i arribar a 328.258.

Durant la revisió ha aparegut la manera de recuperar també les 49 que quedaven en dubte per a cadascuna de les primeres sis famílies. Ordenant primer la parella activa i després les dues passives amb la més alta al davant, el lloc problemàtic és $(15,12,14,8)$. Hi arribem des de $(14,12,14,8)$, que comença a la capa 48. Les dues diferències de productes tenen valor inicial zero. En sumar-les, anul·len la correcció de la variable passiva alta i fan aparèixer exactament la classe radical que falta a la primera variable. Les dues altres correccions es poden reparar a la capa 49.

El revisor que ha proposat la segona reparació ha comprovat la identitat en 4.116 casos modulars. La [demostració](REPAIRS.md) treballa directament sobre els racionals. Hem verificat també que, quan conservem l'última capa activa a les set avaluacions, el rang és complet sobre les 199 o 151 entrades de cada tipus. Això fa que les direccions rescatades siguin visibles en els coeficients extrems i independents de la part comptada a la vintena via.

Després hem trobat una prova més curta que estalvia la reparació a la capa 48. A la posició activa $(15,12)$ les entrades es divideixen en dos grups de valors inicials $A$ i $B$. La primera equació dona $A+B=0$. Mirant $(16,12)$, només hi pot arribar una correcció des de $(15,12)$ i s'obté $A+\alpha_1^{-2}B=0$. Com que $\alpha_1^{-2}\ne1$, tenim $A=B=0$. Dins de cada grup les potències són independents. Això explica també l'assaig que eliminava les catorze entrades actives d'aquest extrem. El rang del prefix baixava de 189 a 175 i el nucli conservava les deu dimensions.

L'assaig intermedi que excloïa les catorze entrades actives amb el primer exponent 15 a la suma 27 ha revelat una simplificació. El rang del prefix baixava de 189 a 175 mòdul 72.661, conservant les deu dimensions del nucli. De fet, separant les dues potències del primer radical, les posicions $(15,12)$ i $(16,12)$ imposen $A+B=0$ i $A+\alpha_1^{-2}B=0$. Per tant, $A=B=0$ i, per independència, s'anul·len totes les entrades d'aquest extrem. La reparació a la capa 49 ja és suficient. Hem conservat també la construcció alternativa de la capa 48.

La cota abans de projectar puja, doncs, a
$$
 \dim_{\mathbb Q}W_{45}\ge325318+6\cdot490+6\cdot49=328552.
$$
Són 3.234 dimensions més que a la construcció certificada anterior. L'obstrucció de 49 de la vint-i-unena via continua sent vàlida per als prefixos separats. Les reparacions utilitzen termes que aquella construcció no permetia combinar.

Hem repetit la projecció amb les divuit famílies extremes, primer suprimint l'extrem esmentat en les sis reparacions de suma activa 32 i després amb tots els inputs. En tots dos exemples, les sis famílies reparades de suma 32 donen 343 dimensions modulars cadascuna i les altres sis, 49. Però juntes amb les sis inicials es queden en **1.155 dimensions modulars**. Guanyem llibertat abans de projectar i tot aquest guany podria desaparèixer en aquest quocient. Per evitar deduir una dependència racional d'un sol primer hem tornat a les equacions.

## Vint-i-tresena via. La capa 45 sencera és insuficient sobre els racionals

La [demostració general per als dos exemples](RATIONAL-45.md) considera qualsevol combinació admesa a partir de la capa 45. Ja no fixem selectors ni demanem prefixos privats. El resultat principal d'aquesta iteració és
$$
 248115\le\dim_{\mathbb Q} J_{12}(W_{45})\le339381<339570.
$$
Falten **com a mínim 189 dimensions**, fins i tot amb totes les cancel·lacions possibles. Si volem rang racional complet en aquest espai de treball, cal començar a la capa **44 o abans**. Per al rang sobre $K$ havíem demostrat que la 45 era suficient. La diferència és que multiplicar lliurement per elements de $K$ pot generar moltes coordenades que les equacions amb coeficients racionals no deixen escollir per separat.

### Per què no es poden omplir

1. Relaxem els límits de totes les parelles a 32. En coordenades invertides ampliem l'espai amb els múltiples de la cúbica i del quadrat del pla. Podem demostrar que l'espai resultant $S'$ té rang exactament 989 sobre $K$. Fins i tot amb aquesta ampliació falta una dimensió sobre $K$, equivalent a 343 coordenades racionals.
2. Només les tres parelles que no contenen el primer índex poden arribar a suma 33. Quan fixem els altres dos exponents, les 151 entrades de la parella tenen 150 condicions independents sobre el cos generat per les dues arrels passives. La combinació que queda està determinada per un únic factor en aquest cos de dimensió racional 49.
3. Per a cada parella, totes les distribucions passives amb exponents com a màxim 13 aporten **conjuntament** com a molt 49 dimensions al quocient per $S'$. Ho demostrem eliminant múltiples de la cúbica i reduint l'altra part a una avaluació sobre una recta amb coeficients del cos passiu.
4. Les tres excepcions amb exponents $(3,14)$ comparteixen els coeficients dels extrems. Un sol coeficient determina els tres blocs i ha de pertànyer a dues còpies escalades de cossos diferents. La intersecció té dimensió com a màxim set.

Per tant, a les 343 coordenades que falten només hi podem aportar $3\cdot49+7=154$ dimensions com a màxim. D'aquí surt la diferència de 189. També hem acotat el rang racional de l'espai sencer en el primer quocient de 1.372 dimensions entre 1.155 i 1.183. Queden com a màxim 28 dimensions de marge en aquell càlcul. El fet que els productes de les raons dels extrems coincideixin mòdul 72.661 desaconsella intentar descartar les tres excepcions només per incompatibilitat cíclica.

### Comprovacions i següent pas

Els càlculs de les capes i dels nous blocs es reprodueixen amb `node pair-lift.mjs --coupled`, `node cubic-count.mjs` i `pwsh -NoProfile -File ./VerifyJetRank.ps1 -Stage Boundary -Threads 4`, juntament amb les comprovacions prèvies de les capes i l'ordre onze. Els nous certificats utilitzen menors no nuls per provar independència i arguments de dimensió en característica zero per a les cotes superiors. Les revisions independents han comprovat els recomptes, els extrems, les reparacions i la separació dels cossos. Una altra recurrència ha reproduït els sis quocients dels extrems i dotze proves d'injectivitat. No han repetit totes les eliminacions grans. No tenim revisió humana ni formalització en un assistent de proves.

El següent espai és $W_{44}$. Abans d'intentar la matriu racional completa, convé provar la projecció al quocient per $S'$, que només té 343 coordenades racionals. Les cotes de parelles per a sis passos són 32 i 33, igual que per a cinc. Per tant, les mateixes tres parelles de suma 33 continuen sent decisives. Hem incorporat els inicis actius de suma **27** als de suma 28 a 32. En els sis casos apareixen 277 entrades, un prefix de rang 259 i un rang de 267 en afegir la sortida a l'avaluació principal, tot mòdul 72.661. Ho ha reproduït la revisió amb una segona recurrència. Així, al cos finit tenim 18 dimensions al nucli actiu i vuit direccions visibles en aquesta avaluació. No se'n dedueix que les divuit dimensions sobrevisquin en característica zero.

Hem interromput la primera eliminació exacta de sis passos després de més de tres minuts sense haver completat la primera parella. L'opció `node pair-lift.mjs --coupled --exact44` reprodueix l'intent. Per comprovar el prefix n'hi ha prou amb les correccions fins a ordre cinc. El pas següent és obtenir una cota superior racional de 259 amb una eliminació per blocs i mesurar la imatge de les divuit possibles direccions al quocient per $S'$, conservant les set avaluacions compatibles. També cal comprovar quines correccions passives es poden reparar a les capes 48 i 49.

El problema general d'Erdős continua obert. El resultat de vuit en intervals d'amplada $N^{41/100}$ no canvia.
