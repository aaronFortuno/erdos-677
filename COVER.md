# Seven disjoint triples at length seven

**Erdős 677 · Research note for review · 29 December 2026**

[ELEVEN.md](ELEVEN.md) strengthens the shorter-interval result below to nine, including the allowed unions, and extends the width to $N^{2/5}$.

## Statement

Let $M(n,7)$ be the least common multiple of $n+1,\ldots,n+7$. If $N\ge2^{10^8}$, at most **14** integer pairs $0\le n$, $m\ge n+7$, $M(n,7)=M(m,7)$ have first centre $X=n+4$ in

$$
[N,N+N^{2/3}]. \tag{1}
$$

There is a simultaneous version. Let $D$ be a positive integer coprime to $341=11\cdot31$ and $2D\le N^{1/12500000}$. The same bound of 14 holds **in total** on the union

$$
\bigcup_{\substack{D\le d<2D,\ d\in\mathbb Z\\d^2\equiv D^2\bmod 341}}
\left[\frac dD N,\frac dD N+N^{2/3}\right]. \tag{2}
$$

Taking $D=1$ gives (1). Already at the lower cutoff we can take $D=122$, with indices $122,153,188,219$. Only the first centres are restricted. This result uses no finite search below the cutoff. The global count remains as in [SEVEN.md](SEVEN.md).

At smaller widths we also obtain a bound of **12** with the same cutoff, replacing $N^{2/3}$ by $N^{3/8}$ in (1) and (2). For this second union take $D$ coprime to $12617=341\cdot37$ and use $d^2\equiv D^2\pmod{12617}$, with the same size bound on $D$. For instance $D=115$ gives the two indices 115 and 226 already at the cutoff. Sections 1–5 give the bound of 14. Section 6 proves the additional result.

## 1. The seven groups

By [SEVEN.md](SEVEN.md), for $F(X)=X(X^2-1)(X^2-4)(X^2-9)$ a collision gives $F(Y)=r F(X)$, $Y=m+4>X$. There is at most one large point per ratio and at most one for 2 and 4 together. Use 2 or 4 as appropriate, choosing either if neither occurs. The following triples then partition the 21 available labels.

| Triple | Source |
|---|---|
| $(5/4,5/2,5)$ | [KERNEL.md](KERNEL.md), group I |
| $(3/2,3,6)$ | [KERNEL.md](KERNEL.md), group I |
| $(15/2,15,30)$ | [KERNEL.md](KERNEL.md), group II |
| $(15/4,20,6/5)$ | Case 1 below |
| $(5/3,10,60)$ | Case 2 below |
| $(10/3,12/5,20/3)$ | Case 3 below |
| $(4/3,12,2)$ or $(4/3,4,12)$ | Case 4 or 5 below |

It suffices to rule out all three points of any one row inside (2). The key combinatorial change from the four disjoint triples in [KERNEL.md](KERNEL.md) is to use the row containing $15/2$ in place of the one containing 60, and to distribute $5/3,10/3,20/3$ across the other rows.

## 2. Five finite certificates

Let $\alpha,\beta,\gamma$ be the positive seventh roots of the three ratios of a new row. The identities in this table follow by taking seventh powers.

| Case | $\gamma$ | $(\alpha^7,\beta^7,\gamma^7)\bmod31$ | Determinant at 2 and 3 |
|---:|---|---|---:|
| 1 | $2\alpha\beta^{-2}$ | $(27,20,26)$ | $-2$ |
| 2 | $\beta^2/\alpha$ | $(12,10,29)$ | $1$ |
| 3 | $2\alpha^{-1}\beta^{-2}$ | $(24,21,17)$ | $3$ |
| 4 | $\alpha^2\beta^2/2$ | $(22,12,2)$ | $4$ |
| 5 | $\beta^2/\alpha$ | $(22,4,12)$ | $2$ |

The determinant is that of the two exponent vectors of the first two ratios, restricted to primes 2 and 3. It is nonzero modulo seven. Hence the radical field has degree 49 with basis $\alpha^i\beta^j$ for $0\le i,j\le6$ by [TRIPLES.md, §5](TRIPLES.md). We will also use the basis of monomials in $2^{1/7},3^{1/7},5^{1/7}$, with exponents the representatives in $\{0,\ldots,6\}^3$ of the span of the two vectors modulo seven. The two bases differ by a permutation and diagonal rational scaling by powers of 2, 3 and 5, which are units modulo 31.

Use the construction of [KERNEL.md, §2](KERNEL.md) with degrees $(11,11,11)$ and $L=17$. The 33 monomials per pair are $x^{11-2u-e}y^e$, $0\le e\le6$, $u\ge0$, $2u+e\le11$. After division by $\prod x_i^{11}$ and substitution $y_i=x_i B_i(x_i^{-2})$ we have

$$
\sum_{n\ge0} t_3^n H_n(s,t),\qquad
t_i=x_i^{-2},\quad (s,t)=(t_1/t_3,t_2/t_3).
$$

Take all monomial coefficients of $H_n$ for $0\le n\le14$, and all Taylor coefficients at $(1,1)$ up to total orders $8,2,0$ for $n=15,16,17$. Retain all 49 rational coordinates in every case. The finite assertion is full row rank in each of the five matrices,

$$
49\left(\binom{17}3+45+6+1\right)=35868
\quad\text{rows on}\quad 33^3=35937\text{ columns}.
$$

We use the exact modular computations described in §5. No coordinate is removed. In particular no argument about forced relations on chains is required. The computation uses the formal basis $\alpha^i\beta^j$ over the residue field, with no assumption that the resulting algebra is a field.

## 3. Moving the Taylor centre

Suppose three points of one row have first centres $X_i$ in the union, with corresponding indices $d_i$. Write $T=\min X_i$. All $X_i$ lie between $N$ and $2N$ since the largest start is at most $(2-1/D)N$ and $D<N^{1/3}$. Put

$$
s_0=(d_3/d_1)^2,\quad t_0=(d_3/d_2)^2,\qquad
s=(X_3/X_1)^2,\quad t=(X_3/X_2)^2.
$$

These four quantities lie in $[1/4,4]$. Writing $X_i=(d_i/D)N(1+\Delta_i)$ gives $0\le\Delta_i\le N^{-1/3}$, hence

$$
\epsilon=\max(|s-s_0|,|t-t_0|)\le12N^{-1/3}\le16T^{-1/3}.
$$

The rational Taylor centre $(s_0,t_0)$ reduces to $(1,1)$ at both primes 11 and 31. Thus translating the partial layers preserves the certified rank modulo the relevant prime. If $v,w$ are the reduced denominators of $s_0,t_0$, the extra clearing factor at layer $n$ is $(vw)^n$, a unit there. Since $v,w\le(2D)^2$, this factor is at most $T^{4n/12500000}$. Translation also costs a factor of at most $4^n$ in each binomial estimate.

### New rows

Before translation work in the prime-radical basis. A clearing factor for the coefficients of order $n$ is

$$
D_n=7^{2n}60^{\lceil(2n+18)/7\rceil}.
$$

Indeed after multiplication by $7^{2n}$ each term has ratio-radical powers $e_i-2k_i$ with $0\le e_i\le6$ and $\sum k_i\le n$, by [SEVEN.md, §2](SEVEN.md). Their absolute exponents in the three prime radicals are at most $2(2n+18),2n+18,2n+18$, respectively. Reducing the exponents proves the claim. In particular all these factors are units modulo 31.

Cauchy's estimate at radius $1/128$ and Fourier inversion as in [KERNEL.md, §3](KERNEL.md) give the entry bound $2^{7n+18}$ before clearing for monomial coefficients. Each coordinate is a Fourier average over the 343 embeddings in the full prime-radical field divided by a positive basis monomial of size at least 1, as in [TRIPLES.md, §5](TRIPLES.md). The partial layers use at most 171 terms with binomial multipliers at most $2^{17}$. As $171\cdot2^{17}<2^{25}$, write

$$
b_n=7n+18+\operatorname{bits}(D_n)+25\,\mathbf1_{n\ge15},
\qquad \operatorname{bits}(z)=1+\lfloor\log_2 z\rfloor.
$$

For $q_n$ scalar rows in layer $n$ the unshifted Hadamard exponent is $16+\sum q_n(b_n+8)=7199145$. The sum $J=\sum_{n=15}^{17} n q_n=38612$ gives the translation cost. Thus we can use

$$
U=2^{7199145+2J}T^{4J/12500000}. \tag{3}
$$

As in [KERNEL.md, §3](KERNEL.md), take a nonsingular cleared maximal minor. Its determinant $M_*$ is a nonzero integer. The adjugate allows us to set one of the selected Taylor coefficients equal to $M_*$ in the constant coordinate with all others zero, by including the clearing factor of the target row on the right. The bound $U$ holds for both $|M_*|$ and the coefficient 1-norm of the resulting integer polynomial $P$, since the replacement column respects the row bounds.

### Previously certified rows

For the three earlier triples use the rational base matrix of [KERNEL.md](KERNEL.md), degrees $(13,13,13)$, $L=20$, with orders $15,5,0$ at the last three layers. The analogous bound from its §§3 and 6, using $n\le20$ for all 7,742 translated scalar rows, is

$$
U=2^{14693989+40\cdot7742}T^{80\cdot7742/12500000}. \tag{4}
$$

This repeats the translation estimate with the present denominator sizes, which can exceed the old height limit. We use the earlier **rank**, not an extrapolation of its spacing conclusion.

## 4. Evaluation and contradiction

Write $(h,k)=(8,2)$ in (3) and $(15,5)$ in (4). Set

$$
W=\max(X_3^4\epsilon^h,X_3^2\epsilon^k,1).
$$

Prescribe $M_*$ at the pure power of a largest deviation in layer $L-2$ or $L-1$, or at the constant in layer $L$, according to this maximum. Use the constant if $\epsilon=0$. With $d_*=11$ or 13 respectively we have

$$
P(X_i,Y_i)=\frac{\prod_i X_i^{d_*}}{X_3^{2L}}(M_*Z+R),
\quad |Z|=W,\quad |R|\le2^{500}U W(\epsilon+T^{-2}).
$$

Indeed the binomial sum in each partial layer has one further power of the deviation after removing the prescribed term. After extracting $W\epsilon$ the bound for a single such layer is $U\binom{n+2}2 2^{10n+18}$, including the factor $4^n$ from translation. The exponent 500 absorbs their sum. The higher tail is bounded by $U\sum_{n>L}\binom{n+2}2 2^{9n+18}T^{2L-2n}\le 2^{300}U T^{-2}$ as in [KERNEL.md, §4](KERNEL.md). Both choices of $U$ satisfy $2^{1000}U<T^{1/3}$. Hence $|R|<W/2$ and the value is nonzero.

All three degrees are odd. Thus the product of the three central gcds divides the value, and exceeds $T^{21/50}$ by [KERNEL.md, §8](KERNEL.md). The prefactor is at most $2^{39}/T$. It follows that

$$
1\le\frac{|P|}{\prod_i\gcd(X_i,Y_i)}
\le2^{1000}U\max\left(T^{3-21/50-h/3},
 T^{1-21/50-k/3},T^{-71/50}\right).
$$

For (3) the first two exponents both equal $-13/150$. For (4) they are both below $-1/3$. The needed strict inequalities at $\log_2 T\ge10^8$ are

$$
\begin{aligned}
7199145+2J+1000 &< (13/150-4J/12500000)\cdot10^8,\\
14693989+40\cdot7742+1000 &< (1/3-80\cdot7742/12500000)\cdot10^8 .
\end{aligned}
$$

Thus the upper bound is strictly below 1. This rules out a full triple in each of the seven groups and proves (2).

## 5. Reproduction

```sh
node cover.mjs
pwsh -NoProfile -File ./VerifyCover.ps1
```

[VerifyCover.ps1](VerifyCover.ps1) runs all 16 cases sequentially. In a fresh PowerShell session use `./VerifyCover.ps1 -Case (1..5)` for the first five or `./VerifyCover.ps1 -Case 1` for a single case. The rank calculation uses [CoverRank.cs](CoverRank.cs) and the existing [panel elimination](DiagonalRank.cs) on the transposed matrices in a fresh 64-bit PowerShell 7.6 process. Each of the first five cases stores about 1.29 GB for the matrix. The two earlier ranks are reproduced as described in [KERNEL.md, §7](KERNEL.md).

The new code reduces products by writing $\gamma=m\alpha^a\beta^b$. For a term $\alpha^i\beta^j\gamma^l$ use $i+al=7u+x$, $j+bl=7v+y$ with $0\le x,y\le6$. Its coordinate is $(x,y)$ with multiplier $m^l r_1^u r_2^v$ reduced modulo 31. In the convolution of the three series a fixed $l$ and output coordinate determine the two other input indices modulo seven. Hence each sum before reduction is at most $7\cdot30^4$. Bounds on the branch convolution, Taylor transform and panel update respectively are $18\cdot7\cdot29\cdot30^2$, $171\cdot30^3$ and $384\cdot30^2+30$. These fit signed 32-bit integers. Padding to 35,872 bytes plays no part in the rank.

[cover.mjs](cover.mjs) recomputes 16 sample row checksums per matrix by reducing through prime valuations, verifies the two partitions of the label set and checks the numerical margins. Checksums are test data. Full rank requires the complete panel eliminations.

## 6. Overlapping triples on shorter intervals

Replace the width in (2) by $N^{3/8}$ and impose the extra modulus 37 stated above. Thus the rational Taylor centre also reduces to $(1,1)$ at 37. The seven groups still apply. Moreover $(15,30,60)$ and $(5/3,10/3,20/3)$ are also excluded as full triples, by (4) applied to the other two rows of [KERNEL.md](KERNEL.md). We will use the following additional ordered triples. The notation $\gamma=m\alpha^a\beta^b$ is as in §5.

| Case | Ratios | $(a,b,m)$ | Residues at the certifying prime |
|---:|---|---|---|
| 6 | $15/4,60,15/2$ | $(-1,2,1/2)$ | $13,23,26$ |
| 7 | $5/3,6/5,12/5$ | $(1,2,1)$ | $12,26,21$ |
| 8 | $5/4,10,20$ | $(2,-1,2)$ | $9,10,20$ |
| 9 | $5/2,10,20$ | $(3,-2,2)$ | $18,10,20$ |
| 10 | $15/2,3,6/5$ | $(-1,2,1)$ | $23,3,26$ |
| 11 | $15/4,3,12/5$ | $(-1,2,1)$ | $27,3,21$ |
| 12 | $3/2,6,12$ | $(3,-2,2)$ | $17,6,12$ |
| 13 | $15/2,20,12/5$ | $(1,-2,2)$ | $23,20,21$ |
| 14 | $3/2,6,4/3$ | $(2,-3,2)$ | $17,6,22$ |
| 15 | $10/3,6/5,20/3$ | $(-2,-3,2)$ | $24,26,17$ |
| 16 | $5/3,3,15$ | $(1,2,1)$ | $12,3,15$ |

**Prime choice.** Case 6 uses 37. Every other case uses 31. With 31 the initial trial of case 6 found only 382 pivots in a panel of width 384 at zero-based offset 5,760. This establishes a loss modulo 31 and does not imply a loss over the rationals. A fresh elimination modulo 37 gives full rank. The change of prime requires the extra congruence in the union statement. To reproduce the failed control separately, run `./VerifyCover.ps1 -Case 6 -Control31` in a fresh process. This control is expected to return an error.

Each identity follows from the valuations at 2, 3 and 5. The first two vectors in each row are independent modulo seven because they have distinct projective labels, as in [TRIPLES.md, §5](TRIPLES.md). The basis and change-of-basis arguments of §2 apply.

**Rank assertions.** Take degrees $(9,9,9)$, $L=14$. Use all layers through 10 and Taylor orders $8,5,1,0$ in layers 11 through 14. Each of the eleven matrices has row rank

$$
49\left(\binom{13}3+45+21+3+1\right)=17444
\qquad\text{on}\qquad 26^3=17576\text{ columns}.
$$

In the transposed storage the stride is 17,456 bytes. The sample and rank procedures of §5 apply with these parameters, using the prime specified for each case. The largest residue of the ratios used in these eleven successful computations is at most 29. At prime 37 use 36 in place of 30 in the bounds of §5. In particular $7\cdot36^4<2^{31}$, and $2\cdot36^2<32767$ for the AVX2 fallback. In the product calculation $i+al$ and $j+bl$ are at least $-18$, so adding 21 before taking the residue modulo seven is sufficient. The same integer bounds apply.

**Spacing.** Now $\epsilon\le12 N^{-5/8}\le32 T^{-5/8}$. Use the bound of §3 with $b_n=7n+18+\operatorname{bits}(D_n)+25\mathbf1_{n\ge11}$ and with $q_n$ the current row counts. We have

$$
16+\sum q_n(b_n+8)=2921347,\qquad
J'=\sum_{n=11}^{14}n q_n=39200.
$$

Put $U'=2^{2921347+2J'}T^{4J'/12500000}$. In the evaluation of §4 take

$$
W'=\max(X_3^6\epsilon^8,X_3^4\epsilon^5,X_3^2\epsilon,1).
$$

Prescribe one pure power or constant corresponding to this maximum and kill the other listed coefficients. The new prefactor $\prod X_i^9/X_3^{28}$ is at most $2^{27}/T$. The four partial layers and the tail satisfy the same error bound $2^{500}U'W'(\epsilon+T^{-2})$. The inequality

$$
2921347+2J'+1000<(9/200-4J'/12500000)\cdot10^8
$$

ensures $2^{1000}U'<T^{9/200}$. This makes the error less than $W'/2$ and the evaluated integer nonzero. After division by the product of the three gcds, the four powers of $T$ in the upper bound $2^{1000}U'$ times their maximum are

$$
5-21/50-8\cdot5/8,\quad
3-21/50-5\cdot5/8,\quad
1-21/50-5/8,\quad
-1-21/50 .
$$

Each is at most $-9/200$. Hence the normalized value has modulus strictly below one, giving the contradiction.

**Finite label count.** Keep one of 2 and 4 and use the matching choice of case 4 or 5. For each of the $2^{21}$ subsets of the 21 labels, discard it if it contains all three elements of any forbidden triple. [cover.mjs](cover.mjs) performs this test by a bitwise intersection against each triple mask. The results are identical for the two choices.

| Forbidden triples used | Largest surviving size | Number at that size |
|---|---:|---:|
| Seven groups and the two other earlier triples | 14 | 1,296 |
| Those nine plus cases 6–9 | 13 | 1,647 |
| All twenty including cases 10–16 | 12 | 1,868 |

The first row applies at width $N^{2/3}$. The last two use width $N^{3/8}$. Since there is at most one collision per label, the last row proves the stated bound of 12. The surviving subsets only satisfy the combinatorial test. None is claimed to occur.

### An independent way to check the bound of 12

Call the seven rows in §1 $A$ through $G$, and number their entries in the order shown, writing $G=(4/3,12,*)$ so that the last position stands for the choice of 2 or 4. Write $U=(C_2,C_3,E_3)$ and $V=(E_1,F_1,F_3)$ for the two other earlier triples. Assume at most eight labels are missing. Every row must miss at least one, so at most one row can miss two.

First, the rows $A,C,D,E,F$ cannot each miss exactly one. Otherwise cases 8 and 9 force $D_2$ or $E_2$ to be missing, since at least one of $A_1,A_2$ occurs. If $E_1$ occurs, $V$ forces $F_1$ or $F_3$ to be missing, hence $F_2$ occurs. Case 7 then forces $D_3$ missing, hence $E_2$ missing. If $E_1$ is missing, $D_2$ must be missing. Either way $E_3,D_1$ occur, so $U$ requires an omission among $C_2,C_3$ and case 6 requires $C_1$ missing, a contradiction. This already rules out just seven omissions.

Consequently $B$ and $G$ have exactly one omission each. Cases 12 and 14 force $B_2$ to occur, since otherwise both $B_1,B_3$ occur and $G$ would lose both $4/3$ and 12. Put $S=A\cup\{D_2,E_2\}$. Cases 8 and 9 and the row $A$ force at least two omissions in $S$.

If $C_1$ occurs, case 10 forces $D_3$ missing. Cases 11 and 13 now require $F_2$ missing, since otherwise $D_1,D_2$ would also be missing, leaving three omissions in $D$. Counting the disjoint sets
$B,G,C,S,\{D_3\},\{F_2\},\{D_1,E_3\},V$
gives at least nine omissions, using case 6 for the penultimate set.

If $C_1$ is missing, count the disjoint sets
$B,G,S,\{C_1\},U,\{D_1,F_2\},\{F_1,D_3,F_3\}$
using cases 11 and 15 for the last two sets. There are already at least eight omissions, so equality must hold in each count. In particular $E_1$ occurs. Case 16 forces $C_2$ missing, so $E_3$ occurs by equality for $U$. Then $V$ needs $F_1$ or $F_3$ missing, forcing $D_3$ to occur. Case 7 forces $F_2$ missing, so $D_1$ occurs. Rows $D$ and $E$ now force both $D_2$ and $E_2$ missing, giving three omissions in $S$. This final contradiction proves the claim without relying on the subset enumeration.
