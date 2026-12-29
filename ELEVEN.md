# Four groups of ratios at length seven

**Erdős 677 · Research note for review · 29 December 2026**

**Update.** [EIGHT.md](EIGHT.md) completes the plan in §5, lowers the bound to eight on the unions below and gives eight on a single interval of width $N^{41/100}$.

## Result

Write $M(n,7)=\operatorname{lcm}(n+1,\ldots,n+7)$. For real $N\ge2^{10^8}$ there are **at most nine** integer pairs $0\le n$, $m\ge n+7$, $M(n,7)=M(m,7)$ with first centre $X=n+4$ in

$$
[N,N+N^{2/5}].
$$

More generally let $(w,R)$ be either $(2/5,10000000)$ or $(3/8,3000000)$. Take any positive integer $D$ coprime to $Q=12617=11\cdot31\cdot37$, with $2D\le N^{1/R}$. The bound of nine applies **in total** on

$$
\bigcup_{\substack{D\le d<2D,\ d\in\mathbb Z\\d^2\equiv D^2\bmod Q}}
\left[\frac dD N,\frac dD N+N^w\right]. \tag{1}
$$

There is no interval restriction on $Y=m+4$. The single interval follows from $D=1$. At the initial cutoff, $D=345$ gives $d=345,469,678$ at width $N^{2/5}$. For width $N^{3/8}$ take $D=400000Q+1=5046800001$. Here $(2D)^3<2^{100}$. There are **3,200,001** disjoint intervals since there are eight roots per period by the Chinese remainder theorem, followed by one extra root, and $N/D>N^w$.

This strengthens the local bound of 12 at width $N^{3/8}$ from [COVER.md](COVER.md), including its admissible unions. There is no assertion of existence or a new global bound. We use only the large-centre results of [SEVEN.md](SEVEN.md) and no finite exclusion below the cutoff.

## 1. Which triples suffice?

Put $F(X)=X(X^2-1)(X^2-4)(X^2-9)$. By [SEVEN.md](SEVEN.md) each pair gives $F(Y)=r F(X)$ for one of 22 ratios, each usable at most once at these heights. At most one of 2 and 4 can occur. Write $*$ for that choice and allow either if both are absent.

Below, $K(c)$ means the triple $(c,2c,4c)$ of [KERNEL.md](KERNEL.md), $C_i$ denotes case $i$ of [COVER.md](COVER.md), and $E_i$ denotes row $i$ (one-based) of [eleven-data.mjs](eleven-data.mjs). To forbid a triple is to exclude the simultaneous presence of its three points in (1). Sections 2–4 justify all the prohibitions used here, including the older ones at the new widths and heights.

| Group of labels | Earlier triples | Additional indices $i$ |
|---|---|---|
| $5/4,5/2,5,10,20$ | $K(5/4), C_8,C_9$ | 2, 5, 23, 24, 28, 32, 39 |
| $15/4,15/2,15,30,60$ | $K(15/2),K(15),C_6$ | 25, 27, 29, 30, 31, 33, 34 |
| $5/3,10/3,20/3,6/5,12/5$ | $K(5/3),C_3,C_7,C_{15}$ | 14, 35, 36, 37, 38, 40 |
| $3/2,3,6,4/3,12,*$ | $K(3/2),C_{12},C_{14},C_4$ (for 2) or $K(3/2),C_{12},C_{14},C_5$ (for 4) | 7, 8, 11, 13 |

In each of the first three groups all ten three-element subsets are forbidden. This gives at most two labels per group. Split the fourth group into $A=\{3/2,3,6\}$ and $B=\{4/3,12,*\}$. Each is a forbidden triple. If two labels from $A$ occur, each of $4/3$ and 12 is excluded by a triple with this pair, so only $*$ remains available in $B$. Otherwise we have at most one from $A$ and two from $B$. Thus the total is at most $2+2+2+3=9$. For each choice of $*$ this argument uses only **38 triples** (39 distinct triples across both choices).

## 2. Finite ranks

For each new row let $\alpha,\beta,\gamma$ be the positive seventh roots of its three ratios. The file [eleven-data.mjs](eleven-data.mjs) specifies the three fractions followed by $a,b,m,l$ with $\gamma=(m/l)\alpha^a\beta^b$. Equalities are checked by prime valuations. The first two valuation vectors are independent modulo seven in every row, checked by enumerating their 49 combinations. Thus the rational basis and its invertible change to prime-radical coordinates follow as in [COVER.md, §2](COVER.md).

Use the degree-nine matrix of [COVER.md, §6](COVER.md) in each case. Its columns are products, one factor $x^{9-2u-e}y^e$ per pair, $0\le e\le6$, $u\ge0$, $2u+e\le9$. After dividing by $\prod x_i^9$, put $t_i=x_i^{-2}$ and $y_i=x_i B_i(t_i)$ on the branch at infinity of the corresponding ratio. Write the expansion as $\sum t_3^n H_n(s,t)$ with $(s,t)=(t_1/t_3,t_2/t_3)$. Use every monomial coefficient of $H_n$ through $n=10$ and Taylor coefficients at $(1,1)$ up to total orders $8,5,1,0$ for $n=11,12,13,14$, respectively. All 49 coordinates are retained. The dimensions are

$$
49\left(\binom{13}3+45+21+3+1\right)=17444
\quad\text{rows on}\quad 26^3=17576\text{ columns}.
$$

| New cases | Prime | Computed rank of each matrix |
|---|---:|---:|
| 1–14 | 31 | 17,444 |
| 15–25 and 27–40 | 37 | 17,444 |

These are complete modular eliminations. Case 26, $(6/5,6,30)$, is **unused**. At 37 the panel starting at zero-based offset 5,760 had 382 pivots out of 384. At 31 the panel starting at 1,536 had 377. Neither failure proves a loss over the rationals. No rank or exclusion for case 26 is needed.

## 3. Height savings

**Common divisors.** For every ratio in use and $Y>X\ge2^{10^8}$ satisfying the equation, we claim

$$
g=\gcd(X,Y)>X^{71/500}. \tag{2}
$$

Apply [KERNEL.md, §1](KERNEL.md) with $N_0=4999$ and $s_0=710$. For $r=b/a$ in lowest terms, $A=aF(y)-bF(x)$ still has norm below $2^{13}$ and irreducible leading form. Write $\tau(k)=k(k+1)/2$. The support of the multiplier $L$ in that argument has $\tau(N_0)-\tau(s_0+5)=12241530$ positions and at most $\tau(N_0-1)-\tau(s_0-2)=12241515$ equations. As $15\cdot14000000>16\cdot12241515$, the same pigeonhole argument gives nonzero $L$ with coefficients of modulus at most $2^{14000000}$. In $AL=y^{N_0}P_0-x^{N_0}Q_0$, the two norms are at most $2^{14000100}$ and degrees at most $N_0-s_0$. As there, $A\nmid P_0$ by the support of $L$, and the nonzero resultant has norm at most $2^{13N_0+7\cdot14000100}=2^{98065687}$. Hence $P_0(X,Y)\ne0$. Now $(X/g)^{N_0}\mid P_0(X,Y)$ and $Y<2X$, so

$$
g^{4999}\ge X^{710}2^{-14000100-4999}>X^{4999\cdot71/500}.
$$

The last step uses $710-4999\cdot71/500=71/500$.

**Denominators at seven.** For degree nine we need only terms through $n=14$. Write $C=B/\alpha$ for one branch with $U=\alpha^{-2}$. Then $C(0)=1$ and

$$
C^7-14UtC^5+49U^2t^2C^3-36U^3t^3C=1-14t+49t^2-36t^3.
$$

By induction $[t^n]C$ is a polynomial in $U$ of degree at most $n$ whose coefficients become integers on multiplying by $7^{\lfloor n/3\rfloor}$. Indeed solve for $7[t^n]C$ for $n>0$. The terms shifted by 1 and 2 have factors divisible by 7, and the shift by 3 saves one power in the denominator. The right side has the same property. In $(1+(C-1))^7$ the intermediate binomial coefficients absorb the division by 7. In $(C-1)^7$ seven positive indices $k_i$ sum to $n\le14$, so at most three can be multiples of three. Thus their residues sum to at least four, giving $\sum\lfloor k_i/3\rfloor\le\lfloor n/3\rfloor-1$. This proves the induction. Products preserve the denominator bound since the sum of the floors is at most the floor of the sum.

The prime-radical reduction of [COVER.md, §3](COVER.md) therefore permits

$$
D_n=7^{\lfloor n/3\rfloor}60^{\lceil(2n+18)/7\rceil}.
$$

The absolute exponents in the three prime radicals are at most $2(2n+18),2n+18,2n+18$, respectively. This clears denominators without changing the rank at 31 or 37.

**Moving the centre.** Let $X_i$ have indices $d_i$ in (1), $T=\min X_i$, $\delta=1-w$. All $X_i$ lie in $[N,2N]$ as $D<N^{1-w}$. Set

$$
(s_0,t_0)=((d_3/d_1)^2,(d_3/d_2)^2),\qquad
\epsilon=\max(|s-s_0|,|t-t_0|)\le12N^{-\delta}\le32T^{-\delta}.
$$

The estimate follows by writing $X_i=(d_i N/D)(1+\Delta_i)$ with $0\le\Delta_i\le N^{-\delta}$. This centre reduces to $(1,1)$ at all three certifying primes. Its reduced denominators $v,z$ are units there and at most $(2D)^2$. In a Taylor row of total order $j$ in layer $n$, at most $n-j$ powers of centre coordinates remain. Hence $(vz)^{n-j}$ clears the extra denominators and $4^{n-j}$ bounds the extra size before clearing, since $s_0,t_0\le4$.

**Column estimates.** Write $u=\sum u_i$, $e=\sum e_i$ for a column. Before clearing, each monomial coefficient in a prime-radical coordinate has modulus at most $2^{7(n-u)+e}$ for $n\ge u$, and vanishes otherwise. Indeed the three shifts account for $u$ powers and Cauchy's estimate for $|B_i|\le2$ on the circle of radius $1/128$ costs $2^{e}$ for the factors $B_i^{e_i}$. Use Fourier inversion over all embeddings as in [COVER.md, §3](COVER.md).

For estimating a minor, multiply each original column present by $2^{7u+18-e}$. Put $h_n=n$ through 10 and $h_n=8,5,1,0$ thereafter. The usual Hadamard bound for the scaled columns uses

$$
q_n=49\binom{h_n+2}2,\qquad
b_n=7n+18+\operatorname{bits}(D_n)+25\,\mathbf1_{n\ge11},
\quad \operatorname{bits}(a)=1+\lfloor\log_2 a\rfloor.
$$

Here $120\cdot2^{14}<2^{25}$ bounds the Taylor sum before the centre factors, and $\sqrt{17444}<2^8$. Including 16 bits for the coefficient 1-norm gives

$$
16+\sum q_n(b_n+8)=2229810,\qquad
J=49\sum_{n=11}^{14}\sum_{j=0}^{h_n}(j+1)(n-j)=23912.
$$

Choose a nonsingular cleared maximal minor with determinant $M_*\ne0$. As in [COVER.md, §3](COVER.md), the adjugate allows us to set one specified unscaled coefficient in the constant field coordinate equal to $M_*$ and the others to zero. The replacement column in Cramer's rule has just the row clearing factor in that position and respects the same row bounds without scaling. Summed over the 17,576 original columns the exponents $7u+18-e$ total 740,220, each between 0 and 102. At most $17576-17444+1=133$ original columns are absent even for a replaced determinant. Undoing the scaling therefore saves at least $740220-133\cdot102=726654$ bits. This is purely a determinant estimate. The polynomial still has integer coefficients. Both $|M_*|$ and its polynomial's 1-norm are bounded by

$$
U_9=2^{1503156+2J} T^{4J/R}. \tag{3}
$$

## 4. Nonvanishing and contradiction

For degrees 11 and 13 retain the estimates of [COVER.md, §3](COVER.md) with the present restriction on $D$. That argument uses only $2D\le T^{1/R}$ to bound the new denominators. Thus

$$
U_{11}=2^{7199145+2\cdot38612}T^{4\cdot38612/R},\qquad
U_{13}=2^{14693989+40\cdot7742}T^{80\cdot7742/R}.
$$

With $H=\log_2 T\ge10^8$, the following are strict upper bounds for $\log_2(2^{1000} U_d)/H$. It suffices to substitute $H=10^8$ since all constant terms are positive.

| $w$ | $R$ | $d=9$ | $d=11$ | $d=13$ |
|---|---:|---:|---:|---:|
| $2/5$ | 10,000,000 | $0.026$ | $0.6$ | $0.6$ |
| $3/8$ | 3,000,000 | $0.051$ | $0.6$ | $0.6$ |

For degree $d=9,11,13$ use $L=14,17,20$, respectively. For each partial layer $n$ write $h_n$ for its last imposed order. In increasing order these lists are $(8,5,1,0)$, $(8,2,0)$ and $(15,5,0)$. Take

$$
W=\max_{n\ \mathrm{partial}} X_3^{2(L-n)}\epsilon^{h_n},
$$

where $\epsilon^0=1$. Prescribe the coefficient of a pure power in the largest deviation for a maximizing layer, choosing the final constant when $\epsilon=0$. The evaluation in [COVER.md, §§4,6](COVER.md) gives

$$
P(X_i,Y_i)=\frac{\prod_i X_i^d}{X_3^{2L}}(M_* Z+E),\qquad
|Z|=W,\quad |E|\le 2^{500}U_d W(\epsilon+T^{-2}).
$$

Indeed unprescribed terms in each partial layer have at least one extra power of the deviation. After factoring $W\epsilon$, each layer costs at most $U_d\binom{n+2}2 2^{10n+18}$. The higher tail costs at most $2^{300}U_dT^{-2}$ by the same Cauchy estimate as there. The table and $\delta\ge0.6$ imply $|E|<W/2$. Consequently $P$ takes a nonzero integer value.

Every monomial has odd total degree in each pair separately. Thus $G=\prod_i\gcd(X_i,Y_i)$ divides the value, and $G>T^{213/500}$ by (2). Since $3d-2L=-1$, $X_i\le2T$ and $\epsilon\le32T^{-\delta}$,

$$
1\le\frac{|P|}{G}\le 2^{1000} U_d
\max_{n\ \mathrm{partial}}T^{2(L-n)-1-213/500-\delta h_n}.
$$

For $d=9$ the largest exponent is $-0.026$ or $-0.051$ respectively, from $n=13$. For $d=11,13$ every exponent is at most $-0.6$. The table makes the last upper bound strictly less than 1. This proves every required exclusion and completes the proof of (1).

## 5. From twelve to nine

For each choice of $*$, start with the twenty exclusions in [COVER.md, §6](COVER.md). The following counts are independent of the four-group argument.

| Additional cases included | Largest surviving size | Number at that size |
|---|---:|---:|
| None | 12 | 1,868 |
| 1–14 | 11 | 731 |
| 1–25 and 27 | 11 | 2 |
| 1–25, 27 and 35 | 10 | 768 |
| 1–25 and 27–40 | 9 | 1,981 |

In particular case 35 covers the two remaining sets of size eleven without using case 26. The counts concern abstract subsets only. The first fourteen tests reduce the 1,868 sets of size twelve successively to

$$
1413,1057,729,503,295,207,152,97,61,37,20,9,2,0.
$$

There is a limit to this strategy. Consider **hypothetically** excluding every triple whose three prime-valuation vectors have determinant divisible by seven and in which no ratio is the product of the other two. There are 98 such triples for 2 and 102 for 4. Even then there are 24 and 16 surviving nine-element sets, respectively. For instance, for 2 one is

$$
\{5/4,15/4,5/2,15/2,3,10/3,2,6,20/3\}.
$$

It also avoids the already studied triple $(3,5,15)$. A bound of eight requires additional information beyond the indicated nonproduct exclusions. The product relations require care because of the coefficient dependencies discussed in [DIAGONAL.md](DIAGONAL.md).

### A test for the next step

In the hypothetical experiment just described we can ask how many product triples must also be forbidden to rule out the remaining sets of nine. For each surviving set, list all its product triples. Choose a shortest still unmet list and branch over its entries, recursively discarding all lists met by that entry. This covers every minimum solution, since one of those entries must be chosen. Deduplicate unordered choices. For $*=2$ the minimum is four with five different optimal choices. For $*=4$ the minimum is two with the unique choice $(10/3,4,6/5)$ and $(15/2,30,4)$. These minima are separate, conditional combinatorial calculations.

Starting instead from the proved exclusions, there is a simple sufficient plan. The last group in §1 contains twenty possible triples, eight of them already forbidden. For each choice of $*$ all twelve remaining triples have determinant zero modulo seven, as their ratios use only 2 and 3. Three of the twelve are common to both choices. Thus there are 21 more tests in total, fourteen without a product relation and seven with one. Those seven are given by

$$
(3/2)\cdot2=3,\quad 3\cdot2=6,\quad 6\cdot2=12,\quad (3/2)\cdot(4/3)=2,
$$

$$
(3/2)\cdot4=6,\quad 3\cdot(4/3)=4,\quad 3\cdot4=12.
$$

Excluding all 21 would limit the last group to two labels. This would give eight. **We do not claim those exclusions.**

## 6. Reproduction

```sh
node cover.mjs
node eleven.mjs
node remaining.mjs
pwsh -NoProfile -File ./VerifyEleven.ps1
```

[eleven.mjs](eleven.mjs) checks the integer inequalities, the series obtained by replacing $t$ with $49t$ through order 14, the example unions and the independent sample data for both primes. [remaining.mjs](remaining.mjs) verifies §1 and enumerates the counts and conditional tests of §5. Its search visits subsets in label order and prunes when the number selected plus all remaining labels cannot reach the best size already seen.

Use a fresh 64-bit PowerShell 7.6 process with Node.js available for the last command. The default tests the 39 successful cases, first 1–14 at 31 and then 15–25 and 27–40 at 37. The ranks reported in §2 were run in three batches including the negative control. For the first fourteen alone use `./VerifyEleven.ps1 -Case (1..14)` in a fresh session. The separate control `./VerifyEleven.ps1 -Case 26` is expected to return an error after trying 37 and 31. To specify a prime use `-PrimeMode 31` or `-PrimeMode 37`. Reproduce the earlier certificates by the instructions in [COVER.md](COVER.md) and [KERNEL.md](KERNEL.md).

[CoverRank.cs](CoverRank.cs) and [DiagonalRank.cs](DiagonalRank.cs) store each transposed matrix with stride 17,456 bytes, about 307 MB plus working storage. Each run compares 16 row checksums with [triple-series.mjs](triple-series.mjs), which computes the branch as a polynomial in a formal parameter and uses prime valuations for reduction. The complete modular eliminations establish rank. Sample checks alone cannot do that.

The overflow estimates of [COVER.md, §5](COVER.md) apply with at most 36 for a field residue. For clarity, the branch convolution is bounded by $15\cdot7\cdot36^3$, the three-factor sum by $7\cdot36^4$, the Taylor sum by $120\cdot36^3$ and the panel update by $384\cdot36^2+36$. These fit signed 32-bit integers. All exponents $a,b$ in the new data have absolute value at most three, so the offset of 21 before reduction in the product table suffices.
