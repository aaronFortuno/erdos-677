# A larger common divisor and a seven-dimensional coefficient calculation

**Erdős 677 · Length seven · Research note for review · 29 December 2026**

## Statements

Let $F(X)=X(X^2-1)(X^2-4)(X^2-9)$. Take any of the following five triples in the indicated order.

| Group | $c$ | $(c,2c,4c)$ | Residues modulo 11 |
|---|---|---|---|
| I | $5/4$ | $(5/4,5/2,5)$ | $(4,-3,5)$ |
| I | $3/2$ | $(3/2,3,6)$ | $(-4,3,-5)$ |
| I | $15$ | $(15,30,60)$ | $(4,-3,5)$ |
| II | $5/3$ | $(5/3,10/3,20/3)$ | $(-2,-4,-8)$ |
| II | $15/2$ | $(15/2,15,30)$ | $(2,4,8)$ |

Suppose $F(Y_i)=r_iF(X_i)$ for integers $Y_i>X_i\ge4$, with $r_i$ the three ratios of one row. Set $T=\min_i X_i$ and $S=\max_i X_i-T$.

**Spacing theorem.** We obtain the following two bounds.

$$
T\ge 2^{100\,000\,000}\quad \Longrightarrow\quad
S> 2^{-1000000}T^{207/250}\ge T^{409/500}. \tag{1}
$$

$$
T\ge 2^{650\,000\,000}\quad \Longrightarrow\quad
S> 2^{-1000000}T^{21/25}>T^{5/6}. \tag{2}
$$

**Local count.** Write $M(n,7)=\operatorname{lcm}(n+1,\ldots,n+7)$. For $N$ above either cutoff use the corresponding width $W(N)$, the middle expression on the right in (1) or (2) evaluated at $N$. There are at most **17** pairs $0\le n$, $m\ge n+7$, $M(n,7)=M(m,7)$ with $X=n+4$ in $[N,N+W(N)]$.

Indeed [SEVEN.md](SEVEN.md) supplies 21 labels, each usable at most once, with 2 and 4 grouped as one. The first four rows above are pairwise disjoint and avoid this combined label. At least one label in each row is missing from the interval because $T\ge N$ and $W$ increases. The fifth row overlaps the third and cannot simply be counted again. In fact equality at 17 forces the missing member of the third row to be either 15 or 30, since the four omissions are then exhausted and $15/2$ must occur. The argument does not restrict the later centres to this interval.

Both conclusions concern large first centres. No external finite exclusion below the thresholds is used. **The global upper bound remains 21.** Extending it below the initial cutoff still uses one of the external finite exclusions discussed in [SEVEN.md](SEVEN.md).

There are two distinct improvements to the method of [PROGRESSIONS.md](PROGRESSIONS.md). Giving all three pairs odd degree forces divisibility by three large factors, which proves (1) using a rational matrix. For (2) we also prescribe higher terms over a degree-seven field and take a norm. This distinction matters because a polynomial with coefficients in that field need not take rational integer values.

## 1. A common divisor at the origin

We give explicit constants for the elementary height argument at $(0,0)$, adapting the truncated product construction of Cheung Wang cited in [SEVEN.md, §1](SEVEN.md). For any ratio $r=b/a$ from the table in lowest terms, each point $F(Y)=rF(X)$ with $Y>X\ge2^{10^8}$ satisfies

$$
g=\gcd(X,Y)>X^{7/50}. \tag{3}
$$

Put $A(x,y)=aF(y)-bF(x)$. Its coefficient 1-norm is below $2^{13}$ since $a+b\le61$ and $\|F\|_1=100$. The leading form is irreducible over $\mathbb Q$ since a prime has valuation prime to seven in $r$. Indeed taking the norm of a seventh root in its field shows its degree is divisible by seven. Hence $A$ is irreducible.

Use $N_0=1500$, $s_0=211$. Seek a nonzero polynomial $L$ supported on

$$
0\le i,j<N_0,\qquad N_0-1\le i+j\le 2N_0-s_0-7
$$

such that $AL$ vanishes in the coefficient square $0\le i,j<N_0$. There are 1,102,314 unknowns and at most 1,102,305 equations since the total degree of an output monomial lies between $N_0$ and $2N_0-s_0$. The box argument of [SEVEN.md, §1](SEVEN.md) yields integer coefficients bounded by $2^{2000000}$, since $9\cdot2000000>16\cdot1102305$ and each row has 1-norm below $2^{13}$. Thus

$$
AL=y^{N_0}P-x^{N_0}Q,\qquad
\deg P,\deg Q\le N_0-s_0,\qquad
\|P\|_1,\|Q\|_1\le 2^{2000100}.
$$

If $A$ divided $P$, it would also divide $Q$ and $L$ would belong to $(x^{N_0},y^{N_0})$, impossible by its support. The nonzero resultant in $y$ of $A$ and $P$ has coefficient norm at most $2^{13N_0+7\cdot2000100}$. Its nonzero integer roots are bounded by that norm, by removing initial powers of $x$ and using the constant term. Thus $P(X,Y)\ne0$.

Now $(X/g)^{N_0}$ divides $P(X,Y)$. Also $Y<2X$ since $F(2X)>2^7F(X)$ and $r\le60$. Consequently

$$
g^{1500}\ge X^{211}2^{-2000100-1500}>X^{210},
$$

which proves (3). For our three points write $G=\prod_i\gcd(X_i,Y_i)$. A monomial of odd total degree in each pair separately is divisible by $G>T^{21/50}$ on evaluation. This follows by extracting a factor from each pair before multiplying. The three gcds need not be coprime.

## 2. Two kinds of coefficient rows

For each row of the first table let $\alpha=c^{1/7}$, $\beta=(2c)^{1/7}$ and $\gamma=\beta^2/\alpha=(4c)^{1/7}$, with positive roots. Put $E=\mathbb Q(\alpha)$, $K=E(\beta)$. We have $[E:\mathbb Q]=[K:E]=7$. As in [PROGRESSIONS.md, §1](PROGRESSIONS.md), $K$ is obtained by adjoining $2^{1/7}$ and then $\alpha$. The latter step is Eisenstein at a prime over 3 or 5 having valuation one on $c$ and unramified in the first field. This also applies to $5/3$ and $15/2$.

Use the same normalized monomials and branches as in that note, now with degrees $(d_1,d_2,d_3)=(13,13,13)$ unless specified otherwise. In full, the monomials are

$$
\prod_i x_i^{d_i-2u_i-e_i}y_i^{e_i},\qquad 0\le e_i\le6,\quad u_i\ge0,\quad 2u_i+e_i\le d_i .
$$

Write $t_i=x_i^{-2}$, $(s,t)=(t_1/t_3,t_2/t_3)$. Substitute $y_i=x_i B_i(t_i)$, where $B_i(0)=r_i^{1/7}$ and $F(x_iB_i(t_i))=r_i F(x_i)$. As before

$$
P/\prod x_i^{d_i}=\sum_{n\ge0} t_3^n H_n(s,t),
\qquad \deg H_n\le n.
$$

Put $L=(1+\sum d_i)/2$. For the first $L-2$ layers ($0\le n\le L-3$), list all monomial coefficients. In layers $L-2,L-1,L$ use the Taylor coefficients in $(s-1)^i(t-1)^j$, with the indicated cutoffs on $i+j$.

| Calculation | Degrees | $L$ | Base cutoffs | Extended cutoffs |
|---|---|---:|---|---|
| Original | $(12,13,12)$ | 19 | $14,5,0$ | $16,6,0$ |
| Odd, Fourth | $(13,13,13)$ | 20 | $15,5,0$ | $17,7,0$ |

In the **base matrix** use all 49 rational coordinates of each listed coefficient in the basis $\alpha^i\beta^j$. Keep these rational rows unchanged in the **extended matrix** and append only the newly included coefficients, now in seven coordinates in $1,\beta,\ldots,\beta^6$ over $E$. In particular, if a new coefficient on a monomial is $\sum c_{ij}\alpha^i\beta^j$, its new row of index $j$ has entry $\sum_i c_{ij}\alpha^i$.

Extending scalars from $\mathbb Q$ to $E$ in the base matrix does *not* change its rows to seven-coordinate rows. A zero in every old row therefore gives a zero coefficient at the positive branches even if the coefficients of $P$ are conjugated by any embedding of $E$. For the new rows the prescribed values refer only to the chosen real embedding.

### Finite rank assertions

The following ranks are in the orientation with monomials as columns. The implementation uses the transpose.

| Calculation | Group | Monomials | Base rows | New rows | Extended rank |
|---|---|---:|---:|---:|---:|
| Original | I | 54,760 | 54,439 | 280 | 54,719 |
| Odd | I | 64,000 | 63,602 | 350 | 63,952 |
| Fourth | II | 64,000 | 63,602 | 350 | 63,952 |

These are computer-assisted claims with reproduction instructions in §7. The row counts for the odd degrees are $49(\binom{20}3+136+21+1)$ and $7(17+18+7+8)$. The original calculation adds $7(16+17+7)$ rows.

To verify rank over $E$, work modulo 11 with formal roots $A,B,C=B^2/A$ of the following seventh powers and with the indicated specialization of $A$ **only on the new rows**.

| Group | $(A^7,B^7,C^7)$ | $A\mapsto z$ |
|---|---|---:|
| I | $(4,3,5)$ | 9 |
| II | $(2,4,8)$ | 8 |

Each ratio triple reduces to $(\sigma A^7,\tau B^7,\sigma C^7)$ for signs $\sigma,\tau$. In the formal basis identify the three radicals with $\sigma A,\tau B,\sigma C$. The branch equation is odd in the dependent variable. For a monomial with exponents $e_i$ this multiplies the input by $\sigma^{e_1+e_3}\tau^{e_2}$. The change of output basis adds a sign $\sigma^i\tau^j$ for the old coordinate $(i,j)$. On a new row we specialize $\alpha\mapsto\sigma z$, so the $\sigma^i$ cancels and only $\tau^j$ remains. These invertible row and column signs preserve rank. The specialization is valid since $z^7=A^7$ modulo 11 and all denominators cleared below are units there. Thus a nonzero modular minor proves a nonzero minor over $E$.

**Answer to the earlier kernel question.** The original base matrix has rational nullity 321. On its kernel after extending scalars to $E$, the 280 new scalar outputs are jointly surjective, leaving dimension 41. This follows by taking the preimage of a vector with all base outputs zero. In particular the degree-15 parts at layer 17 have no common projective zero, even over $\mathbb C$. One can prescribe the pure powers $(s-1)^{15}$ and $(t-1)^{15}$ separately over $E$. A common zero for the rational kernel would also annihilate its $E$-span. We do not assert that every assignment to the new rows is attainable by a rational polynomial. The two odd-degree versions leave dimension 48 after extension.

## 3. Integral coefficients, bounds and targets

In the rest of the proof use the odd degrees, so $L=20$. At layer $n$ clear the base rows by

$$
D_n=7^{2n} a^{\lfloor(2n+12)/7\rfloor} b^2 2^{\lceil4n/7\rceil}
\quad\text{where } c=a/b\text{ in lowest terms}.
$$

The proof in [PROGRESSIONS.md, §3](PROGRESSIONS.md) applies without change. Before reduction a term after multiplication by $7^{2n}$ has exponents $v_i=e_i-2j_i$ on the radicals with $j_i\ge0$ and $\sum j_i\le n$. Reduce $v_1-v_3=7u+i$, $v_2+2v_3=7v+j$ with $0\le i,j\le6$. The rational factor is $c^{u+v}2^v$ with $-\lfloor(2n+12)/7\rfloor\le u+v\le2$, $v\ge-\lceil4n/7\rceil$. For the new rows multiply additionally by $b^6$, since $b\alpha$ is an algebraic integer and $\deg_\alpha\le6$ in each entry.

Write $D_n^*$ for the same expression as $D_n$ with $a,b$ replaced by 15 and 4, respectively. All five choices satisfy $D_n\le D_n^*$. Put

$$
b_n=7n+18+\operatorname{bits}(D_n^*)+28\,\mathbf 1_{n\ge18},
\qquad \operatorname{bits}(m)=1+\lfloor\log_2 m\rfloor .
$$

Indeed each conjugate of each branch has modulus below 2 for $|t_i|\le1/128$ by the Rouché estimate of [DIAGONAL.md, §4](DIAGONAL.md) and $1.1\cdot60^{1/7}<2$. Cauchy's estimate and Fourier inversion bound each unscaled monomial coordinate by $2^{7n+18}$. At most 231 terms with multipliers at most $2^{20}$ enter a Taylor row. The base entries after clearing have modulus at most $2^{b_n}$. Each new entry under any embedding has modulus at most $2^{b_n+21}$ because $b^6\cdot7\cdot2^6\le2^{21}$.

Let $q_n,p_n$ be the counts of base and new scalar rows at each layer for the odd degrees. Both systems have fewer than $2^{16}$ rows. In either system take a nonsingular maximal square minor of the cleared matrix with determinant $M$. By its adjugate, prescribe any single listed coefficient to equal $M$ in the constant coordinate and zero in the others, with every other listed coefficient zero. Multiply the chosen unit vector by its row clearing factor before applying the adjugate. Use zero outside the minor. The resulting polynomial $P$ has integer coefficients in the base case and coefficients in the ring of integers of $E$ in the extended case.

Column replacement by this scaled vector respects the same row bounds. Thus, writing $P^\rho$ for conjugation of the polynomial coefficients alone, Hadamard gives simultaneously for every embedding $\rho$

$$
\max(|\rho(M)|,\|P^\rho\|_1)
\le 2^{16+\sum_n q_n(b_n+8)+\sum_n p_n(b_n+29)}
< 2^{14900000}. \tag{4}
$$

For the base matrix omit the second sum. The two exponents before rounding are 14,693,989 and 14,815,124. The norm of the nonzero algebraic integer $M$ has magnitude at least 1, so at the specified real embedding $|M|\ge2^{-6\cdot14900000}$ in the extended case. In the base case $|M|\ge1$.

## 4. Evaluation and the first spacing bound

Suppose $T\ge 2^{10^8}$ and $X_i\in[T,2T]$. Evaluate at the three integer points and write

$$
s=(X_3/X_1)^2,\quad t=(X_3/X_2)^2,\quad
\epsilon=\max(|s-1|,|t-1|)\le4S/T .
$$

The positive branches give the desired points by monotonicity of $F$ above 3. Assume $\epsilon<1$ and let $w$ be the signed deviation of largest modulus. For cutoff orders $h,k$ at layers 18 and 19 put

$$
W(h,k)=\max\{X_3^4\epsilon^h,\ X_3^2\epsilon^k,\ 1\}.
$$

Use the construction of §3 with target $M$ at $w^h$ in layer 18, $w^k$ in layer 19 or the constant of layer 20, according to which of the three contributions gives this maximum. There are five possible targets counting the two choices of coordinate. Take the constant if $\epsilon=0$.

At the chosen embedding, with $(h,k)=(15,5)$ for the base matrix and $(17,7)$ for the extended matrix, write

$$
P(X_i,Y_i)=\frac{\prod_i X_i^{13}}{X_3^{40}}\,(MZ+R),
\qquad |Z|=W(h,k).
$$

For either choice, put $B=14900000$. We have

$$
|R|\le 2^{B+500} W(h,k)(\epsilon+T^{-2}). \tag{5}
$$

In fact each of layers 18 through 20, with corresponding cutoff $l=h,k,0$, contributes an error at most

$$
2^B \binom{n+2}2\, 2^{7n+18+n}X_3^{2(20-n)}\epsilon^{l+1},
$$

by the binomial sum and the fact that every unprescribed term has at least one additional power of the deviation. For $n\ge21$ use $|s|,|t|\le4$, giving at most

$$
2^B\sum_{n\ge21}\binom{n+2}2 2^{9n+18} T^{40-2n}
\le 2^{B+300}T^{-2},
$$

by bounding consecutive terms with ratio below $1/2$. This proves (5).

To prove (1), suppose $S\le 2^{-1000000}T^{207/250}$. Then $X_i\le2T$ and $\epsilon\le4\cdot2^{-1000000}T^{-43/250}$, so (5) with the base orders is less than $W(15,5)/2$. The value of $P$ is nonzero. Its integer value is divisible by $G$. On the other hand, using the prefactor bound $2^{39}/T$ and (4),

$$
\frac{|P|}{G}
\le 2^{B+1000}\max\{2^{-15000000}, 2^{-5000000}T^{-7/25},\ T^{-71/50}\}<1. \tag{6}
$$

Here $3-21/50-15(43/250)=0$ and $1-21/50-5(43/250)=-7/25$. This is a contradiction.

## 5. The norm argument for the second bound

Suppose $T\ge2^{650000000}$ and $S\le 2^{-1000000}T^{21/25}$. Put $u=4\cdot2^{-1000000}T^{-4/25}$, so $X_i\le2T$ and $\epsilon\le u$. Use the extended matrix with $h=17,k=7$. Since

$$
2^{7B+500}(u+T^{-2})<1/2,
$$

(4) and (5) show $|R|<|M|W(17,7)/2$ at the real embedding. The value is nonzero.

At the six other embeddings we retain the base zero conditions. At layer 18 the first possibly nonzero Taylor degree is 16. At layer 19 it is 6. At layer 20 we allow even the constant. In particular we do not claim orders 17 and 7 at the other embeddings. Using the same binomial and tail estimates, but without extracting a specified leading coefficient, gives

$$
\begin{aligned}
|P|&\le 2^{B+600} T^{-1} W(17,7),\\
|P^\rho|&\le 2^{B+600} T^{-1} W(16,6)\quad(\rho\ne\mathrm{id}).
\end{aligned}
$$

Here all evaluations are at the same rational integer points. To bound both maxima from above replace $\epsilon$ by $u$. After this replacement $T^2u^{10}\ge1$ and $T^4u^{17}\ge1$ by the lower cutoff. Hence $W(17,7)\le X_3^4u^{17}$ and $W(16,6)\le X_3^4u^{16}$.

The evaluated value divided by $G$ is an algebraic integer since each monomial contains a factor from each gcd. Taking its norm to $\mathbb Q$ gives

$$
1\le\left|\operatorname{Norm}_{E/\mathbb Q}(P/G)\right|
\le 2^{7(B+1000)-113000000}\,T^{7(3-21/50)-113\cdot4/25}
=2^{7(B+1000)-113000000}T^{-1/50}<1 .
$$

We used $17+6\cdot16=113$. The contradiction proves (2). The explicit factors in (1) and (2) give the stated simpler powers by $207/250-409/500=1/100$ and $21/25-5/6=1/150$.

## 6. A union of separated intervals

The base ranks also give an exclusion away from the immediate neighbourhood of equal centres.

Suppose $N\ge2^{10^8}$. Choose a positive integer $D$ with $11\nmid D$ and $2D\le N^{1/20000000}$. Let $d$ range over

$$
D\le d<2D,\qquad d\equiv\pm D\pmod{11}.
$$

There are at most **17** collisions in the entire union of first-centre intervals

$$
\bigcup_d \left[\frac dD N,\frac dD N+\tfrac14 N^{81/100}\right]. \tag{7}
$$

For example $D=12$ is allowed even at the initial threshold. The three left endpoints are $N,7N/4,23N/12$. The total count of 17 applies to all three intervals together.

First take points of a single triple with $T\ge2^{10^8}$ and $\max X_i\le2T$. For $s_0,t_0\in[1/4,4]$ rational with both numerators and denominators at most $T^{1/10000000}$, denominators prime to 11 and $s_0\equiv t_0\equiv1\bmod 11$, we claim

$$
\max(|s-s_0|,|t-t_0|)>4T^{-19/100}. \tag{8}
$$

Indeed translate the three partial Taylor layers of the base matrix to $(s_0,t_0)$. For denominators $v,w$, clear those rows additionally by $(vw)^{20}$. The rank is unchanged modulo 11 because the new unscaled coefficients agree with the old ones there, and the extra factor is a unit. The $49(136+21+1)=7742$ partial rows gain a factor at most $4^{20}T^{40/10000000}$ in the determinant bound. The new value of $2^B$ in (4) for the base matrix can be replaced by

$$
2^{14693989+40\cdot7742}T^{40\cdot7742/10000000}
< 2^{15100000} T^{0.031}.
$$

Use deviations from the new centre and the same five targets in §4. In (5) the extra factor in the binomial sum is at most $4^{20}$ since $|s_0|,|t_0|\le4$. Under the negation of (8) the relative error is at most $2^{15101000}T^{0.031}(4T^{-0.19}+T^{-2})<1/2$. As in (6) the upper bound on $|P|/G$ is at most

$$
2^{15101000}T^{0.031}\max\{T^{-0.27},T^{-0.37},T^{-1.42}\}<1,
$$

since $3-0.42-15\cdot0.19=-0.27$ and $1-0.42-5\cdot0.19=-0.37$. This proves (8).

For three centres in the union write $X_i=(d_i/D)N(1+\delta_i)$ with $0\le\delta_i\le\delta=N^{-0.19}/4$. Here $d_i$ are interval indices. Then $N\le T\le X_i\le2N$ since the last possible start is at most $(2-1/D)N$ and $\delta<1/D$. The rationals $s_0=(d_3/d_1)^2,t_0=(d_3/d_2)^2$ satisfy the hypotheses of (8), using $(2D)^2\le N^{1/10000000}$. Both deviations are at most $4(2\delta+\delta^2)\le3N^{-0.19}<4T^{-0.19}$, a contradiction. The same four disjoint triples then prove (7).

## 7. Reproduction and limits

Use Node.js for the arithmetic checks and a fresh 64-bit PowerShell 7.6 process for each rank. Run them sequentially on a desktop. The largest matrix uses about 4.1 GB plus working storage.

```sh
node kernel.mjs
pwsh -NoProfile -File ./VerifyKernel.ps1 -Case Original
pwsh -NoProfile -File ./VerifyKernel.ps1 -Case Fourth
pwsh -NoProfile -File ./VerifyKernel.ps1 -Case Odd
```

The [script](VerifyKernel.ps1) sets compilation flags in [DiagonalRank.cs](DiagonalRank.cs). The code first generates the larger Taylor arrays over the same 49-dimensional modular algebra as in [PROGRESSIONS.md, §6](PROGRESSIONS.md). It copies all the base coordinates and appends the new ones, evaluating the powers of $A$ by Horner's rule. No finite-field extension is assumed. The rank test uses the transposed matrix and the exact panel algorithm of [DIAGONAL.md, §3](DIAGONAL.md). The last 41 or 48 surplus monomials need not be pivots. A successful run must return full column rank. [GitHub Actions run 52527126862](https://github.com/aaronFortuno/erdos-677/actions/runs/52527126862) at commit [de42dea](https://github.com/aaronFortuno/erdos-677/commit/de42deae3a3b491ca53072f2ba32e186d7b3a032) returned full column rank in all three cases. Original used AVX-VNNI. Odd and Fourth used AVX2. The arithmetic script has since been extended for §6 and the polynomial note.

For prime 11 the branch convolution, product of three series coefficients, Taylor transform and panel update have respective upper bounds $21\cdot7\cdot8\cdot10^2$, $7\cdot10^3\cdot6\cdot16$, $21^2\cdot10^3$ and $384\cdot10^2+10$ on the sums before reduction. In group II the inverse of 2 is 6 and the two powers of 4 contribute at most 16. In the AVX2 fallback the pairs of products never saturate a signed 16-bit lane, even at prime 101 used in an earlier note, since $2\cdot100^2<32767$. An optional scalar implementation is available with `-Scalar`.

The control $L^5+iL^4$ for $0\le i\le20$ in [PROGRESSIONS.md](PROGRESSIONS.md) now fails, since $20L^4<(L^5)^{409/500}$ for integral $L\ge2^{10^8}$. In contrast, the first centres

$$
X_i=L^7+iL^6,\qquad 0\le i\le20,
$$

are compatible with these spacing estimates in any order. Each difference is at least $L^6>(2L^7)^{21/25}$. The squared ratios for distinct indices differ from 1 by between $1/(2L)$ and $60/L$. The tolerance in (8) is at most $4L^{-1.33}$, and every other allowed rational differs from 1 by at least $(2L^7)^{-1/10000000}>120/L$. The same comparisons apply to the earlier rational-direction tests of [DIAGONAL.md](DIAGONAL.md) and [PROGRESSIONS.md](PROGRESSIONS.md) with their own height caps and tolerances.

Their log heights differ by less than one. A violation of the full affine estimate of [AFFINE.md](AFFINE.md) would require a parameter $U$ and coefficient bound $A$ with $2^{110000}A^{37000}<U\le 3AL^7$, so $A<L^{1/5000}$. Equal slopes would give a difference at most $2A<L^6$. Distinct slopes give at least $(L^7-A)/A^3-2A>20L^6$. This control concerns necessary geometric restrictions alone. We do not impose the LCM congruences or supply any second centres. In particular (7) does not give a bound of 17 for the whole interval $[N,2N]$.

The [polynomial argument](POLYNOMIAL.md) rules out this particular control by exploiting its common parameter. Section 5 there gives a counting argument for the remaining gap.

## 8. Divisors available for a further calculation

The argument of §1 actually gives the following explicit bounds on the gcd grid used by Cheung Wang. For $r$ in the full set of 22 ratios from [SEVEN.md](SEVEN.md), $F(Y)=rF(X)$, $Y>X\ge 2^{10^8}$ integers and $i,j\in\{-3,\ldots,3\}$, put $g_{ij}=\gcd(X-i,Y-j)$. Then

$$
X^{7/50}<g_{ij}<1440 X^{4/25}.
$$

Indeed translate $A$ in §1 to $aF(y+j)-bF(x+i)$ and evaluate at $x=X-i,\ y=Y-j$. The order at the origin is still one. The leading form is unchanged and the same valuation argument applies. The coefficient norm is at most $61\cdot4(4^2+1)(4^2+4)(4^2+9)<2^{21}$ by the binomial theorem. With the same 1,102,314 unknowns and 1,102,305 equations use the coefficient bound $2^{3000000}$, since $9\cdot3000000>24\cdot1102305$. Thus $\|P\|_1,\|Q\|_1\le 2^{3000100}$. The resultant bound $2^{21\cdot1500+7\cdot3000100}$ is smaller than $X/2\le x$. Since $x\ge X/2$ and $\max(x,y)\le4X$, the same divisibility gives

$$
g_{ij}^{1500}\ge X^{211}2^{-3000100-3\cdot1500}>X^{210}.
$$

For the upper bound fix $i$ and a prime $p$. Take an index $j_*$ maximizing $v_p(g_{ij})$. For every other $j$, the $p$-part of $g_{ij}$ divides $|j-j_*|$. The product of these distances divides $6!$, while $g_{ij_*}$ divides $X-i$. Therefore the product of the seven entries in the row divides $720(X-i)$. Using the lower bounds on the other six entries proves the upper bound.

As a result a polynomial in the odd-degree space of §2 can gain two more divisor factors by a single linear condition in one tensor factor. In the first pair, use only polynomials vanishing at $(1,\eta)$ for a fixed $\eta=\pm1$. They also vanish at $(-1,-\eta)$ by odd parity and at the origin. For integral coefficients the value is divisible by the least common multiple of $g_{00},g_{1,\eta},g_{-1,-\eta}$. The first is coprime to the other two, which have gcd at most 2. Using the usual divisors in the other two pairs gives a divisor larger than $T^{7/10}/2$ for the whole evaluation. For instance one can use the integral basis obtained by subtracting from each of the other monomials its value at $(1,\eta)$ times $x$.

This restriction leaves $39\cdot40^2=62400$ basis elements. This costs 1,600 columns in the tensor product. The change of sign $\sigma$ in §2 sends $\eta$ to $\sigma\eta$, so one can choose $\eta=\sigma$ in each triple for a future common modular calculation. The proposed base cutoffs $14,3,0$ would demand $49(1140+120+10+1)=62279$ rows. [SHIFT.md](SHIFT.md) now checks these ranks, including 112 further rows over a degree-seven field, and proves the corresponding spacing bounds.
