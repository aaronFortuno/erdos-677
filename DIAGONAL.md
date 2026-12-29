# Using the exact coefficients near equal centres

**Erdős 677 · Length seven · Research note for review · 29 December 2026**

## Claim

Let $F(X)=X(X^2-1)(X^2-4)(X^2-9)$ and $(r_1,r_2,r_3)=(3,5,15)$. Suppose $F(Y_i)=r_i F(X_i)$ for integers $Y_i>X_i\ge4$. For $T=\min_i X_i\ge2^{100\,000\,000}$ we claim

$$
\max_i X_i - T > 2^{-600000} T^{4/7} > T^{13/23}. \tag{1}
$$

The last inequality follows from $4/7-13/23=1/161$ and $600000\cdot161<10^8$. The labels here are in **ratio order**, not height order. The proof uses the finite rank certificate [DiagonalRank.cs](DiagonalRank.cs). This strengthens the exponent $1/40000$ in [AFFINE.md](AFFINE.md) for this triple. It does not extend the improvement to all 152 triples or exclude a triple at arbitrary heights. In particular it leaves the global upper bound of 21 unchanged.

A direct consequence is that at most two of these three labels can occur with first centres $X=n+4$ in any interval $[N,N+2^{-600000} N^{4/7}]$, in particular $[N,N+N^{13/23}]$, for $N$ above the cutoff. By the individual bound of [SEVEN.md](SEVEN.md) the number of large equal-LCM pairs in such an interval over **all** ratios is at most 20, as 2 and 4 were already combined. No earlier exhaustive search below the cutoff is needed for either local statement.

## 1. Data at infinity

Use the notation of [TRIPLES.md, §1](TRIPLES.md). Write $\alpha=3^{1/7}$, $\beta=5^{1/7}$ and $\gamma=\alpha\beta$. The products $\alpha^a\beta^b$ for $0\le a,b\le6$ are a rational basis of the degree-49 field. The same is true of either $\alpha^i\gamma^j$ or $\beta^i\gamma^j$ in that range.

We use the polynomial basis of [TRIPLES.md](TRIPLES.md) with degrees $(d_1,d_2,d_3)=(12,11,12)$, $D=35$. Each monomial is a product of three factors $x_i^{d_i-2u_i-e_i}y_i^{e_i}$ with $0\le e_i\le6$, $u_i\ge0$, $2u_i+e_i\le d_i$. There are $37\cdot33\cdot37=45177$ such monomials. For a polynomial $P$ with these monomials and integer coefficients, write $t_i=x_i^{-2}$ and substitute $y_i=x_i B_i(t_i)$ with $B_i(0)=r_i^{1/7}$ as in [SEVEN.md, §2](SEVEN.md). Define

$$
\frac{P}{\prod x_i^{d_i}}=\sum_{\ell,m,k\ge0} L_{\ell m k}\,t_1^\ell t_2^m t_3^k
=\sum_{n\ge0} t_3^n H_n(s,t),
\qquad (s,t)=(t_1/t_3,t_2/t_3),
$$

so $H_n=\sum_{\ell+m+k=n} L_{\ell m k}s^\ell t^m$. These are homogeneous layers dehomogenized in the third variable.

The desired rational conditions are

1. $H_n=0$ identically for $0\le n\le14$.
2. For $n=15,16,17$, all coefficients of $(s-1)^p(t-1)^q$ in $H_n$ with $p+q\le\lfloor 9(18-n)/2\rfloor$ vanish.
3. $H_{18}(1,1)$ is a nonzero rational integer.

The first two conditions kill the low-order terms even when $s,t$ vary close to one. The last condition supplies a nonzero leading term. There are initially $49\left(\binom{17}{3}+\binom{15}{2}+\binom{11}{2}+\binom{6}{2}+1\right)=41944$ rational coordinates, including all 49 coordinates of the last value.

## 2. Two chains explain the rank loss

We give a characteristic-zero proof of all the omissions used in the certificate. For the first fifteen layers impose the remaining zero conditions **inductively in $n$**. Assume all previous layers vanish identically.

Consider the following restrictions of $P$, using the notation $P((x_1,y_1),(x_2,y_2),(x_3,y_3))$.

$$
\begin{aligned}
A(x,y,z)&=P((x,y),(y,z),(x,z)),& F(y)&=3F(x),& F(z)&=15F(x),\\
B(x,y,z)&=P((y,z),(x,y),(x,z)),& F(y)&=5F(x),& F(z)&=15F(x).
\end{aligned}
$$

In both cases the three original equations hold. In each restriction reduce the powers of $y,z$ to exponents at most six by its monic equations. The total degree does not increase and its parity stays odd. Reduction preserves values on the grid and derivatives along the respective chains. Write $A,B$ also for these reduced representatives.

**Leading part rule.** Both representatives have degree at most $d=D-2n$. Their homogeneous parts of degree $d$, evaluated at $(1,\alpha,\gamma)$ and $(1,\beta,\gamma)$ respectively, are

$$
\alpha^{d_2}H_n(1,\alpha^{-2}),\qquad
\beta^{d_1}H_n(\beta^{-2},1). \tag{2}
$$

Indeed follow $x$ to positive infinity on each chain. The substituted branches are the positive ones by monotonicity. Earlier layers vanish, so (2) gives the coefficients at $x^d$ and there are no higher powers. In the reduced representatives a highest nonempty homogeneous part cannot evaluate to zero at the respective limit vector, by the basis property and the fact that its $x$ exponent is determined by the two others. This proves the rule. In particular if $d<0$ the two restrictions vanish identically.

This also gives a **negative answer to the single-monomial interpolation test** proposed previously at degrees $(23,23,23)$. With those degrees and all layers through 34 zero, (2) gives two forced zeros of $H_{35}$ at positive points. A single surviving monomial of that layer cannot be prescribed. This argument uses the general rule with $D=69$, $d_1=d_2=23$ in place of the present degrees.

### 2.1 Omit 44 coordinates

Write $[a,b]$ for the scalar coordinate in $\alpha^a\beta^b$. A coordinate $[a,b]$ of $L_{\ell m k}$ contributes in (2) the monomials

$$
\alpha^{a+11-2m-b}\gamma^b,\qquad
\beta^{b+12-2\ell-a}\gamma^a. \tag{3}
$$

Exponents outside $0,\ldots,6$ in the first factor are reduced modulo seven, multiplying by a nonzero rational. For each of the two chains the coefficient in the respective basis of index $(i,j)$ must vanish whenever $i+j>d$.

Only $n=12,13,14$ require these omissions, with $d=11,9,7$. For each forbidden index $(i,j)$ omit one coordinate per chain using the following choices, with residues in $0,\ldots,6$ and $k=n-\ell-m$.

- For $A$ take $m=0$, $b=j$, $a\equiv i-11+b$, $\ell\equiv4(b+12-a)$ modulo seven.
- For $B$ take $\ell=0$, $a=j$, $b\equiv i-12+a$, $m\equiv4(a+11-b)$ modulo seven.

Each choice contributes a nonzero multiple of the corresponding forbidden basis element and has first residue zero on the other chain, where the second residue is at most six. Thus the omissions do not interfere. The counts for the two chains together are 2, 12 and 30. At $n=14$ there are three more omissions described next. They affect no forbidden index, so the 30 coordinates at this layer are still forced to be zero first.

### 2.2 Three more identities on the grid

At $n=14$ leave out the following three further scalar coordinates. Call their values $U,V,W$ in this order.

| $\ell$ | $m$ | $k$ | $a$ | $b$ |
|---:|---:|---:|---:|---:|
| 1 | 3 | 10 | 1 | 6 |
| 1 | 3 | 10 | 1 | 5 |
| 1 | 0 | 13 | 4 | 1 |

If all retained coordinates at this layer vanish, (3) and the leading part rule give precisely

$$
A_7=Uxz^6+Vxyz^5+9Wx^6z,\qquad
B_7=25Ux^5yz+25Vx^6z+5Wx^3z^4 . \tag{4}
$$

Here subscripts denote homogeneous parts. We prove that $U,V,W$ are all zero.

At each root $x$ of $F$, $A(x,0,0)=0$ since the second pair is $(0,0)$ and has odd degree parity. By (4) there is no pure $x^7$ term, so $A(x,0,0)$ is identically zero by degree. Similarly $B(0,0,z)=0$ at the seven roots and hence identically since its $z$-degree is at most six. Write the degree-one parts as $A_1=a_y y+a_z z$, $B_1=b_x x+b_y y$.

For $\sigma,\tau\in\{-1,1\}$ the polynomial

$$
R_{\sigma\tau}(x)= A(x,\sigma x,\tau x)-\sigma B(x,\sigma\tau x,\tau x)
$$

vanishes at all seven roots. There the original triples agree up to simultaneous sign changes within pairs, with only the sign $\sigma$ of the second pair affecting the value. Thus $R_{\sigma\tau}$ is a constant multiple of $F$. Its degree-seven coefficient from (4) is

$$
-24 U-24 V\sigma\tau+W(9\tau-5\sigma).
$$

Its linear coefficient is $\sigma(a_y-b_x)+\tau(a_z-b_y)$ and must be $-36$ times the degree-seven coefficient. Independence of the four characters $1,\sigma,\tau,\sigma\tau$ gives $U=V=0$ and

$$
a_y-b_x=180W,\qquad a_z-b_y=-324W.
$$

Finally differentiate the two chains at $x=0$, where $F'(0)=-36$. In the first chain $(y',z')=(3,15)$, in the second $(5,15)$. Only the differential in the second pair of the original polynomial can contribute at the origin by parity. Its first-chain direction is $(3,15)$ and its second-chain direction is $(1,5)$. Hence $3a_y+15a_z=3(b_x+5b_y)$, forcing $W=0$.

## 3. Finite certificate

After these 47 omissions the system has 41,897 scalar coordinates. The map from the monomial coefficients to these coordinates has full row rank over $\mathbb Q$. We use the following reproducible modular calculation.

Run [VerifyDiagonal.ps1](VerifyDiagonal.ps1) in a fresh 64-bit PowerShell 7.6 process from this repository. It compiles [DiagonalRank.cs](DiagonalRank.cs) in memory. The default prime is 43. The matrix is stored **transposed**, with 45,177 rows and 41,897 columns. The output is full column rank. The matrix needs about 1.90 GB plus working storage. This one rank computation suffices for (1) and for the $p=43$ case of (5). Use the second run as well for the $p=101$ case of (5).

- The branch series through order 18 are computed in $\mathbb F_p[A]/(A^7-r)$. The defining equation is checked at each order. The correction at one order is the residual multiplied by $A/(7r)$. For the three factors the elements $A$ stand for $\alpha,\beta,\alpha\beta$ in the algebra with $\alpha^7=3,\beta^7=5$. The products are accumulated directly in its 49-element monomial basis. No irreducibility over a finite field is needed.
- The shifts $u_i$ translate the indices. In the last four layers, the coefficient in the Taylor expansion at $(1,1)$ is obtained by weighting $L_{\ell m k}$ by $\binom{\ell}{p'}\binom m{q'}$ for Taylor index $(p',q')$. The computed order bound is $\min(n,\lfloor 9(18-n)/2\rfloor)$. The routine `Kept` deletes the specified scalar coordinates only.
- Elimination selects independent rows for each successive panel of columns, using exact field arithmetic. If $C$ denotes the selected invertible panel and $R$ the corresponding block to its right, the remaining rows are updated by adding their panel entries times $-C^{-1}R$ to their right block. The discarded panel columns are then zero on these rows. The last panel needs only the independence check.
- With prime 43, powers and residues are nonnegative and below 43. Products of three field entries reduce with factors at most 15 and have at most seven contributions per output coordinate for a fixed triple of series indices. The binomial transform accumulates at most $19^2$ products of three residues per coordinate. A panel of width 384 costs at most $384\cdot42^2+42$ per dot product. The pivot routine reduces each row multiplier and each normalized pivot entry before accumulation. All these intermediates fit signed 32-bit integers. The optional vector kernel uses the same dot products with exact byte inputs and 32-bit sums. Matrix rows are padded to a multiple of 16 bytes.
- The clearing factors of §1 of [TRIPLES.md](TRIPLES.md) are units modulo 43. Hence the rank proves the rational assertion by a nonzero minor. The omitted equations were proved redundant over the rationals. A modular rank loss alone would not have justified deleting any equation.

## 4. Nonzero leading term and explicit error

We sharpen the earlier absolute-value estimate just for this minor. On $|t|\le1/128$ write $B_i=\alpha_i C$ and use the defining equation of [SEVEN.md, §2](SEVEN.md) divided by $r_i$. On $|C-1|=1/10$, $|C^7-1|>0.45$ and the remaining terms have total modulus below
$\frac{14}{128}(1.1^5+1)+\frac{49}{128^2}(1.1^3+1)+\frac{36}{128^3}(1.1+1)<0.3$.
Thus Rouché gives a simple analytic branch throughout the disc for each conjugate, with $|B_i|<2$.

Let $q=41897$. Clear each retained row at layer $n$ by $D_n=7^{2n}15^{\lceil2n/7\rceil}\le 2^{7n+4}$. This suffices by the recurrence in [SEVEN.md, §2](SEVEN.md) applied as in [TRIPLES.md, §1](TRIPLES.md), since exponents before reduction of either radical are at least $-2n$ and positive powers need no clearing apart from the recurrence denominators. Cauchy's estimate with the improved radius and Fourier inversion bound the absolute value of each unscaled monomial coordinate by $2^{7n+18}$. Each Taylor row adds at most 190 terms with binomial multipliers at most $2^{18}$. For a row at layer $n$ this gives a bit bound $b_n=14n+22+26\,\mathbf{1}_{n\ge15}$, meaning that all entries have modulus at most $2^{b_n}$.

Choose an invertible integral $q$-column minor of the cleared system in the original orientation. Apply its adjugate to the vector which is $D_{18}$ in the constant field coordinate of $H_{18}(1,1)$ and zero elsewhere. Set coefficients outside the minor to zero. This yields an integral $P$ with all the prescribed zero conditions, including the omitted ones by §2, and

$$
H_{18}(1,1)=M,\qquad M\in\mathbb Z\setminus\{0\}.
$$

In fact $M$ is the determinant of the minor. Each coefficient of $P$ is a determinant with one column replaced by the scaled target, which obeys the same row bounds. Let $q_n$ count the retained rows in layer $n$, namely $49\binom{2+\min(n,\lfloor 9(18-n)/2\rfloor)}{2}$ minus $2,12,33$ at layers $12,13,14$ respectively. By Hadamard's inequality and $q<2^{16}$,

$$
\max(|M|,\|P\|_1)\le 2^{16+\sum q_n(b_n+8)}=2^{8241610}< 2^{8300000}.
$$

Assume now that the spread is at most $2^{-600000}T^{4/7}$. Then $T\le X_i\le 2T$ and

$$
s=(X_3/X_1)^2,\quad t=(X_3/X_2)^2,\qquad
\epsilon=\max(|s-1|,|t-1|)\le4\cdot2^{-600000}T^{-3/7}<1 .
$$

Factor the value at the three points in the form

$$
P=\frac{\prod_i X_i^{d_i}}{X_3^{36}}\,(M+\mathcal E).
$$

For $15\le n\le18$ the error contribution after removing $M$ has magnitude at most

$$
\|P\|_1 \cdot 190\cdot3^{18} 2^{16n+n}\,
X_3^{2(18-n)}\epsilon^{\lfloor 9(18-n)/2\rfloor+1}.
$$

This follows by the coefficient estimates of [TRIPLES.md, §1](TRIPLES.md) and summing the binomial coefficients. For $j=18-n$ set $a_j=\lfloor9j/2\rfloor+1$. The sum of the four contributions is at most

$$
2^{8300500}\max_{0\le j\le3} 2^{-600000a_j}T^{2j-3a_j/7}.
$$

Indeed $X_3\le2T$ and $4^{a_j}\le 4^{14}$, so the extra 500 bits more than cover all factors. The four exponents of $T$ in order are $-3/7,-1/7,-2/7,0$. The first three give at most $T^{-1/7}$ inside the maximum. For the last, $a_3=14$ gives $2^{-8400000}$. Thus the displayed bound is at most $2^{-99500}$.

For $n\ge19$ use $|s|,|t|\le4$ directly. The tail is at most

$$
\|P\|_1 3^{18}\sum_{n\ge19}\binom{n+2}2\,2^{18n} T^{36-2n}
\le 2^{8300500} T^{-2}
$$

by a geometric bound with ratio below one half. Hence $|\mathcal E|<1/2$. This gives

$$
0<|P|\le 2^{35} T^{-1}(2^{8300000}+1)<1 ,
$$

contradicting integrality and proving (1).

## 5. Neighbourhoods of other rational directions

The second rank run gives a further application at no extra interpolation cost. The following restriction uses either prime $p=43$ or $101$, with **the same prime for both coordinates**.

For the same three equations in the same order as in the claim, suppose $T=\min X_i\ge2^{10^8}$ and $\max X_i\le 2T$. For $s=(X_3/X_1)^2$, $t=(X_3/X_2)^2$ take rational numbers $s_0,t_0\in[1/4,4]$, each with numerator and denominator in $[1,B]$ for $B=T^{1/2000000}$. Require both denominators to be prime to $p$ and both numbers congruent to 1 modulo $p$. Then

$$
\max(|s-s_0|,|t-t_0|)>4T^{-9/20}. \tag{5}
$$

For example $s_0=87/44,\ t_0=44/87$ satisfy the congruence for 43 and the height condition already at the cutoff. The statement only treats the specified rational directions.

To prove this, keep all complete layers and change the centre of the partial Taylor conditions to $(s_0,t_0)$. If $u,v$ are their denominators, multiply each of these rows also by $(uv)^{18}$. The extra factor is a unit modulo $p$ and the new coefficients before this scaling agree modulo $p$ with the old ones. Thus the same rank suffices. For the second prime, the independent panel size is 256. The bounds for panel sums, products of three field entries and Taylor sums are respectively $256\cdot100^2+100$, $7\cdot15\cdot100^3$ and $19^2\cdot100^3$, all within signed 32-bit range. The defining-series convolution uses at most $19\cdot7\cdot15\cdot100^2$ per coordinate before reduction.

Only $49(105+55+15+1)=8624$ rows change. Their entries and the corresponding right-hand sides acquire an extra factor bounded by $4^{18}B^{36}$ in the determinant estimate, by the binomial formula. Applying the same adjugate argument gives a nonzero integer $M=H_{18}(s_0,t_0)$ and

$$
\max(|M|,\|P\|_1)
\le 2^{8241610+36\cdot8624} B^{36\cdot8624}
<2^{8600000}T^{0.156}.
$$

If (5) failed, the first four error contributions in §4 would gain at most another factor $4^{18}$ from the Taylor centre. The exponent before accounting for the new polynomial norm is $2j-(9/20)(\lfloor 9j/2\rfloor+1)\le-1/4$. Thus the total error is bounded by

$$
2^{8600600}T^{0.156}(T^{-0.25}+T^{-2})<1/2.
$$

The prefactor at the integer point is still at most $2^{35}/T$. The contradiction of §4 follows.

## 6. The forced zeros for two triples are incompatible

The two positive zeros in §2 are forced when **all** earlier layers vanish identically, as in the proposed test at layer 35 with degrees $(23,23,23)$. They need not be zeros of the particular $H_{18}$ from §4, since layers 15 to 17 there vanish only to specified orders at the chosen direction. The following reduction does not use the calculation in §3. It uses the count in [SEVEN.md](SEVEN.md), including its own rank checks.

Consider the four ratios $3,5,15,5/3$. In this section denote the first centre for ratio $r$ by $C_r$. At a count of 21 large collisions all four are present, with the same $C_3,C_5$ used in both triples by [SEVEN.md](SEVEN.md). Put $R=(C_5/C_3)^7$.

The two chain directions for the ordered triple $(3,5,15)$ give $R=3$ and $R=1/5$ in the limit. The same leading part argument applies to $(3,5/3,5)$ because the two independent radicals still generate the degree-49 field, and their product is the third radical. Its chain directions give $R=1$ and $R=3/5$. Indeed the first chain applies ratio 3 before $5/3$, starting at $C_5=C_3$. In the second it is $C_3$ that follows the step of ratio $5/3$ starting at $C_5$.

The distance between the two sets of limiting values is $2/5$. Therefore at least one of the following two inequalities holds.

$$
\operatorname{dist}(R,\{3,1/5\})\ge 1/5,\qquad
\operatorname{dist}(R,\{1,3/5\})\ge 1/5 .
$$

For **exact** chains this incompatibility can be seen directly without a size threshold. Put $S=F(C_5)/F(C_3)$. The first triple would give $S\in\{3,1/5\}$ and the second would give $S\in\{1,3/5\}$. This is impossible. In addition, at centres $X\ge100$ we have $1-14/X^2\le F(X)/X^7\le1$, so for a chain $|S-R|\le5\cdot14/(10000-14)<1/100$.

**Sufficient target for 20.** For each of these two triples it suffices to exclude points whose $R$ has distance at least $1/5$ from its own two limiting values, over *all* heights above the cutoff. The same hypothetical four points would have to violate one exclusion. This avoids having to settle the exact-chain case for either triple in isolation. We do not have these two exclusions. In particular (1) only treats a shrinking neighbourhood of equal centres. The forced zeros alone do not place a solution near either chain. For a count over all starts we would still need the earlier finite exclusions below the cutoff discussed in [SEVEN.md](SEVEN.md).

## Scope and reproducibility

The earlier control $X_i=L^2+iL$ for 21 distinct labels with $0\le i\le20$ in [AFFINE.md](AFFINE.md) no longer passes (1). Its spread is at most $20L$ while $2^{-600000}T^{4/7}>T^{13/23}>T^{9/16}\ge L^{9/8}$ above the cutoff, larger than $20L$ for $L>20^8$. This rules out that proposed configuration of first centres, without exhibiting any second centres.

For a new control take $L\ge 2^{10^8}$ integral and assign the labels in any order to

$$
X_i=L^4+iL^3,\qquad 0\le i\le20.
$$

These centres pass the spacing and direction tests above. Each pairwise distance is at least $L^3>(2L^4)^{4/7}$. Each squared ratio of distinct centres differs from 1 by between $1/(2L)$ and $60/L$. This is more than the tolerance $4T^{-9/20}$, while every other rational of the allowed height differs from 1 by at least $1/B\ge(2L^4)^{-1/2000000}>120/L$. The two log-height tests in [TRIPLES.md](TRIPLES.md) again allow these centres since their log heights differ by less than one.

The full affine estimate also allows them. Otherwise its parameter $U$ and coefficient bound $A$ satisfy $2^{110000}A^{37000}<U\le 3AL^4$, so $A<L^{1/8000}$. Equal slopes would give a difference at most $2A<L^3$. Distinct slopes give at least $(L^4-A)/A^3-2A>20L^3$. Again no $Y_i$ are provided. This example tests only the necessary inequalities, and says nothing about whether the original equations have such solutions.

Run each command from the repository root. The small arithmetic checks use Node.js and the two rank computations use separate PowerShell processes.

```sh
node diagonal.mjs
pwsh -NoProfile -File ./VerifyDiagonal.ps1
pwsh -NoProfile -File ./VerifyDiagonal.ps1 -SecondPrime
```

The expected small checks return 41,897 rows, 8,624 partial rows and 8,241,610 bits. Both modular runs should report `Full column rank: True`. The rank program uses a scalar fallback where AVX-VNNI is unavailable. The same slower path can be requested with `-Scalar`. No floating-point estimates of rank enter the proof.
