# At most one large integral point per ratio at length seven

**Erdős problem 677 · Research note for review · 29 December 2026**

## Statement

Let

$$
F(x)=x(x^2-1)(x^2-4)(x^2-9),\quad
\mathcal R=\{2^i3^j5^l>1:\ |i|\le2,\ |j|,|l|\le1,\ i,j,l\in\mathbb Z\}.
$$

**Theorem.** For every $r=b/a\in\mathcal R$ in lowest terms, the equation

$$
aF(Y)=bF(X),\qquad Y>X\ge2^{100\,000\,000} \tag{1}
$$

has at most one integer solution $(X,Y)$. In addition, the curves for $r=2$ and $r=4$ have at most one such solution **between them** (§5). The proof uses the finite rank checks in [seven.mjs](seven.mjs). No search of large continued fractions is needed for this statement.

**Application.** Let $M(n,7)$ denote the LCM of $n+1,\ldots,n+7$. There are at most **21** disjoint equal-LCM pairs $0\le n$, $m\ge n+7$, $M(n,7)=M(m,7)$ with $n+4\ge 2^{100\,000\,000}$. Taking as input either of the previously reported finite exclusions [1,2], this bound of 21 holds **over all starts**. We have not rerun those large computations. The theorem alone does not exclude a single isolated point on any of the curves.

Indeed, with $X=n+4$, the defect $F(X)/M(n,7)$ equals $12\cdot2^{e_2}3^{e_3}5^{e_5}$. Here $e_2$ is respectively $0,2,1,2$ for $n$ modulo 4 in increasing order, $e_3$ indicates $n\equiv2\bmod3$ and $e_5$ indicates $n\equiv3,4\bmod5$. This follows by counting multiples of each prime power less than seven, with the first multiple contributing nothing to the defect. Hence an equality puts $X=n+4,Y=m+4$ on (1) with the height restriction removed, for one of $(5\cdot3\cdot3-1)/2=22$ ratios. In particular $ab\le60$ and $a+b\le61$. The reduction and the symmetric approximation below are due to Julsgaard [1]. For comparison, Theorem H of [2] gives an explicit general count which at length seven evaluates to about $4.95\cdot10^{25}$.

### Proof strategy

Suppose there were two points $(X,Y),(Z,T)$ with $Z>X$ on the same curve as in (1). The two first coordinates must differ since $F$ increases on $[4,\infty)$. Put

$$
h=\log_2 X,\qquad H=\log_2 Z,\qquad \lambda=H/h.
$$

We first show $\lambda>1.7$ by reducing the denominator of a rational approximation. For $1.7\le\lambda\le16$ a finite interpolation constructs an integer with absolute value strictly between zero and one. For $\lambda\ge16$ we use an auxiliary polynomial in both points, with the degree in the second point kept at three. A Wronskian in the first point controls exceptional zeros. The two parts use the same local expansion at infinity.

## 1. Separation on the logarithmic scale

We record two elementary tools as used in [2, §5]. Write $\|P\|$ for the sum of absolute coefficients. A system with $m$ unknowns, $s<m$ homogeneous integer equations of row norm at most $L$, has a nonzero solution bounded coordinatewise by the integer $B\ge1$ if $B^{m-s}\ge(2L+1)^s$. Compare the $(B+1)^m$ vectors in the integer box with at most $(2LB+1)^s$ outputs and subtract two of them.

For polynomials $A,B$ in two variables, the resultant eliminating the second variable has norm at most $\|A\|^{\deg_2 B}\|B\|^{\deg_2 A}$ by the Sylvester determinant. If nonzero, its nonzero integral roots have absolute value at most this bound, by removing initial powers of the variable and using the constant term. A root of multiplicity $v$ gives the same bound on its absolute value raised to $v$.

Set $U=X^2-4$, $V=Y^2-4$. Then $F(X)^2=G(U)$ where

$$
G(u)=u^2(u+4)(u+3)^2(u-5)^2
=u^7-42u^5-44u^4+465u^3+900u^2.
$$

Thus $A(U,V)=a^2G(V)-b^2G(U)=0$. Both $A$ and the original equation are irreducible over $\mathbb Q$ by their leading forms. Indeed $r$ and $r^2$ have a prime valuation prime to seven. The norm of a seventh root in its field shows that its degree is divisible by seven.

**Denominator estimate.** We give the parameters and proof of the truncated product argument [2, (45)–(47)]. Here $A$ has order two at the origin and $\|A\|\le1452(a^2+b^2)<2^{23}$. Take $N=300$, $s=81$. Seek $L(U,V)$ supported on

$$
0\le i,j<N,\qquad N-2\le i+j\le2N-s-7
$$

such that all coefficients of $AL$ inside $0\le i,j<N$ vanish. There are $41\,708$ unknowns and at most $41\,690$ equations, counting the lattice points for the output with $N\le i+j\le 2N-s$. The box bound gives a nonzero $L$ with coefficients bounded by $2^{60000}$. Since $\deg(AL)<2N$, write

$$
AL=V^N P-U^N Q,\qquad \deg P,\deg Q\le N-s,\qquad
\|P\|,\|Q\|\le2^{61000}.
$$

If $A$ divided $P$ it would divide $Q$ as well, forcing $L$ into the ideal $(U^N,V^N)$, impossible by its support. The resultant of $A,P$ is nonzero and of norm at most $2^{23N+7\cdot61000}$, so $P(U,V)\ne0$ at the point in question. With $g=\gcd(U,V)$, we have $(U/g)^N\mid P(U,V)$. Since $Y<2X$ by $F(2X)>2^7 F(X)$, $V<8U$. Hence

$$
g^{300}\ge U^{81}2^{-61000-900}>X^{159},
\qquad \operatorname{den}(V/U)<X^{1.47}. \tag{2}
$$

**Gap.** Put $\beta=r^{2/7}<4$. The function $J(u)=G(u)/u^7$ increases to one for $u>5$ because

$$
E(u)=uG'(u)/G(u)=2+u/(u+4)+2u/(u+3)+2u/(u-5)
$$

decreases strictly to seven, by differentiation. Since $J(U)>1-43/U^2$ here,

$$
0<\beta-V/U=\beta\left(1-(J(U)/J(V))^{1/7}\right)<100/X^4.
$$

The ratio $V/U$ increases strictly with $U$ on this branch, since its logarithmic derivative with respect to $U$ in logarithmic coordinates is $E(U)/E(V)-1>0$. Apply (2) to both pairs. The two distinct fractions are separated by at least $(XZ)^{-1.47}$ and both lie in an interval of length $100/X^4$. Thus $X^{2.53}<100Z^{1.47}$, proving $\lambda>1.7$.

## 2. Simultaneous expansion at infinity

Let $\alpha=r^{1/7}>1$. Write $Y=X B(t)$ and $T=Z B(s)$ for $t=X^{-2}$ and $s=Z^{-2}$. The analytic branch $B$ has $B(0)=\alpha$ and satisfies

$$
B^7-14tB^5+49t^2B^3-36t^3B=r(1-14t+49t^2-36t^3). \tag{3}
$$

For each conjugate of $\alpha$ the corresponding branch has modulus at most 3 on $|t|\le2^{-16}$. Indeed set $B=\alpha C$ using that conjugate. On $|C-1|=1/10$, $|C^7-1|\ge 0.7-(1.1^7-1-0.7)>0.45$. After division by $r$ the remaining terms have total modulus below $0.001$, so Rouché gives exactly one simple root in this disc. For the positive branch it gives the required real solution by strict increase of $F$ above 3.

For integers $d,e$ use all monomials

$$
X^{d-2u-b'}Y^{b'} Z^{e-2v-c}T^c,\qquad
0\le b',c\le6,\quad u,v\ge0 \tag{4}
$$

with nonnegative exponents. Dividing by $X^dZ^e$ gives $t^u s^v B(t)^{b'}B(s)^c$. A polynomial in this basis will have normalized expansion $\sum_{l,m\ge0} L_{lm}t^ls^m$.

For a single monomial and $n=l+m$, a coefficient has modulus at most $3^{12}2^{16n}$ under every embedding, by Cauchy's estimate. Each of its seven rational coordinates in $1,\alpha,\ldots,\alpha^6$ satisfies the same bound, by Fourier inversion at the seven conjugates and $\alpha>1$. Multiplication by

$$
D_n=7^{2n}(ab)^{n+2}
$$

clears denominators. In fact $7^{2j-1}[t^j]C$ for $j>0$ is an integral polynomial of degree at most $j$ in $\alpha^{-2}$. Compare terms in (3) after division by $r$. The unknown enters with coefficient 7. Other unshifted terms involve at least two positive indices, and terms shifted by $i>0$ cost at most $i$ additional powers of $\alpha^{-2}$. This proves the assertion by induction. Products then involve powers of $\alpha$ between $-2n$ and 12, which reduce by $\alpha^7=b/a$. Each cleared coordinate therefore has modulus at most $2^{28n+32}$.

## 3. Comparable logarithms, $1.7\le\lambda\le16$

Take the row of this table containing $\lambda$ in the closed interval $[L,H']$. The target coefficient has indices $(i,j)$.

| $L$ | $H'$ | $d$ | $e$ | $i$ | $j$ | rows |
|---:|---:|---:|---:|---:|---:|---:|
|1.7|1.9|11|3|3|3|189|
|1.9|2.1|12|4|11|0|294|
|2.1|2.5|10|3|4|2|168|
|2.5|3|10|4|3|3|245|
|3|4|11|4|6|2|266|
|4|5|15|3|6|2|273|
|5|6.5|15|3|11|1|273|
|6.5|8|19|2|10|1|238|
|8|11|23|2|12|1|294|
|11|13|21|2|11|1|266|
|13|16|23|2|12|1|294|

Form a matrix with columns (4) and seven rational coordinate rows for each coefficient $L_{lm}$ with

$$
l-i+\min\{L(m-j),H'(m-j)\}\le0. \tag{5}
$$

**Finite certificate.** For all 22 ratios and all eleven rows of the table the matrix has full row rank modulo 10007. The accompanying [verifier](seven.mjs) generates the table of ranks in [seven-output.txt](seven-output.txt). Run `node seven.mjs` without dependencies. It expands (3) in the seven-dimensional algebra $\mathbb F_{10007}[A]/(A^7-r)$. Only scalar pivots are inverted in elimination. No irreducibility over this finite field is required. In the recurrence the linear term in the next coefficient is $7A^6$, with inverse $A/(7r)$. The code rechecks the series by multiplication and substitution. Endpoints are integers in tenths. Integer intermediates are exact in binary64, since each convolution accumulates at most $7\cdot29$ products of magnitude at most $7\cdot10007^3$, and elimination accumulates at most 370 products of magnitude below $10007^2$ per entry, including the extension in §5. Pivot normalization costs at most $(370\cdot10007^2+10007)10007<2^{53}$. All divisors of the clearing factors are units modulo 10007.

In (5) we have $l+m\le28$, and also $i+\lambda j\le28$. There are at most 294 rows. Choose a nonsingular square minor after clearing rows by $D_{l+m}$. Its adjugate, applied to the coordinate vector of the target constant basis element multiplied by $D_{i+j}$, gives an integer polynomial $P$ with $L_{ij}$ a nonzero integer and every other selected coefficient zero. Indeed the target is precisely the determinant of the cleared minor. We have $\|P\|\le2^{500000}$ by the determinant bound since all entries and clearing factors are at most $2^{816}$.

For the target, $d-2i+(e-2j)\lambda\le-0.1$ by checking both endpoints. Outside (5), $l-i+\lambda(m-j)\ge0.1$ since both endpoint values are positive multiples of $0.1$. Thus after factoring out $X^{d-2i} Z^{e-2j}$ the absolute tail is at most

$$
2^{500000}3^{12}\left(
\sum_{n=0}^{28}(n+1)2^{16n}X^{-0.2}
+\sum_{n\ge29}(n+1)2^{16n} X^{-2(n-28)}
\right)<1/2.
$$

Here we used $l+\lambda m\ge n=l+m$. The target has modulus at least one and at most $2^{501000}$. Consequently $0<|P(X,Y,Z,T)|<1$, contradicting integrality.

## 4. Widely separated logarithms, $\lambda\ge16$

### 4.1. Construction with bounded coefficients

Write $D=\lfloor\lambda\rfloor\ge16$. Use $d=6D,e=3$ in (4), giving $N=6(21D-5)=126D-30$ monomials. Require $L_{lm}=0$ whenever

$$
m=0,\ldots,5,\qquad
2l<(10.6-2m)D+\max(3-2m,0). \tag{6}
$$

For every surviving coefficient this gives

$$
6D-2l+(3-2m)\lambda\le-1.6D. \tag{7}
$$

For $m\ge6$ the bound already holds with $l=0$. There are at most $M=7(16.8D+8)\le122D$ rational equations, by summing the six rounded lengths. Also $N-M\ge3D$. The selected indices have $l+m\le6D$. The cleared row norm is at most $N2^{168D+32}$. Thus the box count in §1 gives a nonzero integer polynomial $P$ with

$$
\|P\|\le 2^{8100D}.
$$

Indeed $2N+1\le 2^D$ and $122(169D+32)<3\cdot8000D$ here. The coordinate bound $2^{8000D}$ suffices.

Keep $Z,T$ fixed, and on the first curve define

$$
f(x)=P(x,xB(x^{-2}),Z,T).
$$

On $|x-X|=X/2$ we have

$$
|f(x)|\le 2^{9000D} X^{-1.6D}. \tag{8}
$$

To see this, each term of the expansion is bounded by

$$
\|P\|3^{12}2^{16(l+m)+6D+2l}X^{6D-2l} Z^{3-2m}.
$$

For $m=0,\ldots,5$ sum over $l$ starting at the first unforced index, with $l+m\le6D$ there. For $m\ge6$ start the double sum at $(0,6)$. The initial terms obey (7), with extra powers of two at most $2^{114D}$ apart from $\|P\|3^{12}$. The geometric ratios are at most $2^{18}/X^2$ and $2^{16}/Z^2$. This proves (8).

### 4.2. Integral derivatives

We need an integer independent of the two points. Put

$$
R_c(S)=\operatorname{Res}_u(cF'(u),cF(u)-S),\qquad
\Delta=|\operatorname{Res}_S(R_a,R_b)|.
$$

The critical values of $F$ are nonzero and their squares are conjugate over $\mathbb Q$. In fact $F'(u)=7u^6-70u^4+147u^2-36$, and the cubic in $u^2$ has no root modulo 19, hence is irreducible. The square $F(u)^2$ is a polynomial in $u^2$. No two nonzero conjugates can differ by a positive rational factor other than one, by iterating a Galois automorphism in a finite normal closure. Thus $\Delta\ne0$. In particular the affine curve is smooth. Its leading form gives seven distinct points at infinity, so its projective closure is smooth as well. A reducible plane curve over $\mathbb C$ would have intersecting components by Bézout, hence a singularity. This gives geometric irreducibility.

We have $\deg R_c\le6$ and $\|R_c\|\le(260c)^7(100c+1)^6$, so $\Delta<2^{3000}$. Set $A=aF'(Y)$ and $B_0=bF'(X)$. By the integral resultant identities, $\gcd(A,B_0)\mid\Delta$. Indeed at $S=aF(Y)=bF(X)$ the two resultants $R_a(S),R_b(S)$ are multiples of $A,B_0$ respectively, and $\Delta$ is an integral polynomial combination of them up to sign.

Let $p_j=[w^j]f(X+w)$. If $p_0,\ldots,p_{j-1}$ vanish then

$$
A^j\Delta^j p_j\in\mathbb Z. \tag{9}
$$

For $j=0$ this is integrality of $P$ at the two points. For $j>0$, implicit expansion using $x-X$ as local parameter gives $A^{2j-1}p_j\in\mathbb Z$. At order $j$ the new coefficient of the vertical coordinate is multiplied by $A$, and nonlinear terms with $s\ge2$ previous positive indices of sum $j$ have denominator dividing $A^{2j-s}$. This proves the assertion by induction and substitution into the integral polynomial. With the other parameter $y-Y$, the corresponding coefficient $q_j$ satisfies $B_0^{2j-1}q_j\in\mathbb Z$. At the first possibly nonzero order,

$$
p_j=q_j(B_0/A)^j.
$$

At each prime, if the valuation of $A$ is smaller or equal, use the first integrality bound and $v_p(\Delta)\ge v_p(A)$. Otherwise use the second bound and $v_p(\Delta)\ge v_p(B_0)$. This proves (9).

Cauchy's estimate on the circle in (8) gives $|p_j|\le(2/X)^j 2^{9000D}X^{-1.6D}$. Since $Y<2X$, $|A|<2^{20}X^6$. For $0\le j\le s_0=\lfloor5D/16\rfloor$ we obtain

$$
|A^j\Delta^jp_j|
\le 2^{9000D+3021j}X^{-1.6D+5j}
\le 2^{10000D}X^{-0.0375D}<1 .
$$

Inducting with (9) now gives $\operatorname{ord}_X f\ge s_0+1$.

### 4.3. A Wronskian prevents this multiplicity

The specialization $P(x,y,Z,T)$ is a nonzero polynomial in $x,y$. Indeed at least one coefficient in $x,y$ is a nonzero polynomial in the second pair of degree at most three, of norm at most $2^{8100D}$. It cannot vanish at $(Z,T)$ by §1, since its resultant with the second curve is nonzero and has norm at most $2^{13\cdot3+7\cdot8100D}<2^{56800D}<Z$. The specialization has $y$-degree at most six, so is nonzero on the first curve.

The six monomials in the second pair have coefficient functions on the first curve. Choose a basis $f_1,\ldots,f_q$ of their span over $\mathbb C$ from these coefficients, $1\le q\le6$. Form

$$
\delta=aF'(y)\partial_x+bF'(x)\partial_y,\qquad
W=\det(\delta^{i-1}f_j)_{1\le i,j\le q}.
$$

The derivation is tangent to the curve. The Wronskian is not identically zero there. For instance near a regular point where $aF'(y)\ne0$, $\delta$ is a nonvanishing analytic multiple of ordinary differentiation in $x$. Independent analytic germs admit a basis with distinct leading orders by elimination, whose ordinary Wronskian has nonzero leading coefficient by the Vandermonde determinant. Independence of the germs follows from irreducibility. Changing the derivation multiplies that determinant by a nonzero function.

Replace a column with the specialization $P(x,y,Z,T)$, choosing one with nonzero coordinate in its basis expansion. This multiplies $W$ by a nonzero constant. The new column and its first $q-1$ derivatives vanish to order at least

$$
s_0+1-(q-1)\ge \lfloor5D/16\rfloor-4\ge D/25
$$

at the first point, using $D\ge16$ (check $16,17,18$ directly). Thus the original $W$ has at least this order there.

Each application of $\delta$ increases total degree by at most five and multiplies the coefficient norm by at most $2^{19}D$ in the first five applications, using $\|F'\|=260$. In particular

$$
\deg W\le36D+75\le41D,\qquad
\|W\|\le6!\,2^{6\cdot8100D}(2^{19}D)^{15}<2^{50000D}.
$$

The resultant in $y$ of $W$ with the first curve is nonzero. Its norm is at most $2^{13\cdot41D+7\cdot50000D}<2^{360000D}$. By the polynomial resultant identity, substitution of the analytic branch makes the resultant a multiple of the restricted $W$, so it has a root at $X$ of multiplicity at least $D/25$. After removing initial zero coefficients its nonzero integral constant term therefore has absolute value at least $X^{D/25}\ge2^{4000000D}$, a contradiction.

This establishes the individual bound on each curve.

## 5. The ratios 2 and 4 cannot both occur above the threshold

Suppose there were points on both, ordered with $X\le Z$ and with $X$ above the threshold in (1). The fields at infinity agree. Put $\gamma=2^{1/7}$, take $q=1$ or $2$ according to the order, and use the analytic series of (3) for the two ratios $2^q$ and $2^{3-q}$ with constant terms $\gamma^q,\gamma^{3-q}$, respectively. All coefficients are taken in the common basis $1,\gamma,\ldots,\gamma^6$.

Here $\lambda\ge1$ and we do not use §1's gap. The coefficient argument of §2 works for both series. Before reduction, powers of $\gamma$ in the product at total index $n$ are between $-4n$ and 24. A common clearing factor is $7^{2n}2^{n+4}$, which preserves the bound $2^{28n+32}$. All seven simultaneous conjugates satisfy the same analytic estimates.

For $1\le\lambda\le16$, repeat §3 in **both** orders with an extra first row

| $L$ | $H'$ | $d$ | $e$ | $i$ | $j$ | rows |
|---:|---:|---:|---:|---:|---:|---:|
|1|1.7|8|6|5|3|336|

The verifier checks full row rank in these $2\cdot12$ additional cases in $\mathbb F_{10007}[A]/(A^7-2)$, using constant terms $A^q,A^{3-q}$. For a branch starting at $A^q$ the inverse derivative is $A^q/(7\cdot 2^q)$. The extra row has 368 columns, $l+m\le10$ in (5), and target weight $-2$. Even with 336 rows the bound $2^{500000}$ on the polynomial norm holds by the same minor estimate. This proves the contradiction throughout this range.

For $\lambda\ge16$, apply (6) to the product of the two different series. The number of rational conditions per index remains seven, so (7) and (8) hold with the same constants. In §4.2 use the first curve for the critical values, the integral derivatives and the tangent derivation. In §4.3 the specialization at $Z,T$ is nonzero by the resultant with the **second** curve, since its equation still has degree seven, norm below $2^{13}$ and irreducible leading form. The Wronskian and its resultant concern only the first curve. This completes the proof, giving $20+1=21$ for the application.

## Dependencies and limitations

1. T. Julsgaard, [Erdős's least common multiple problem for block lengths five and six](https://github.com/T-Julsgaard/Erdos677/blob/master/src/paper/julsgaard-erdos677.tex), section on length seven. The reported exhaustive exclusion through $n=2^{134217728}$ suffices for the application below the threshold.
2. E. Cheung Wang, [Equal LCMs of disjoint blocks](https://github.com/Ethan-prog-netizen/erdos-677-partial-results-2026-12/blob/main/ep677/Erdos_677_Partial_Results.tex), §§5–6 and Theorems G and H. Theorem G reports an alternative exclusion through $n=2^{176000000}$ at length seven.
3. The rank checks concern only the interpolation in §3. They do not verify either previously reported exhaustive exclusion. This is an AI-assisted research draft for external review. No formal certification or priority claim is made.

The remaining problem is to rule out the first large point for each ratio. Both parts of the auxiliary argument require a second point. Even an arbitrarily sharp count of pairs of distinct large solutions would leave this obstacle.
