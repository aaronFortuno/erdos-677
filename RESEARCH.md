# Erdős 677 — quadern de recerca

29 de desembre de 2026 · Tres resultats parcials per a revisió externa. La conjectura general continua oberta.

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

**Pas següent.** Per a un punt únic, estudiar si es pot construir un polinomi auxiliar que utilitzi una aproximació racional independent a l'arrel setena en lloc del segon punt enter. He fet el primer recompte per a una aproximació $p/q$ amb error d'ordre $q^{-2}$. Amb grau $d$ en l'aproximació i grau $e$ de paritat fixada en el punt de la corba, tenim aproximadament $7de/2$ coeficients. Si $d\log q=e\log X$, els índexs de Taylor que caldria cancel·lar ocupen el triangle $i/d+j/e\le1$, amb set condicions racionals per parella. El terme principal torna a ser $7de/2$. Així el recompte de dimensions, tot sol, no garanteix el marge que sí teníem amb dos punts enters grans. Caldrà justificar qualsevol guany quantitatiu i controlar els denominadors. L'argument de dues solucions no proporciona aquest guany per si sol.
