# A logarithmic bound per product ratio for arbitrary block lengths

**Erdős problem 677 · Research note for review · 29 December 2026**

For integers $k\ge7$, $n\ge0$, $m\ge n+k$ define

$$
P_k(n)=\prod_{i=1}^k(n+i),\quad M(n,k)=\operatorname{lcm}_{1\le i\le k}(n+i),
\quad x=2n+k+1,\quad y=2m+k+1.
$$

Call $(n,m)$ a collision if $M(n,k)=M(m,k)$. Its product ratio $r=P_k(m)/P_k(n)=b/a$ in lowest terms is greater than 1. Put $U_k=\operatorname{lcm}(1,\ldots,k)$ and $D_k=U_k/k$. Then $ab\mid D_k$. Indeed the defect $P_k(n)/M(n,k)$ is a multiple of $k!/U_k$ dividing $(k-1)!$, by counting multiples of each prime power, subtracting one if the count is positive. Its quotient by $k!/U_k$ divides $D_k$. The ratio of the two defects at a collision gives the assertion. As $U_k\le 4^k$ (see [the elementary bounds in the density note](DENSITY.md)), we have $1<r\le4^k$.

**Theorem.** Fix $k\ge7$ and a product ratio $r$. The number of collisions with this ratio and $x\ge 2^{60}k^5$ is at most

$$
4\left(\lceil 10\log_2 k\rceil+\lceil\log_2(32k)\rceil\right). \tag{1}
$$

The threshold on $x$ is unnecessary for sufficiently large $k$ by the polynomial-range exclusion discussed in §4. In particular, as $k\to\infty$ the total count over **all** starts and ratios is

$$
O(A_k\log k),\qquad A_k=\frac12\left(\prod_{p^v\parallel D_k}(2v+1)-1\right).
$$

Indeed $A_k$ counts the possibilities with $ab\mid D_k$ by choosing the signed valuation at each prime and retaining the half with ratio greater than one. The bound does not locate the last exception. Nothing here rules out an isolated collision. The [special result for length seven](SEVEN.md) is much sharper at that length.

The proof has two steps. An integer determinant and a curvature test allow at most four points each time the logarithm of the centre doubles. An auxiliary polynomial and a Wronskian prevent the logarithms of two very large centres from being arbitrarily far apart. All logs below are to base two unless written $\ln$. The notation $q$ and the coefficient letters in the local calculation below are independent of later polynomial variables.

## 1. The real branch

Write $F(X)=\prod_{i=1}^k (X+2i-k-1)$. Then

$$
F(y)=rF(x),\qquad \alpha=r^{1/k},\qquad 1<y/x<\alpha\le4.
$$

The upper bound follows since $F(X)/X^k$ is strictly increasing on $X>k$ by pairing opposite roots. We only need the branch in this range. Put $t=k^2/x^2$, $q=\alpha^{-2}$, $E=1-q$ and

$$
g(t)=-\frac1k\sum_{\rho>0:\,F(\rho)=0}\ln(1-\rho^2t/k^2)
=\sum_{j\ge1} g_j t^j .
$$

Thus $0\le g_j\le1/(2j)$. The normalized function $z=z(t)$ defined by $y/x=\alpha(1+Ez)$ satisfies

$$
\frac{\ln(1+Ez)}{E}=\frac{g(qt/(1+Ez)^2)-g(t)}{E}. \tag{2}
$$

It is analytic on $|t|\le2^{-8}$ with $|z|<1/4$. Indeed on $|z|=1/4$ the left side has modulus $>0.20$ by its power series. In the coefficient on the right,

$$
\frac{|q^j(1+Ez)^{-2j}-1|}{E}
\le j+\tfrac j2(4/3)^{2j+1}
$$

by $1-q^j\le jE$ and integration along the segment from 0 to $Ez$. Hence the right side is below $0.01$ in modulus. Rouché's theorem gives a unique simple root in this disc. On the real interval of interest the resulting positive $y>k$ is the required solution by strict increase of $F$.

### A uniform test for five points

Below $0\le t\le2^{-120}$. Write $a_1,b_1,c_1,d_1$ for the first four divided derivatives of $z$ at $t$, meaning $z^{(j)}(t)/j!$. Put

$$
P=2b_1^2-a_1c_1,\qquad Q=5b_1^3-5a_1b_1c_1+a_1^2d_1 .
$$

The inverse function $t=t(z)$ has divided derivatives of orders three and four equal to $P/a_1^5$ and $-Q/a_1^7$ respectively, by series inversion. We show that $a_1$ is nonzero and at least one of these two derivatives has no zero throughout the interval.

Here are the exact sign checks used in this step. With $u=1/k^2$, summation of even powers of the roots gives the formulas below. They can also be read off from $\sinh T/(k\sinh(T/k))=1+\sum_{j\ge1}g_j T^{2j}/(2j-1)!$.

$$
A=g_1=(1-u)/6,\quad B=g_2=(1-u)(3-7u)/60,
$$
$$
C=g_3=(1-u)(3-18u+31u^2)/126,\quad
D=g_4=(1-u)(5-55u+239u^2-381u^3)/360 .
$$

At zero, matching coefficients in (2) gives the following formulas, with $a',b',c',d'$ denoting the values of $a_1,b_1,c_1,d_1$ there.

$$
\begin{aligned}
a'&=-A,\\
b'&=E(a')^2/2-B(1+q)-2qAa',\\
c'&=Ea'b'-E^2(a')^3/3-C(1+q+q^2)\\
  &\quad +qA(-2b'+3E(a')^2)-4q^2Ba',\\
d'&=E(a'c'+(b')^2/2)-E^2(a')^2b'+E^3(a')^4/4-D(1+q+q^2+q^3)\\
  &\quad +qA(-2c'+6Ea'b'-4E^2(a')^3)+q^2B(-4b'+10E(a')^2)-6q^3Ca'.
\end{aligned}
$$

[The integer verifier](bands.mjs) proves the following inequalities for all $0\le q\le1$.

| Interval for $u$ | Inequality |
|---|---|
| $0\le u\le1/256$ | $(44+33q)P(0)/1000-Q(0)>2^{-28}$ |
| $1/225\le u\le1/49$ | $Q(0)-54P(0)/1000>2^{-28}$ |

These two intervals cover every integer $k\ge7$. To reproduce, run `node bands.mjs`. Subtract the right side from the left. The resulting polynomial has bidegree at most $(6,3)$. For the indicated interval $[l,h]$ and $j=0,\ldots,7$, substitute

$$
u=\frac{l+hV}{1+V},\qquad q=\frac{j+(j+1)W}{8(1+W)} .
$$

After clearing the positive denominators to degrees 6 and 3, all 28 coefficients are strictly positive in every case. The corners at infinity are covered by the positive leading coefficients. The script uses arbitrary-precision integers and checks 448 coefficients. There is no sampling of real parameter values.

Cauchy's estimate gives $|[t^i]z|\le 2^{8i}/4$. For each of the first four divided derivatives the change from zero on $[0,2^{-120}]$ is therefore less than $2^{-76}$, by summing the differentiated geometric series. The absolute values at zero are below 1 from the displayed formulas. Consequently $a_1<0$ throughout, and the changes in $P,Q$ are below $2^{-68}$. The sign tests give $\max(|P(0)|,|Q(0)|)>2^{-30}$. The corresponding function has no zero throughout this interval, as required.

## 2. At most four points when the log doubles

Let $U\ge2^{60}k^5$. Consider points with $U\le x\le U^2$, for the same $r$. The determinant of the four rows $(x_i^2,x_i y_i,y_i^2,1)$ for any four such points $x_1<\cdots<x_4$ is an integer. Divide each row by $x_i^2$ and multiply the last column by $k^2$ to obtain rows $(1,B(t_i),B(t_i)^2,t_i)$ with $B(t)=\alpha(1+Ez(t))$ and $t_i=k^2/x_i^2$. The new determinant has absolute value at most

$$
2^{70}t_1^3t_2^2t_3 .
$$

Indeed expand each row by powers of $t_i$. Repeated orders give a zero determinant. At orders $n_1,\ldots,n_4$ the coefficient determinant is bounded by $4!\cdot5^3\cdot 2^{8\sum n_i}$ by §1. For the distinct orders, assign the largest exponents to the largest $t_i$ to bound each product. The minimal decreasing tuple is $(3,2,1,0)$. Allowing all nonnegative increments gives the constant $(4!)^2 5^3 2^{48}\prod_i(1-2^8t_i)^{-1}<2^{70}$.

The original determinant has modulus at most

$$
2^{70}k^{10}\frac{x_4^2}{x_1^4x_2^2}\le 2^{70}k^{10}/U^2<1.
$$

All four-row minors vanish. Thus if there were five points there would be a nonzero vector orthogonal to all five normalized rows. Their $B(t_i)$ are distinct by §1. The relation must involve the last coordinate, so $t$ agrees at the five $z(t_i)$ with a polynomial of degree at most two in $z$. Repeated applications of Rolle's theorem would force both the third and the fourth derivatives of the inverse function to have zeros. This contradicts §1.

## 3. Two very large points cannot be too far apart

Suppose now that two collisions of the same ratio give points $(x,y)$ and $(X,Y)$ on $F(y)=rF(x)$ with

$$
h=\log_2 x\ge k^{10},\qquad \lambda=\frac{\log_2 X}{h}\ge32k .
$$

We derive a contradiction. This extends the two-point construction in [the length-seven note, §4](SEVEN.md) with degrees and constants uniform in $k$. We use only differentiation in the first variable. We can afford to clear larger denominators here, so no discriminant bound or global smoothness assumption is needed.

### 3.1. Irreducibility and elementary bounds

We recall the rational-power exclusion of Cheung Wang [1, §5]. Here $n=(x-k-1)/2\ge k^{6k}$. If $r=(b'/a')^d$ with $a',b'>0$ coprime and $d>1$ dividing $k$, put $j=k/d$. Then

$$
P_k(t)^{1/d}=t^j\sum_{\ell\ge0} c_\ell t^{-\ell}=Q_0(t)+E_0(t)
$$

where $Q_0$ is the polynomial part. From the product of the binomial series of $(1+i/t)^{1/d}$, $|c_\ell|\le k^{2\ell}$ and $d^\ell\ell!c_\ell\in\mathbb Z$. Indeed the number of weak compositions is bounded by the number $k^\ell$ of words, each term has modulus at most $k^\ell$, and clearing the factorial uses the multinomial coefficients. Some $c_v$ for $j<v\le k$ is nonzero, or taking the $d$-th power would make $P_k=Q_0^d$, impossible by simple roots. Take the first such $v$. Then $|c_v|\ge k^{-2k}$. For $t\ge k^{6k}$ the higher terms relative to the first in the tail and in its derivative are bounded in modulus by

$$
k^{4k}\sum_{l\ge1}(1+l)(k^2/t)^l\le6k^{4k+2}/t<1 .
$$

Thus $|E_0|$ is positive and decreasing and at most $2k^{2j+2}/t$. In $a'P_k(m)^{1/d}=b'P_k(n)^{1/d}$ the difference of the polynomial parts, multiplied by $d^j j!$, is integral of modulus at most $4k^{k+4j+2}/n<1$, using $a',b'\le4^k\le k^k$. This forces $a'|E_0(m)|=b'|E_0(n)|$, impossible since $b'>a'$.

A proper monic rational factor of $T^k-r$ of degree $l$ would have constant coefficient of modulus $r^{l/k}$. Then $k/\gcd(l,k)>1$ divides every valuation of $r$, the just excluded alternative. Thus $T^k-r$ is irreducible, and so is

$$
G(z,w)=aF(w)-bF(z)
$$

over $\mathbb Q$ by its leading form. It is also geometrically irreducible. It has a smooth rational point given by any pair of roots of $F$. The geometric components are permuted transitively by Galois, and a smooth point is on just one of them. In particular $[\mathbb Q(\alpha):\mathbb Q]=k$.

Use $\|\cdot\|$ for the sum of absolute coefficients. We have $\|G\|\le 2^{3k\log_2 k}$ by multiplying out the linear factors. For a polynomial $J\in\mathbb Z[z,w]$ not divisible by $G$, the nonzero resultant eliminating $w$ has norm at most $\|G\|^{\deg_w J}\|J\|^k$ by the Sylvester determinant. An integer root $z\ne0$ of multiplicity $v$ gives $|z|^v$ no greater than this bound, by removing any initial power of the variable and considering the constant coefficient. These elementary bounds are also used in [1, §5].

### 3.2. An auxiliary polynomial

Set $D=\lfloor\lambda\rfloor\ge32k$. Seek an integral combination $P$ of the monomials

$$
x^{6D-2u-i}y^i X^{3-2v-j}Y^j,\qquad
u,v,i,j\ge0,\quad i<k,
$$

all exponents being nonnegative. Their number $N$ lies between $6k(3D+1-k/2)$ and $6k(3D+1)$. Write $y=xB_0(x^{-2})$, $Y=XB_0(X^{-2})$, with $B_0(t)=B(k^2t)$ from §2. Expand $P/(x^{6D}X^3)$ as a series in $x^{-2},X^{-2}$. Impose zero coefficients at all indices $(l,m)$ with

$$
m=0,\ldots,5,\qquad
2l<(10.6-2m)D+\max(3-2m,0). \tag{3}
$$

There are at most $M=k(16.8D+8)$ rational equations, taking $k$ coordinates per index. We have $N-M\ge kD$, $M\le17kD$. Each retained index of the series satisfies

$$
6D-2l+(3-2m)\lambda\le-1.6D. \tag{4}
$$

In fact (3) uses the worst endpoints of $[D,D+1]$, and $m\ge6$ gives (4) automatically.

**Coefficient control.** Write $B_0=\alpha C_0$, and $F(z)=z^k f(z^{-2})$ with $f(0)=1$. Then

$$
C_0^k f(t\alpha^{-2}C_0^{-2})=f(t).
$$

For $s>0$ the coefficient $[t^s]C_0$ times $k^{2s-1}$ is an integral polynomial in $\alpha^{-2}$ of degree at most $s$. This follows by induction, since the linear coefficient for the unknown is $k$, unshifted nonlinear terms use at least two positive indices, and terms shifted by $j>0$ have nonnegative powers $C_0^{k-2j}$ and introduce $j$ powers of $\alpha^{-2}$.

At index $(l,m)$ of total order $s=l+m$ the powers of $\alpha$ in any normalized monomial range from $-2s$ to $k+2$. Thus the $k$ coordinates in the power basis are cleared by $k^{2s}(ab)^{2s+2}$. Each conjugate of $B_0$ is bounded by 5 when $|t|\le1/(256k^2)$. Indeed repeat (2) with the conjugate of $\alpha$ and its inverse square $q$ of modulus at most one. The estimates there use only $|q|\le1$ and $|E|\le2$ after shrinking the disc for $z$ to $|z|\le1/8$: on its boundary the left side has modulus $>0.10$, the right side is below $0.01$, and $|1+Ez|\le5/4$. The logarithm is taken by its series at 1. This gives the series with the prescribed conjugate constant term by uniqueness of the formal solution.

Cauchy's estimate and Fourier inversion on the conjugates now bound each uncleared coordinate by $5^{k+2}(256k^2)^s$. Indeed the conjugates differ in their constant terms by all the $k$-th roots of unity and the inverse Fourier transform divides the $j$-th coordinate by $\alpha^j\ge1$. For the constrained indices $s\le6D$. Including the clearing factor, every entry is below $2^{100kD}$ since $ab\le4^k$.

The $M$ or fewer integer rows therefore have norm at most $L=N2^{100kD}$. Taking $U=2^{2000kD}$ gives $U^{N-M}\ge(2L+1)^M$. There are more integer vectors in $[0,U]^N$ than possible images under the matrix, so subtraction gives a nonzero polynomial with

$$
\|P\|\le 2^{2001kD}.
$$

### 3.3. High vanishing order at the first point

Hold $X,Y$ fixed and put $p(z)=P(z,zB_0(z^{-2}),X,Y)$. On $|z-x|=x/2$ we have

$$
|p(z)|\le 2^{2200kD} x^{-1.6D}. \tag{5}
$$

For details, a term at $(l,m)$ is bounded by

$$
\|P\|5^{k+2}(256k^2)^{l+m}2^{6D+2l}x^{6D-2l}X^{3-2m}.
$$

For each $m\le5$ start at the first index $l$ outside (3), where $l+m\le6D$. For $m\ge6$ start the double sum at $(0,6)$. Apply (4) at these initial terms. The geometric ratios are at most $1024 k^2/x^2$ and $256 k^2/X^2$, which proves (5).

With $A=aF'(y)\ne0$, for each $l\ge1$ the Taylor coefficient $p_l=[t^l]p(x+t)$ satisfies $A^{2l-1}p_l\in\mathbb Z$. Indeed, expand $G(x+t,y+\sum_{j\ge1}b_jt^j)=0$ recursively. The linear term to solve for $b_l$ is $Ab_l$. Nonlinear terms of order $l$ with $s\ge2$ factors have denominator dividing $A^{2l-s}$ by induction. Substitution into the integral polynomial $P$ preserves the asserted denominator. The constant term is integral too.

Since $|A|\le4^k k(5x)^{k-1}\le2^{5k}x^{k-1}$, Cauchy's estimate applied to (5) for $0\le l\le s_0=\lfloor D/(2k)\rfloor$ yields

$$
|A^{2l}p_l|\le 2^{2200kD+(10k+1)l} x^{-1.6D+(2k-3)l}
\le 2^{2300kD}x^{-0.6D}<1 .
$$

Consequently $p$ has a zero of order at least $s_0+1$ at $x$.

### 3.4. The multiplicity contradiction

After specializing the second pair to $X,Y$ the resulting polynomial in the first pair is nonzero. A nonzero coefficient polynomial in the second pair of degree at most three cannot vanish at $X,Y$, since its resultant with $G$ is nonzero and of norm at most $2^{2010k^2D}<X$. The specialized polynomial has degree in the second coordinate of the first pair below $k$, so is nonzero on the curve as well.

The six monomials in the second pair have coefficient functions on the first curve. Choose from them a basis $f_1,\ldots,f_\nu$ of their span over $\mathbb C$, $\nu\le6$. Form the Wronskian

$$
\delta=a F'(w)\partial_z+bF'(z)\partial_w,\qquad
W=\det(\delta^{i-1} f_j)_{1\le i,j\le\nu},
$$

where $b$ is the numerator of $r$. This determinant is not identically zero on the curve. The operator is tangent and is a nonvanishing analytic multiple of ordinary differentiation near the first point. Independent analytic germs have a basis with distinct leading orders by elimination, giving a nonzero leading Wronskian coefficient by the Vandermonde determinant. Independence of germs follows from irreducibility. Changing the derivation multiplies that determinant by a nonzero function.

Replace a column by the specialization of $P$, choosing a column with nonzero coordinate in the basis expansion. This multiplies the determinant by a nonzero constant. The specialization and its first $\nu-1$ derivatives have a common vanishing order at least $s_0+2-\nu\ge D/(4k)$ at $x$. Therefore the original $W$ vanishes there to at least that order.

Each application of $\delta$ increases the degree by at most $k$ and multiplies the norm by at most $2^{3k\log_2 k}k\cdot 7D$ during the first five derivatives. Hence

$$
\deg W\le36D+15k\le37D,\qquad
\|W\|\le6!\,2^{6\cdot2001kD}(2^{3k\log_2 k}7kD)^{15}<2^{12200kD}.
$$

The resultant of $G,W$ in $w$ is nonzero and has norm below $2^{13000 k^2D}$. The resultant identity on the analytic branch gives a root at $x$ of multiplicity at least $D/(4k)$. But $x^{D/(4k)}\ge2^{k^9D/4}>2^{13000k^2D}$ for $k\ge7$. This contradiction proves the separation assertion.

## 4. Counting the points

Write $h=\log_2 x$. From $60+5\log_2 k$ up to $k^{10}$, at most $\lceil10\log_2 k\rceil$ intervals of the form $[h_0,2h_0]$ suffice. Beyond $k^{10}$, if there are any collisions, take the least such $h$. By §3 all remaining log heights for this ratio are less than $32k$ times that one. At most $\lceil\log_2(32k)\rceil$ further intervals suffice. Section 2 gives at most four points per interval, proving (1).

For sufficiently large $k$ the [polynomial-range consequence of the first note](PROOF.md) excludes $n$ below the threshold of (1). In fact its bound $Z(k)$ eventually exceeds $2^{60}k^5$. An alternative is [1, Theorem A] for $\ln k\ge22000$, which excludes $m\le k^6$ for $n\ge1$. Indeed $y<4x$ and $x<2^{60}k^5$ would then give $m<2^{61}k^5<k^6$. For $n=0$, $M(m,k)\ge k\binom{2k}{k}>4^k\ge M(0,k)$ by the defect bound. The strict inequality holds at $k=4$ and the ratio to $4^k$ increases by the factor $(2k+1)/(2k)$ at each step. Thus the asymptotic count holds over all starts.

### Small lengths with a reported finite exclusion

For $k=8,9,10$, [1, Theorem G] reports that there is no collision for $x<2^{65537}$. Taking this calculation as input, replace the first interval count by $\lceil\log_2(k^{10}/65537)\rceil$. The count of intervals in the last range is unchanged.

| $k$ | $D_k$ | $A_k$ | intervals below $k^{10}$ in log height | later intervals | per ratio | all ratios |
|---:|---:|---:|---:|---:|---:|---:|
| 8 | 105 | 13 | 14 | 8 | 88 | 1,144 |
| 9 | 280 | 31 | 16 | 9 | 100 | 3,100 |
| 10 | 252 | 37 | 18 | 9 | 108 | 3,996 |

These are upper bounds for the total number of pairs, allowing arbitrarily large second starts. We have not repeated the large computations in [1]. The theorem (1) itself does not use them.

## Context and limitations

1. E. Cheung Wang, [Equal LCMs of disjoint blocks](https://github.com/Ethan-prog-netizen/erdos-677-partial-results-2026-12/blob/main/ep677/Erdos_677_Partial_Results.tex). See §§1 and 5 for the defect and rational-power arguments. Section 8, Theorem H, gives a general count by a quadratic lift and the quantitative subspace theorem. Its term $2kT_k$ per ratio for large points has order $k\log k\log\log k$. Here we use an integer determinant with a test on the real branch and a uniform version of the argument of [our third note](SEVEN.md).
2. The finite computation in the present proof verifies signs of two explicit polynomials on real rectangles. It is independent of searches over $n,m$. The fixed small-height range for any particular $k$ is outside (1) unless separately excluded. This AI-assisted note makes no priority claim. See [the project overview](README.md) for attribution and review status.
