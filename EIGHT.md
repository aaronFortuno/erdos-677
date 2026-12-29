# Eight by completing the fourth group

**Erdős 677 · Length seven · Research note for review · 29 December 2026**

**Update.** [FOUR-CHAINS.md](FOUR-CHAINS.md) investigates the proposed four-point construction in §6. [FOUR-JETS.md](FOUR-JETS.md) analyses its first partial layer for unequal degrees. [FOUR-AFFINE.md](FOUR-AFFINE.md) gives a stronger bound on shorter intervals with a different four-point method.

## Statement

Let $M(n,7)=\operatorname{lcm}(n+1,\ldots,n+7)$. For real $N\ge2^{10^8}$ there are **at most eight** integer pairs $0\le n$, $m\ge n+7$, $M(n,7)=M(m,7)$ with first centre $X=n+4$ in

$$
[N,N+N^{41/100}]. \tag{1}
$$

There is no upper restriction on $Y=m+4$. We also obtain eight **in total** on either family of unions from [ELEVEN.md](ELEVEN.md). Precisely, choose

$$
(w,R)=(2/5,10000000)\quad\text{or}\quad (3/8,3000000),
$$

and a positive integer $D$ coprime to $Q=12617=11\cdot31\cdot37$, with $2D\le N^{1/R}$. The allowed set of first centres is

$$
\bigcup_{\substack{D\le d<2D,\ d\in\mathbb Z\\d^2\equiv D^2\bmod Q}}
\left[\frac dD N,\frac dD N+N^w\right]. \tag{2}
$$

This includes the three intervals for $D=345$ at width $N^{2/5}$ and the 3,200,001 intervals for $D=5046800001$ at width $N^{3/8}$ in the previous note. The wider estimate (1) is for one interval. No finite exclusion below the cutoff is needed. The unrestricted problem is still open.

## 1. Completing the count

Set $F(x)=x(x^2-1)(x^2-4)(x^2-9)$. The large-point result in [SEVEN.md](SEVEN.md) assigns each collision a label $r$ with $F(Y)=rF(X)$. At these heights each label occurs at most once, and 2 and 4 can together occur at most once. Write $*$ for the one used, choosing either if neither occurs. We recall the partition from [ELEVEN.md, §1](ELEVEN.md).

| Group | Labels | Number of three-element subsets |
|---|---|---:|
| I | $5/4,5/2,5,10,20$ | 10 |
| II | $15/4,15/2,15,30,60$ | 10 |
| III | $5/3,10/3,20/3,6/5,12/5$ | 10 |
| IV | $3/2,3,6,4/3,12,*$ | 20 |

The earlier certificates exclude all triples in each of I–III. In IV they exclude the two triples $\{3/2,3,6\}$ and $\{4/3,12,*\}$ and all six triples consisting of two members of the first triple with either $4/3$ or 12. Section 4 checks their applicability also at width (1). Twelve triples remain for each choice of $*$, three common to both choices. Here are all 21 cases, in the order of [eight-data.mjs](eight-data.mjs).

| Case | Ratios in order | Case | Ratios in order | Case | Ratios in order |
|---:|---|---:|---|---:|---|
| 1 | $3/2,2,3$ | 8 | $3/2,4/3,12$ | 15 | $6,2,4/3$ |
| 2 | $3,2,6$ | 9 | $3,4/3,12$ | 16 | $3/2,4,3$ |
| 3 | $6,2,12$ | 10 | $6,4/3,12$ | 17 | $3/2,4,4/3$ |
| 4 | $3/2,4/3,2$ | 11 | $3/2,2,6$ | 18 | $3/2,4,12$ |
| 5 | $3/2,4,6$ | 12 | $3/2,2,12$ | 19 | $3,4,6$ |
| 6 | $3,4/3,4$ | 13 | $3,2,4/3$ | 20 | $6,4,4/3$ |
| 7 | $3,4,12$ | 14 | $3,2,12$ | 21 | $6,4,12$ |

The first seven have the form $(r,s,rs)$. Once all the listed triples are excluded, **each group contributes at most two labels**. This proves both bounds by addition.

## 2. Two maps and their ranks

For each case let $\alpha,\beta,\gamma$ be the positive seventh roots of its three ratios. The first two valuation vectors at 2 and 3 are independent modulo seven. The file of data lists $a,b,m,l$ with $\gamma=(m/l)\alpha^a\beta^b$, checked by valuations. The 49 elements $\alpha^i\beta^j$, $0\le i,j\le6$, form a rational basis by [TRIPLES.md, §5](TRIPLES.md). The change to prime-radical coordinates is a permutation with diagonal scalings by powers of 2 and 3, units at the certifying primes. In cases 1–7 we have $\gamma=\alpha\beta$, so $(\alpha,\gamma)$ and $(\beta,\gamma)$ give bases in the same way.

Use the construction of [ELEVEN.md, §2](ELEVEN.md). For degrees $d_i$ the monomials of $P$ are products over the three pairs of

$$
x_i^{d_i-2u_i-e_i}y_i^{e_i},\quad 0\le e_i\le6,\quad u_i\ge0,\quad 2u_i+e_i\le d_i.
$$

Put $t_i=x_i^{-2}$, $S=t_1/t_3$, $T'=t_2/t_3$. Substitute $y_i=x_i B_i(t_i)$ on the positive branch at infinity of the corresponding equation. Write

$$
\frac{P}{\prod_i x_i^{d_i}}=\sum_{n\ge0} t_3^n H_n(S,T'),\qquad
H_n=\sum_{\ell+m+k=n} L_{\ell m k} S^\ell (T')^m.
$$

Every complete layer uses the 49 coordinates of each $L_{\ell m k}$ subject to the omissions below. A partial layer uses all 49 coordinates of every Taylor coefficient at $(1,1)$ up to the indicated total order. We take $L=(1+\sum d_i)/2$ as final layer.

| Cases | Degrees | Complete through | Partial orders | Conditions retained | Monomials |
|---|---|---:|---|---:|---:|
| 1–7 | $(10,9,10)$ | 11 | $9,5,2,0$ | 21,856 | 23,400 |
| 8–21 | $(9,9,9)$ | 10 | $8,5,1,0$ | 17,444 | 17,576 |

For cases 8–21 there are no omissions. For cases 1–7 the count is

$$
49\left(\binom{14}3+55+21+6+1\right)-47=21856,\qquad
30\cdot26\cdot30=23400.
$$

The rank assertion is full row rank for each retained matrix, tested by exact modular elimination of its transpose as detailed in §5. We next prove why these systems suffice over the rationals.

## 3. Recovering the 47 omitted coordinates for every product case

Consider $(r,s,rs)$ with $r,s>1$ and the basis assumptions above. This adapts the two chains in [DIAGONAL.md, §2](DIAGONAL.md) to different degrees and general factors. In particular the third exceptional coordinate is changed. We only need to recover the omitted entries when all the retained complete-layer coefficients vanish.

### The two restrictions

Use the following polynomials, reduced in $y,z$ to exponents at most six by the displayed monic equations.

$$
\begin{aligned}
A(x,y,z)&=P((x,y),(y,z),(x,z)), & F(y)&=rF(x), & F(z)&=rsF(x),\\
B(x,y,z)&=P((y,z),(x,y),(x,z)), & F(y)&=sF(x), & F(z)&=rsF(x).
\end{aligned}
$$

Reduction preserves values on the respective curves, does not increase total degree and preserves odd total parity. Both curves give the original three equations. Suppose inductively that all layers before $n$ vanish. The degrees of $A,B$ are at most $d=29-2n$ and their parts of degree $d$ evaluated at $(1,\alpha,\gamma)$ and $(1,\beta,\gamma)$ are respectively

$$
\alpha^9 H_n(1,\alpha^{-2}),\qquad \beta^{10}H_n(\beta^{-2},1).
$$

Indeed the two positive branches at infinity give these coefficients of $x^d$ and no higher powers. A nonzero highest part of either reduced polynomial cannot vanish on its limiting direction because the powers of $y,z$ give distinct basis elements and the power of $x$ is determined by the degree.

Write $[a,b]$ for the scalar coordinate of $L_{\ell m k}$ at $\alpha^a\beta^b$. Its two contributions have multipliers

$$
\alpha^{a+9-2m-b}\gamma^b,\qquad
\beta^{b+10-2\ell-a}\gamma^a. \tag{3}
$$

Reduce the first exponent in each expression modulo seven, retaining the rational factor. No basis index $(i,j)$ with $i+j>d$ can occur in either leading part. For every such index with $0\le i,j\le6$, omit one coordinate per restriction as follows, using residues from 0 to 6 and $k=n-\ell-m$.

- For $A$ take $m=0$, $b=j$, $a\equiv i-9+b$, $\ell\equiv4(b+10-a)\pmod7$.
- For $B$ take $\ell=0$, $a=j$, $b\equiv i-10+a$, $m\equiv4(a+9-b)\pmod7$.

Each chosen coordinate contributes to its forbidden index with nonzero multiplier and has first residue zero on the opposite restriction. Thus it contributes only to a permitted index there. These choices give 2, 12 and 30 omissions at $n=9,10,11$, respectively. The three further omissions below affect permitted indices only. Hence each of these 44 coordinates must vanish when its layer is reached.

### Three more coordinates at degree seven

At $n=11$ also omit the following entries.

| Value | $\ell$ | $m$ | $k$ | $a$ | $b$ |
|---|---:|---:|---:|---:|---:|
| $U$ | 0 | 2 | 9 | 1 | 6 |
| $V$ | 0 | 2 | 9 | 1 | 5 |
| $W$ | 6 | 0 | 5 | 6 | 1 |

Under the zero conditions, (3) gives exactly

$$
A_7=Uxz^6+Vxyz^5+r^2 W x^6z,\qquad
B_7=s^2 Ux^5yz+s^2 Vx^6z+s^{-1}W xz^6. \tag{4}
$$

Subscripts denote homogeneous parts. For $W$ the two exponents before reduction are 14 and $-7$. Their unequal scaling is important below.

The roots of $F$ are $0,\pm1,\pm2,\pm3$. At each such $x$, $A(x,0,0)=0$ because the second pair is $(0,0)$ and has odd degree parity. There is no $x^7$ term in (4), so $A(x,0,0)$ vanishes identically. Likewise $B(0,0,z)$ vanishes at all seven roots and has degree at most six in $z$. Hence

$$
A_1=a_y y+a_z z,\qquad B_1=b_x x+b_y y.
$$

For signs $\sigma,\tau\in\{-1,1\}$ form

$$
R_{\sigma\tau}(x)=A(x,\sigma x,\tau x)-\sigma B(x,\sigma\tau x,\tau x).
$$

At any root of $F$ both reductions preserve values. The first pair in $B$ is $\sigma\tau$ times the first pair in $A$, the second pair is $\sigma$ times the second, and the third is identical. Their parities are even, odd, even. Thus $R_{\sigma\tau}$ vanishes at all seven roots, and since its degree is at most seven it is a scalar multiple of $F$. Its degree-seven and linear coefficients are respectively

$$
(1-s^2)(U+V\sigma\tau)+W(r^2\tau-s^{-1}\sigma),\qquad
\sigma(a_y-b_x)+\tau(a_z-b_y).
$$

The latter is $-36$ times the former. Independence of $1,\sigma,\tau,\sigma\tau$ as functions of the signs and $s>1$ give

$$
U=V=0,\qquad a_y-b_x=36s^{-1}W,\quad a_z-b_y=-36r^2 W.
$$

Finally $F'(0)=-36\ne0$, so the local branches through the origin have $(y',z')=(r,rs)$ for $A$ and $(s,rs)$ for $B$. In the original polynomial only a differential in the second pair can contribute there by parity. Its directions are $(r,rs)$ and $(1,s)$, proportional with factor $r$. Differentiation along the two branches gives

$$
r a_y+rs a_z=r(b_x+s b_y),\qquad
36(s^{-1}-sr^2)W=0.
$$

As $rs>1$, this forces $W=0$. This completes the induction. The proof uses the actual equations over the rationals and does not infer a rational dependence from a deficient modular rank.

## 4. Widths, moving the centre and nonvanishing

Suppose a triple occurs. Set $T=\min_i X_i$ and $H=\log_2 T\ge10^8$. In (1) use $d_i'=D=1$ and $w=41/100$. In (2) let $d_i'$ be the three starting indices. Write $\delta=1-w$. As in [ELEVEN.md, §3](ELEVEN.md), all $X_i$ lie in $[N,2N]$ and

$$
(S_0,T'_0)=((d'_3/d'_1)^2,(d'_3/d'_2)^2),\qquad
\epsilon=\max(|S-S_0|,|T'-T'_0|)\le32T^{-\delta}.
$$

Translate only the partial-layer Taylor coefficients to $(S_0,T'_0)$. Both coordinates reduce to 1 at each of 11, 31 and 37. Their reduced denominators $v,z$ are units there and at most $(2D)^2$. Thus the modular certificates still apply. The induction of §3 depends only on complete layers.

### Heights for the new product cases

Use the prime-radical basis for determinant bounds. The choice of a subset of coordinates in §3 is preserved by the diagonal scaling and permutation of §2. For each layer use the conservative denominator from [COVER.md, §3](COVER.md),

$$
D_n=7^{2n}60^{\lceil(2n+18)/7\rceil}.
$$

Indeed after multiplication by $7^{2n}$ only integral combinations of products of ratio radicals of exponents $e_i-2k_i$ remain, with $\sum k_i\le n$. Reduction in the prime radicals costs at most the indicated power of 60. All clearing factors are units at the primes in question.

Let $h_n=n$ for $0\le n\le11$ and $h_n=9,5,2,0$ for the last four layers. For an upper bound count all rows before omissions. Put

$$
q_n=49\binom{h_n+2}2,\qquad
b_n=7n+18+\operatorname{bits}(D_n)+25\,\mathbf1_{n\ge12},
$$

where $\operatorname{bits}(a)=1+\lfloor\log_2 a\rfloor$. The Cauchy and Fourier bounds of [COVER.md, §3](COVER.md) give $2^{7n+18}$ per monomial coordinate, since $|B_i|\le2$ on the circle of radius $1/128$ under every embedding. For a partial layer $136\cdot2^{15}<2^{25}$ bounds the Taylor sum before the centre powers. The centre powers and extra clearing factor $(vz)^n$ together cost at most $(4vz)^n\le 2^{2n}T^{4n/R}$ in (2). In (1) both cost exactly one. Hadamard's inequality gives

$$
16+\sum q_n(b_n+8)=3894144,\qquad J=\sum_{n=12}^{15}nq_n=50568.
$$

Here $\sqrt{21856}<2^8$. As in [ELEVEN.md, §3](ELEVEN.md), choose a nonsingular cleared maximal minor with determinant $M_*\ne0$. Use its adjugate to prescribe any one partial-layer coefficient in the constant field coordinate as $M_*$ and every other retained coordinate as zero. The right side in the selected row before applying the adjugate is the row clearing factor, so its replacement column satisfies the same bounds. The first 16 bits absorb the passage from one determinant to the sum of absolute coefficients. The integer polynomial and determinant satisfy $\max(\|P\|_1,|M_*|)\le U$ with

$$
U=2^{3894144}\ \text{in (1)},\qquad
U=2^{3894144+2J}T^{4J/R}\ \text{in (2)}.
$$

### All cases

For the ordinary degree-nine matrices, including cases 8–21, use [ELEVEN.md, §3](ELEVEN.md) with its sharper denominator and column estimates. For degrees 11 and 13 use §4 of that note. These bounds apply directly to (2). For (1) the Taylor centre is exactly $(1,1)$, so all additional translation factors are one. In particular the degree-nine bound becomes $U=2^{1503156}$.

To check the evaluation, write $g_i=\gcd(X_i,Y_i)>X_i^{71/500}$ by [ELEVEN.md, §3](ELEVEN.md). Let $G$ be the product of the $g_i$ for **odd** $d_i$ only. For the mixed degrees this means $G=g_2$. Each monomial is divisible on evaluation by $G>T^\eta$, where $\eta=71/500$ in the mixed case and $213/500$ otherwise. As before put

$$
W_0=\max_{n\ \mathrm{partial}}X_3^{2(L-n)}\epsilon^{h_n},\qquad \epsilon^0=1.
$$

For a maximizing layer prescribe the pure power of order $h_n$ in a largest deviation, taking the final constant when $\epsilon=0$. All complete layers vanish by construction and §3. The bound from [COVER.md, §§4,6](COVER.md) gives

$$
P(X_i,Y_i)=\frac{\prod_i X_i^{d_i}}{X_3^{2L}}(M_*Z+E),\quad |Z|=W_0,\quad
|E|\le2^{500}U W_0(\epsilon+T^{-2}).
$$

Indeed all other partial terms have at least one further power of the deviation. Each layer costs at most $U\binom{n+2}2 2^{10n+18}$ after extracting $W_0\epsilon$. For $n>L$ sum $U\binom{n+2}2 2^{9n+18} T^{2L-2n}$, at most $2^{300}U T^{-2}$ since $L\le20$.

The table gives a number $c$ in each case such that $\log_2(2^{1000}U)/H<c$ and

$$
\max_{n\ \mathrm{partial}}\big(2(L-n)-1-\eta-\delta h_n\big)\le-c.
$$

| Degrees | Partial orders | (1) | (2), $w=2/5$ | (2), $w=3/8$ |
|---|---|---:|---:|---:|
| $(10,9,10)$ | $9,5,2,0$ | 0.092 | 0.142 | 0.142 |
| $(9,9,9)$ | $8,5,1,0$ | 0.016 | 0.026 | 0.051 |
| $(11,11,11)$ | $8,2,0$ | 0.5 | 0.5 | 0.5 |
| $(13,13,13)$ | $15,5,0$ | 0.5 | 0.5 | 0.5 |

The height check is hardest at $H=10^8$. For the mixed degrees even the larger translation cost at $R=3000000$ gives $3894144+2J+4J\cdot10^8/R+1000=10738680<0.142\cdot10^8$. In (1) the tight degree-nine comparison is $1503156+1000<0.016\cdot10^8$. All entries are checked with integers in [eight.mjs](eight.mjs).

Since $c\le\delta$, the error is less than $W_0/2$ and the evaluated integer is nonzero. Finally $\sum d_i-2L=-1$ and $X_i\le2T$, giving

$$
1\le\frac{|P|}{G}\le2^{1000}U\max_{n\ \mathrm{partial}}
T^{2(L-n)-1-\eta-\delta h_n}<1.
$$

This contradiction excludes the triple. With the ranks of §5, the count of §1 follows.

## 5. Reproduction and safeguards

All 21 runs succeeded modulo 31. Cases 1–7 have rank 21,856 each and cases 8–21 have rank 17,444 each. A full-rank minor modulo 31 gives a nonzero minor over the rationals. The computations with radicals use formal basis coordinates, without assuming the residue algebra is a field.

```sh
node cover.mjs
node eleven.mjs
node eight.mjs
node remaining.mjs
pwsh -NoProfile -File ./VerifyEight.ps1 -PrimeMode 31
```

Use a fresh 64-bit PowerShell 7.6 process with Node.js available. In a fresh session use `./VerifyEight.ps1 -Case (1..7) -PrimeMode 31` to run just the product cases. The default without a prime tries 31 first and retries failed cases at 37. The earlier ranks can be reproduced as in [ELEVEN.md, §6](ELEVEN.md) and its references.

[VerifyEight.ps1](VerifyEight.ps1) reads the ordered cases through [eight-samples.mjs](eight-samples.mjs) and compiles [DiagonalRank.cs](DiagonalRank.cs) with [CoverRank.cs](CoverRank.cs). The code stores the transpose using 21,856 or 17,456 bytes per row including padding. This takes at most 512 MB per matrix plus working storage. Each panel of up to 384 columns is checked by exact finite-field elimination. In the mixed case the index within a complete layer is

$$
49\big(\ell(2n+3-\ell)/2+m\big)+7a+b.
$$

Thus the last three omissions have offsets 111, 110 and 2,836. [triple-series.mjs](triple-series.mjs) independently identifies omissions by residues in both chain images and computes 16 sample row checksums per matrix via prime valuations. [eight.mjs](eight.mjs) checks the omitted coordinates, rational powers in (4), height estimates and sample generation. **Rank requires the full eliminations.**

For either supported prime, using 36 as the largest possible field residue, the branch convolution, three-factor sum, Taylor accumulation and panel update are bounded respectively by $16\cdot7\cdot36^3$, $7\cdot36^4$, $136\cdot36^3$ and $384\cdot36^2+36$. These fit signed 32-bit integers. The packed pair sum is at most $2\cdot36^2<32767$. As in [COVER.md, §5](COVER.md), the ratio reduction exponents are at least $-18$, so the residue offset of 21 suffices.

## 6. What remains if eight occur?

**A consequence for four labels.** If eight collisions occur in (1) or (2), four of their ratios, in some order, satisfy

$$
r_1r_2=r_3r_4\qquad\text{or}\qquad r_1r_2r_3=r_4, \tag{5}
$$

and every three of these four valuation vectors at 2, 3 and 5 are independent modulo seven. This is a necessary condition, not an exclusion.

Here is a finite proof, reproduced by [remaining.mjs](remaining.mjs). For each choice of $*$ start with the 59 excluded triples of [ELEVEN.md, §5](ELEVEN.md) and add the twelve applicable triples from §1. The proof of eight used only 50 of these 71. The remaining cross-group exclusions matter for (5). With only the 50 internal exclusions, 152 out of the 15,000 choices of two labels per group in each variant have no qualifying identity. Each of the 1,981 previous nine-element sets contains exactly one new triple, because it must have two labels in each of I–III and three in IV. The numbers eliminated by product cases are 667 for $*=2$ and 485 for $*=4$. The other cases account for the rest.

Enumerate subsets in increasing label order, stopping a branch as soon as it contains a forbidden triple or cannot reach the best size already found. For each four-element subset of the 21 available labels, discard it if any of its four triple determinants is zero modulo seven. For the others enumerate partitions into two nonempty parts by placing the last label in the second part and choosing a nonempty subset of the first three for the first part. Equality of the two sums of valuation vectors **over the integers** is exactly (5). Check containment of the resulting four-element sets in the surviving eight-element sets.

| $*$ | Surviving sets of eight | With no identity of type $2+2$ passing the determinant test | With no identity of either type passing the test |
|---|---:|---:|---:|
| 2 | 3,037 | 155 | 0 |
| 4 | 3,037 | 178 | 0 |

Counts are per choice of $*$ and must not be added, since a set omitting the special label is counted twice. For (1), the separate exclusion of $(3,5,15)$ from [DIAGONAL.md](DIAGONAL.md) further reduces the count to 2,951 per variant. We have kept the common filter for (1) and (2) in the table. One example passing this particular 71-triple filter is

$$
\{5/4,15/4,5/2,3,6/5,4/3,20/3,60\}.
$$

Its only qualifying four-element subset for the **exact** identities in (5) gives $(5/4)(5/2)(6/5)=15/4$. This suggests a first test of the second type. No realization by integer pairs is claimed.

**Barrier for the current method.** Even hypothetically excluding every one of the 152 triples with zero determinant modulo seven would still leave nine eight-element sets per choice of $*$. For example, all 56 triple determinants in

$$
\{5/4,15/4,5/2,6,6/5,12,20/3,60\}
$$

are nonzero modulo seven. More exclusions of the same kind cannot alone prove seven. Each of the nine sets contains a qualifying identity of the first type in (5).

**Exploratory dimension check.** For a quadruple as in (5) the radical field has degree 343. A direct attempt with four equal odd degrees $d$, final layer $2d$ and a target exponent margin of $0.016$ in (1) would take orders

$$
h_n=\min\left(n,\left\lceil\frac{2(2d-n)-0.568+0.016}{0.59}\right\rceil\right),\quad 0\le n\le2d.
$$

Here $0.568=4\cdot71/500$. This is a trial choice for counting rows, with complete layers when $h_n=n$. Counting every coordinate before any dependencies gives $343\sum_n\binom{h_n+3}3$ conditions. At $d=9$ there are 1,142,533 conditions on 456,976 monomials. Among positive odd degrees the first raw count with at least as many monomials as conditions is $d=33$, with 144,345,033 conditions on 146,410,000 monomials. Even one byte per entry would take over 21 petabytes in dense storage. These counts establish neither rank nor a viable height bound. A useful next test is to exploit the special product relation to reduce the equations before building a matrix.
