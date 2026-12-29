# Can the product ratios 3, 5 and 15 all occur at length seven?

**Erdős 677 · Research note for review · 29 December 2026**

## What is proved

Let $F(X)=X(X^2-1)(X^2-4)(X^2-9)$. Suppose there are three integer points

$$
F(Y_i)=r_i F(X_i),\qquad Y_i>X_i,\qquad
\{r_1,r_2,r_3\}=\{3,5,15\},
$$

ordered so that $h_i=\log_2 X_i$ satisfy $10^8\le h_1\le h_2\le h_3$. Put $H=h_3$ and $R=H/h_1$. No equal-LCM condition is needed in the proof.

**Theorem 1 (a necessary relation).** There is a nonzero integer vector $v$ with

$$
|v_i|\le 217H/h_i,\qquad
|v_1 h_1+v_2 h_2+v_3 h_3|\le 550000 R. \tag{1}
$$

In fact both $\sum_{v_i>0}v_i h_i$ and $\sum_{v_i<0}(-v_i)h_i$ are at most $217H$. Thus when $R$ is bounded, the three log heights are restricted to a finite collection of slabs of bounded thickness, independent of how high the points are. The restriction need not be informative near the lower cutoff. An explicit family excluded by (1) is given below.

**Theorem 2 (separation).** The following three inequalities cannot all hold:

$$
h_1\ge 2^{40},\qquad h_2/h_1\ge 2^{16},\qquad h_3/h_2\ge 2^{10}. \tag{2}
$$

The second theorem places no upper bounds on the two gaps. Its lower cutoff for $h_1$ is **larger** than the range of the previously reported searches. Neither theorem rules out all triples. In particular there is no reduction of the global bound of 21 in [SEVEN.md](SEVEN.md). If simultaneous occurrence could be excluded for these three ratios, their contribution could be lowered from three to two independently of the already treated pair 2 and 4.

## 1. A common construction

Use the branch in [SEVEN.md, §2](SEVEN.md) with $t_i=X_i^{-2}$ and $Y_i=X_i B_i(t_i)$, $B_i(0)=\alpha_i=r_i^{1/7}$. All logarithms are binary. Use degrees $d_i$ and the products of the monomials

$$
x_i^{d_i-2u-b}y_i^b,\qquad u\ge0,\quad 0\le b\le6,\quad 2u+b\le d_i.
$$

For $d\ge6$ their number in a single variable pair is $n(d)=\sum_{b=0}^6(1+\lfloor(d-b)/2\rfloor)$, between $3.5d-5.5$ and $3.5d$. Write $N=\prod n(d_i)$. A polynomial $P$ with integer coefficients in this basis has normalized series

$$
P\big((x_i,x_i B_i(t_i))_i\big)/\prod x_i^{d_i}
 =\sum_{\ell\in\mathbb N_0^3} L_\ell\,t^\ell,\qquad t_i=x_i^{-2}.
$$

Write $m=|\ell|_1$ and $w(\ell)=\sum\ell_i h_i$. The coefficient field $K=\mathbb Q(3^{1/7},5^{1/7})$ has degree 49. Indeed $T^7-3$ is Eisenstein at 3 and the field discriminant divides the polynomial discriminant up to sign, so 5 is unramified. At any prime over 5, $T^7-5$ is again Eisenstein. Any two of the three positive radicals generate $K$ because the third is their product or quotient. Their products of powers from 0 to 6 therefore form a basis.

Under each embedding,

$$
|L_\ell|\le \|P\|_1 3^{18}2^{16m},\qquad
D_m=7^{2m}15^{m+2}\ \text{clears denominators}
$$

in the basis in $3^{1/7}$ and $5^{1/7}$. Indeed the power series and denominator argument in [SEVEN.md, §2](SEVEN.md) applies to each factor. Before reduction each radical has exponents between $-2m$ and 12. The 49 embeddings give all independent choices of seventh roots, so Fourier inversion bounds each coordinate by the same estimate, as both radicals exceed one. In particular, if $L_\ell\ne0$, its real value satisfies

$$
|L_\ell|\ge D_m^{-49}(\|P\|_1 3^{18}2^{16m})^{-48}. \tag{3}
$$

This follows by taking the norm of the nonzero algebraic integer $D_m L_\ell$. For one monomial each cleared coordinate is bounded by $2^{26m+37}$.

To cancel the terms with $w(\ell)<cH$, use 49 rational equations per index, clearing each as above. With $M$ rows each of 1-norm at most $L$, an integral nonzero solution with coefficients at most $B$ exists if $B^{N-M}\ge(2L+1)^M$ by box counting. We always round a proposed $B$ up to an integer. All arguments below only use the existence of this polynomial. In particular no full-rank conjecture for a Taylor matrix is assumed.

## 2. First nonzero term and proof of Theorem 1

Take $d_i=\lfloor48H/h_i\rfloor$ and $c=72.1$. Then

$$
159^2\cdot 163\prod_i(H/h_i)\le N\le168^3R^2,\qquad
M\le \frac{49}{6}(75.1)^3\prod_i(H/h_i)<0.86N .
$$

Indeed $n(48)=163$ and $n(d_i)\ge159H/h_i$ for the other two pairs. The unit cubes based at the indices lie in the nonnegative simplex enlarged by $h_1+h_2+h_3\le3H$. In these rows $m<72.1R$, so $\log_2 N\le30R$ and $\log_2(2L+1)\le2200R$. We may take $B=\lceil 2^{15000R}\rceil$, giving $\|P\|_1\le 2^{15100R}$.

**Some coefficient with weight at most $216H$ is nonzero.** Select the minimum $u$ in the first variable present in $P$, then the minimum in the second among those terms. At these two indices, after substituting the branches, the remaining polynomial in the third pair has coefficients given by the corresponding sums against $\alpha_1^{b_1}\alpha_2^{b_2}$. These 49 constants are independent over $\mathbb Q$, so the polynomial is nonzero. Its $y_3$-degree is at most six, so it does not vanish identically on the geometrically irreducible septic (see [SEVEN.md, §4.2](SEVEN.md)). Its homogenization to degree $d_3$ has intersection multiplicity at most $7d_3$ at the chosen point at infinity by Bézout. The local parameter is $1/x_3$ and the normalized expansion uses its square. Thus some third index is at most $7d_3/2$. This gives the weight bound $(24+24+168)H$.

Choose a nonzero coefficient at minimum weight $w_0$. Here $m\le216R$, and (3) gives $|L_\ell|\ge 2^{-1000000R}$ since $\log_2 D_m\le2170R$ and $3^{18}<2^{29}$. At the integer triple $P$ vanishes. Indeed after factoring out $\prod X_i^{d_i}2^{-2cH}\le2^{-0.2H}$ the sum of absolute values is at most $2^{20000R}$. For clarity, for terms up to weight $217H$ use the coefficient bound and at most $(218R)^3$ indices. For the tail put $a=h_1$ and use, for $w>217H$,

$$
2^{-2(w-216H)}\le 2^{-H}2^{-w/217}\le2^{-H}2^{-ma/217}.
$$

After including $2^{16m}$ the sum over the three nonnegative indices is bounded by a product of geometric series, less than two apart from $2^{-H}$. This also bounds the tail after factoring at $w_0$.

If there is another nonzero coefficient at the same minimum, take the difference of the two indices. Otherwise some other nonzero coefficient must have weight at most $w_0+550000R$. Indeed, if all others had larger weight, their total after factoring at $w_0$ would be at most

$$
2^{20000R-1100000R}+2^{15100R+30-H}<2^{-1000000R},
$$

contradicting the zero evaluation. The difference of the two indices proves (1).

**A concrete excluded family.** Let $T\ge 2^{38}$. Consider the box in which each $h_i$ differs by at most $T/10^9$ from the corresponding entry of

$$
T(1,\ 1+1/500^2,\ 1+1/500).
$$

Here $R<1.01$, so $|v_i|\le219$. The dot product at the centre, multiplied by $500^2/T$, is an integer. If zero, reducing first modulo 500 forces $v_2=0$. Dividing by 500 and repeating gives $v_3=0$, then $v_1=0$. Thus the actual dot product has magnitude at least $T(1/500^2-657/10^9)>550000R$. This contradicts (1). The example concerns ranges of heights, not a search for integer points.

## 3. An auxiliary polynomial for Theorem 2

Assume (2). Write $S=H/h_2\ge1024$, so $R/S\ge65536$. This time use
$D=\lfloor17R\rfloor$, $E=\lfloor17S\rfloor$, $(d_1,d_2,d_3)=(D,E,16)$ and $c=26.5$. Then $D/E\ge65535$ and $E\ge17408$. We have

$$
N\ge51(59.48)^2RS,\qquad
M\le \frac{49}{2}RS\sum_{j=0}^{26}(26.502-j)^2<0.90N .
$$

Indeed $n(16)=51$ and for the third index $j$ the unit squares in the first two lie in the triangle enlarged by $h_1+h_2<0.002H$. Also $N\le51\cdot60^2 R^2$ and $m<26.5R$ in the selected rows, giving $\log_2(2L+1)\le44D$. The box count with $B=2^{400D}$ gives a nonzero polynomial with $\|P\|_1\le 2^{410D}$.

Substitute the third point and consider the result $f$ on the first two curves. It is not identically zero. A nonzero coefficient polynomial in the third pair has degree at most 16 and $y_3$-degree at most six. Its resultant in $y_3$ with the third curve is nonzero of norm below $2^{3000D}$ by the resultant bound in [SEVEN.md, §1](SEVEN.md). It cannot vanish at $X_3=2^H$ since $3000D<H$. The remaining monomials are independent on the product by the two monic equations in $y_1,y_2$.

### A rectangle of vanishing derivatives

The Taylor coefficients of $f$ in the local coordinates $x_1-X_1,x_2-X_2$ vanish for

$$
0\le i<D/64,\qquad 0\le j<E/64. \tag{4}
$$

To see this, on $|x_i-X_i|=X_i/2$ for the first two variables the normalized series of §1 gives

$$
|f|\le 2^{1000D-3H}.
$$

Indeed the degree contribution is at most $2^{50H+D+E}$ and the coefficient bound contributes $2^{410D+29+18m-2w}$ including the factors from the radii. All surviving terms have $w\ge26.5H$. Up to $w\le27H$ use $m\le27R$ and at most $(27R+1)^3$ indices. Beyond this use $2(w-26.5H)\ge w/27$ and sum a convergent product of three geometric series.

For a Taylor coefficient $p_{ij}$ in increasing order of $i+j$ inside (4), set $A_v=F'(Y_v)$, $B_v=r_vF'(X_v)$ for $v=1,2$. By [SEVEN.md, §4.2](SEVEN.md), for each variable $\gcd(A_v,B_v)$ divides a fixed integer $\Delta_v\le 2^{3000}$. We claim

$$
(A_1\Delta_1)^i(A_2\Delta_2)^j p_{ij}\in\mathbb Z .
$$

The one-variable argument applies simultaneously. In either choice of local parameter for each pair, denominators divide the product of the selected derivative powers with exponents $2i$ and $2j$ (the derivatives are $A_v$ for the horizontal parameter, $B_v$ for the vertical). All terms of componentwise smaller indices have vanished, so changing one parameter back from vertical to horizontal multiplies the coefficient by $(B_v/A_v)$ to the corresponding power, without lower terms. At each prime choose the parameter having the smaller derivative valuation independently in each pair. The stated factor clears the result.

Cauchy's estimate, $A_v<2^{20}X_v^6$ and (4) bound the logarithm of the absolute value of this integer, if nonzero, by

$$
1000D-3H+3021(i+j)+5(ih_1+jh_2)
\le1100D-(3-170/64)H<0.
$$

This proves (4) by induction.

### Eliminate the third point

Write the original $P$ as a sum over its 51 third-pair monomials with coefficients on the first two curves. Take a basis $f_1,\ldots,f_q$ of these coefficients from the list **over $\mathbb C$**, so $1\le q\le51$. Use the tangent derivations
$\delta_v=F'(y_v)\partial_{x_v}+r_vF'(x_v)\partial_{y_v}$ for $v=1,2$.

There are multi-indices $\nu_i$ of total order at most $i-1$, $1\le i\le q$, such that the mixed Wronskian

$$
W=\det(\delta_1^{\nu_{i1}}\delta_2^{\nu_{i2}} f_j)_{1\le i,j\le q}
$$

is nonzero on the product. Indeed, take the row spans over the complex function field of the product using all derivatives of total order at most $s$. They start at dimension one and eventually reach $q$, since the Taylor germs are independent at a regular point where the derivations are nonzero in their respective coordinates. A finite truncation suffices by finite dimensionality, and the change to iterated tangent derivatives is triangular. If two successive spans are equal, the span is closed under both derivations by the product rule and can never grow again. This proves the assertion by selecting independent rows in increasing order.

Replacing a suitable column by $f$ multiplies $W$ by a nonzero constant, since $f$ is a nonzero constant combination of the basis columns. The product rule and (4) imply that $W$ has zero Taylor coefficients throughout

$$
0\le i<D/80,\qquad 0\le j<E/80. \tag{5}
$$

Indeed $E/64-E/80=E/320>50$ and $D\ge E$. Return to the original determinant so that the coefficients do not depend on the third point.

Each derivation raises degree in its own pair by at most five. Thus the degrees of $W$ are at most $51D+6375\le52D$ and $51E+6375\le52E$. Its norm is at most $51!\,2^{51\cdot410D}(2^{14}D)^{1275}$ since $\|F'\|_1=260$ and each differentiated degree is at most $D+250$. Reduce both $y$-degrees to at most six by the two monic equations. The degrees do not increase and the norm increases by a factor at most $2^{11(52D+52E)}$, since each substitution of a seventh power costs at most $2^{11}$ and lowers the exponent by at least one. The reduced $W$ has integral coefficients, norm below $2^{30000D}$ and the same restrictions to the curves.

## 4. Two-variable multiplicity estimate

We give details to keep the constants uniform even when $E$ is arbitrarily large. Let $t$ be the rank of the coefficient matrix of the reduced $W$ in monomials of the two pairs. Then

$$
1\le t\le \sum_{k=0}^6(52E+1-k)=364E-14,\qquad t<D/180 .
$$

Choose $t$ independent coefficient polynomials $a_i$ on the first curve and $t$ independent coefficient polynomials $b_j$ on the second (columns and rows of the matrix). Thus $W=\sum c_{ij}a_i b_j$ with an invertible constant matrix $(c_{ij})$, by the invertible minor formula. Each basis polynomial has degree at most $52D$ or $52E$ as appropriate and norm below $2^{30000D}$.

### Wronskians with bounded coefficients

For either family form the one-variable Wronskian with row $j=0,\ldots,t-1$ given by

$$
F'(y)^{2j}\,[w^j]\,g(x+w,y(x+w)).
$$

Here $g$ denotes a basis polynomial and the branch is taken through the variable point $(x,y)$. This is a row scaling by a nonvanishing analytic function near our integer point of the ordinary divided derivative. The Wronskian is nonzero by independence, as in [SEVEN.md, §4.3](SEVEN.md). We claim its order at the respective point is bounded by

$$
\operatorname{ord}_{X_v} W_v \le 250000\,tD/h_v,\qquad v=1,2. \tag{6}
$$

For verification write $A=F'(y)$ and introduce the formal substitution $x\mapsto x+A^2w$, $y\mapsto y+A z(w)$ with $z(0)=0$. Write $F_i(x)=[u^i]F(x+u)$. The defining equation after subtracting the constant and dividing by $A^2$ is

$$
z=\sum_{i=1}^7 r_v F_i(x)A^{2i-2}w^i-\sum_{i=2}^7 F_i(y) A^{i-2} z^i .
$$

Its coefficients are integral polynomials. By induction $[w^j]z$ has degree at most $11j-5$ for $j>0$, using $7-i$ for the degree of $F_i$. The substituted row for $g$ has degree at most $\deg g+11j$ and norm at most $\|g\|_1\,2^{\deg g+80j}$. For the norm, use the sum of absolute coefficients weighted by $2^{-80j}$ in $w$. Iteration of the displayed equation starting at zero preserves the bound $2^{-40}$ for $z$: use $\|F_i\|_1<2^{14}$, $r_v\le15$ and $\|A\|_1<2^9$ in the two finite sums. The iterates stabilize coefficient by coefficient. Each substituted coordinate consequently has weighted norm below two. This normalization avoids a factor growing like $t!$ **per column**.

The determinant has degree at most $53tD$ and norm at most $t!\,2^{t(30000D+52D+80t)}<2^{30100tD}$. Its nonzero resultant with the relevant curve in $y$ has norm below $2^{250000tD}$, using the curve norm at most $2^{11}$. By the integral resultant identity, substitution of the analytic branch gives a univariate polynomial with a zero at $X_v$ of at least the Wronskian's order. Divisibility of its nonzero trailing coefficient by the corresponding power of $X_v$ proves (6).

### Contradiction

Let $b$ be the rank of the Taylor rows of the second family with orders $0\le j<E/80$. Then

$$
b\ge\min(t/2,E/81).
$$

Otherwise choose $t-b$ independent constant combinations that vanish to order at least $\lceil E/80\rceil$, and extend to a basis. For a Wronskian the resulting lower bound for the order is $(t-b)(\lceil E/80\rceil-b)$: order the independent germs with distinct increasing leading orders by elimination, with the last $t-b$ starting at least at $\lceil E/80\rceil$, and subtract $t(t-1)/2$ for the derivatives. This exceeds $tE/(2\cdot80\cdot81)$, contradicting (6) since $D/h_2\le 2E/h_1$.

By (5) these $b$ independent Taylor rows, multiplied by the invertible coefficient matrix, now give $b$ independent combinations of the first family that vanish to order at least $\lceil D/80\rceil$. Consequently

$$
\operatorname{ord}_{X_1} W_1\ge b(\lceil D/80\rceil-t+b)
\ge bD/144\ge tD/(144\cdot81\cdot364).
$$

Here $1/80-1/180=1/144$ and $b\ge t/(81\cdot364)$. This contradicts (6) since $2^{40}>250000\cdot144\cdot81\cdot364$, completing the proof of Theorem 2.

## 5. All dependent triples and what a count of 21 would require

For a length-seven ratio $r=2^i3^j5^k>1$ from [SEVEN.md](SEVEN.md), let $p_r=[i:j:k]$ be the corresponding projective point over $\mathbb F_7$. Retain either 2 or 4, deleting the other. The 21 labels are distinct projective points: signs identify opposite vectors, the last two coordinates lie between $-1$ and 1, and the first lies between $-2$ and 2. The labels for 2 and 4 give the same projective point. In either choice the point set is

$$
P_{ij}=[i:j:1]\quad(-2\le i\le2,\ -1\le j\le1),\qquad
D_i=[i:1:0]\quad(-2\le i\le2),\qquad E_*=[1:0:0].
$$

**Extension.** Theorems 1 and 2 hold with exactly their stated numerical bounds for **any three distinct collinear labels** from this set. We detail the changes so that the generalization does not assume integrality of the ratios.

- The field $\mathbb Q(2^{1/7},3^{1/7},5^{1/7})$ has degree 343 by successive Eisenstein arguments. The primes added later are unramified in the preceding field, since the discriminant of the product power basis has prime factors only among 7 and the primes already used. This also follows by taking the determinant of the tensor product of the embedding matrices at each step. The three exponent vectors span a two-dimensional subspace modulo seven. The 49 monomials with exponent representatives in $\{0,\ldots,6\}^3$ of this subspace span a field, since their span is closed under multiplication inside a field. Any two radicals of the triple generate it, with their 49 products of powers forming another basis. Fourier inversion in the full 343-dimensional field bounds the coordinates as before.
- In the expansion at index sum $m$, each of the three ratio radicals has an exponent in $[-2\ell_i,6]$ before reduction. Thus the absolute exponents of $2^{1/7},3^{1/7},5^{1/7}$ are bounded respectively by $2(2m+18),2m+18,2m+18$. Use $D_m=7^{2m}60^{\lceil(2m+18)/7\rceil}$. This clears the denominators after reducing to the chosen representatives, since $60=2^2\cdot3\cdot5$. We have $\log_2 D_m\le 7.4m+22$, and a cleared monomial coordinate is at most $2^{24m+51}$. Both row estimates of §§2–3 still hold: use $24m+51+\log_2 N+2$ for the log of twice the row norm plus one. For $m\le216R$ the denominator still has log below $2170R$.
- Write the equation of each curve as $aF(y)=bF(x)$ with coprime positive $a,b$, $ab\mid60$, $a+b\le61$. Its norm is at most $2^{13}$. The resultant in the third pair still has log norm below $3000D$. Use $A_v=a_v F'(Y_v)$, $B_v=b_v F'(X_v)$ and the corresponding tangent derivations with coefficients $a_v F'(y_v), b_v F'(x_v)$. The bounds in (4) are unchanged by [SEVEN.md, §4.2](SEVEN.md). In the mixed determinant use $2^{15}D$ per derivative. When reducing by the seventh-power relations multiply by $a_1^{52D}a_2^{52E}$ to clear denominators. Each reduction step costs at most a factor $2^{13}$ *including* clearing one $a_v$, by the curve norm bound. Unused powers of $a_v$ are covered by the same estimate, giving the factor $2^{13(52D+52E)}$. This preserves the $2^{30000D}$ norm bound and changes neither ranks nor orders.
- In §4 take $A=a F'(y)$, and replace the coefficients $r_v F_i(x)$ and $F_i(y)$ by $bF_i(x)$ and $aF_i(y)$ respectively. Their norms are below $2^{20}$ and $\|A\|_1<2^{14}$. Use weight $2^{-160j}$ and the bound $2^{-60}$ on the weighted norm of $z$. The same two sums preserve it, and both substituted coordinates still have weighted norm below two. The determinant estimate with $160t$ in place of $80t$ still gives $2^{30100tD}$ since $t<D/180$. With $2^{13}$ for the curve norm we still have $13\cdot53+7\cdot30100<250000$. This proves the extension.

### Necessary conditions on the full set

Suppose 21 large collisions occur. By [SEVEN.md](SEVEN.md) each of our labels occurs once, with one of 2 and 4. A height attached to a label is the log of the **first** centre $X=n+4$ in that collision. There are exactly **152 collinear triples** among the 21 labels. The largest subset containing none of them has size eight. Both statements follow by the finite enumerations in [triples.mjs](triples.mjs). One enumeration checks determinants and recursively extends subsets in increasing order only when the new point makes no triple. A second constructs projective lines by their normal vectors and uses bit masks. The counts by size starting at the empty set are

$$
1,\ 21,\ 210,\ 1178,\ 3468,\ 4360,\ 1726,\ 96,\ 9
$$

with zero thereafter.

A short way to see the maximum is to use the four lines through $E_*$ consisting of the line at infinity and the three horizontal rows. Without $E_*$ a subset avoiding collinear triples has at most two labels per line. With $E_*$ it has at most one additional label per line. Size eight is possible for the combinatorial condition alone, for example $D_{\pm2},P_{\pm1,-1},P_{\pm2,0},P_{\pm1,1}$.

**First consequence.** The 21 heights can be covered by at most nine intervals $[u,65536u)$. The heights below $2^{40}$ fit in one, since $65536\cdot10^8>2^{40}$. Greedily take the smallest remaining height and cover it and everything less than 65536 times it. The selected representatives above or at $2^{40}$ cannot contain a collinear triple by Theorem 2. Thus at most eight more intervals are used. This covering bound holds also for any subset of the 21 labels.

**Second consequence.** For each collinear triple choose one relation vector in (1), extended by zeros to all 21 columns, using the actual $R$ within that triple. The resulting integer matrix has rank at least **13** over $\mathbb Q$. Indeed, let $u_P$ denote the images of the 21 standard basis vectors in the quotient of $\mathbb Q^{21}$ by the row span. Any three with collinear labels are dependent. A basis extracted from the images has at most eight elements.

Moreover, either one of the chosen relations has support of size at most two, or the matrix has rank at least **19**. For the latter claim suppose every chosen relation uses all three positions. Any image on a labelled line then belongs to the span of any two other images on that line. Hence $u_{E_*},u_{D_0},u_{P_{00}}$ generate all the images, using first the line at infinity and the two axes and then horizontal lines.

Suppose these three generators were independent. Use them as coordinate vectors in the quotient over $\mathbb Q$. On the axes we have projective images $[x_i:0:1]$ and $[0:y_j:1]$ with $x_0=y_0=0$ and all other axis parameters nonzero, by full support. For $i,j$ both nonzero, the horizontal line through $E_*,P_{0j}$ and vertical line through $D_0,P_{i0}$ force the nonzero image $[x_i:y_j:1]$. Rescale the axes so $x_1=y_1=1$. Then $D_1$ has image $[1:1:0]$ by the line through $P_{00},P_{11}$ and the line at infinity. Lines of this direction give $x_{i+1}-x_i=y_{j+1}-y_j$ whenever both increments are in range. Thus $x_i=i,\ y_j=j$.

But the labels $P_{-2,0},P_{1,1},P_{2,-1}$ are collinear modulo seven, while their proposed rational images have determinant $-7$. This contradiction leaves quotient dimension at most two, as claimed. The argument concerns independence of the **integer coefficient vectors**. The inequalities in (1) are approximate; their right sides are not zero.

### Limits of the reduction

The [affine supplement](AFFINE.md) additionally limits ordinary distances, giving at most eight collisions with first centres in any interval $[N,N+N^{1/40000}]$ above the cutoff.

The conditions on real heights proved in §§1–5 alone are compatible. Taking all heights equal makes every difference of two of them zero, and (2) fails for every triple. Even distinct heights in a common interval of width one satisfy all the approximate pair relations. These are control examples for the inequalities, not points on the curves. A further argument must use information lost in the estimates, such as the leading coefficients when several terms have nearly equal weight.

The proposed degree-23 matrix has 421,875 columns and 413,364 rational coordinate rows through total index 35. Its dimension surplus does not prove a nonzero prescribed coefficient. The argument here replaces that assumption by a bound on the first surviving term. It leaves the case of cancellation among close weights open.

Run `node triples.mjs` to reproduce the rational margin checks and finite projective computations. The code does not test the original conjecture by searching for large points. All conclusions refer to large integral points. Extending the numerical application to all starts uses the external finite exclusions discussed in [SEVEN.md](SEVEN.md), which we have not repeated.
