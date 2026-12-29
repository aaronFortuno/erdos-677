# Four ratios in one affine system

**Erdős 677 · Length seven · Research note for review · 29 December 2026**

## 1. A wider range with at most three collisions

Put $F(x)=x(x^2-1)(x^2-4)(x^2-9)$ and $M(n,7)=\operatorname{lcm}(n+1,\ldots,n+7)$. Assume $N\ge2^{10^8}$. For any one row of the table, at most **three** integer pairs $0\le n$, $m\ge n+7$, $M(n,7)=M(m,7)$ have first centre $X=n+4$ in the entire union

$$
\bigcup_{\substack{1\le a\le B\\a\in\mathbb Z}} [aN,aN+N^{1/b}]. \tag{1}
$$

| $b$ | $B$ | Number of intervals at $N=2^{10^8}$ |
|---:|---|---:|
| 28,200 | $1$ | 1 |
| 28,500 | $N^{1/10000000}$ | 1,024 |
| 29,000 | $N^{1/5000000}$ | 1,048,576 |
| 30,000 | $N^{1/2000000}$ | 1,125,899,906,842,624 |

Only the first centres are restricted. In particular the second row improves the exponent $1/38000$ of [POLYNOMIAL.md](POLYNOMIAL.md) while keeping its full range of multiples. The last row increases both width and range of multiples. These intervals are widely separated. This result gives no improvement of the bound of eight at width $N^{41/100}$ from [EIGHT.md](EIGHT.md).

In fact, four integer points $F(Y_i)=r_i F(X_i)$, $Y_i>X_i\ge4$, with $r_i\in\mathcal R=\{2^i3^j5^k>1: |i|\le2,\ |j|,|k|\le1,\ i,j,k\in\mathbb Z\}$ from [SEVEN.md](SEVEN.md) and four distinct projective labels $[v_2(r_i):v_3(r_i):v_5(r_i)]$ over $\mathbb F_7$ as in [TRIPLES.md, §5](TRIPLES.md) cannot have their four $X_i$ in (1). This includes $(5/4,5/2,6/5,15/4)$ and both kinds of product identities in [EIGHT.md, §6](EIGHT.md). No product identity is needed here. The uniqueness and label reduction in [SEVEN.md](SEVEN.md) then give the claimed collision count. We need no finite search below the cutoff.

## 2. Variables and coefficient boxes

Assume four such points exist. Use the affine construction of [POLYNOMIAL.md, §§1–3](POLYNOMIAL.md). Choose $a_i$ from (1), put $T=\lfloor\min_i X_i/a_i\rfloor$, and order the points so the first attains the minimum. Set

$$
A=2N^{1/b},\quad c_i=X_i-a_iT,\quad h_i(Z)=a_iZ+c_i.
$$

Then $N-1\le T$, $0\le c_1<a_1\le B$, and all $0\le c_i\le N^{1/b}+B\le A$. Write $y_i(Z)$ for the positive branches solving $F(y_i)=r_i F(h_i(Z))$ near positive infinity. By monotonicity these give the required $Y_i$ at $T$.

Use monomials $Z^j\prod y_i^{e_i}$ with $0\le e_i\le6$, $j\ge0$. Define

$$
k=j+e_1,\qquad f=e_2+e_3+e_4,\qquad v=233/20.
$$

Keep $f\le11$, $k+f\le23$ and assign weight $w=f+\max(0,k-12)$. In particular $w\le11$. Each input coefficient varies independently from 0 to

$$
\left\lfloor 2^{150} B^{33} A^{v-w}\right\rfloor .
$$

There are $C=24402$ columns and $\sum w=192129$. Indeed for fixed $k,f$ the multiplicity is $\min(7,k+1)$ times the coefficient of $x^f$ in $(1+x+\cdots+x^6)^3$. The extra charge for $k>12$ keeps high powers of the base variable from dominating every output estimate.

We require all nonnegative Laurent powers $Z^p$, $0\le p\le23$, to vanish on the positive branches. The coefficients lie in the field of the four positive seventh roots of the ratios, of degree at most $7^3=343$ since only primes 2, 3 and 5 occur. There are at most $M=24\cdot343=8232$ rational conditions. We bound these using prime-radical coordinates with exponents between 0 and 6.

## 3. Separating the leading polynomial from the correction

Let $u=1/Z$, $\phi_i=a_i+c_i u$, $\alpha_i=r_i^{1/7}$, and $B_i(t)$ be the branch of [SEVEN.md, §2](SEVEN.md) with $B_i(0)=\alpha_i$. The monomial divided by $Z^{k+f}$ is

$$
G(u)=\prod_i \phi_i^{e_i} B_i(u^2/\phi_i^2)^{e_i}.
$$

We seek the coefficient of $u^m$ where $m=k+f-p$. For $m<0$ it is zero. Otherwise $m\le23-p$. Split $G=G_0+(G-G_0)$ where $G_0=\prod_i(\alpha_i\phi_i)^{e_i}$.

**Leading polynomial.** In any embedding the coefficient of $u^m$ in $G_0$ is bounded by

$$
2^{34}B^{17} A^{\min(f,m)}.
$$

Indeed $e_1+f\le17$, $|\alpha_i|<2$, and the binomial multipliers sum to at most $2^{17}$. Only the last three factors can use the large offsets, since $c_1\le B$.

**Correction.** On $|u|\le R=1/(32A)$ we have $31/32\le|\phi_i|\le2B$ and $|u^2/\phi_i^2|\le1/(961A^2)$. Under every embedding the branches are analytic and bounded by 2 on $|t|\le1/128$ by [DIAGONAL.md, §4](DIAGONAL.md). Summing their Cauchy bounds for the positive orders gives

$$
|B_i(u^2/\phi_i^2)-\alpha_i|\le\frac{256}{961-128} A^{-2}<A^{-2}.
$$

Telescoping the product of at most 17 branch factors gives $|G-G_0|\le2^{38}B^{17}A^{-2}$. Its coefficient of $u^m$ is bounded by $2^{38+5m} B^{17}A^{m-2}$. The gain of two powers is used even for a coefficient far down the series.

Both estimates pass to prime-radical coordinates by Fourier inversion in the full degree-343 field as in [POLYNOMIAL.md, §2](POLYNOMIAL.md). A common integer clearing factor for the row of power $p$ is

$$
D_p=7^{23}60^7\prod_{i=1}^4 a_i^{23-p}
<2^{107} B^{4(23-p)}.
$$

Indeed the branch indices $l_i$ satisfy $2\sum l_i\le m$. Clearing $7^{2\sum l_i}$ leaves powers of the ratio radicals with sum of absolute exponents at most $17+2\sum l_i\le40$, before reducing in the prime radicals. The factor $60^7$ suffices by the valuation bounds of [POLYNOMIAL.md, §2](POLYNOMIAL.md). A negative exponent $-z$ of $\phi_i$ costs at most $a_i^{z+t}$ for coefficient $t$, and $z+t\le2l_i+t\le m$. The clearing factor is independent of the column.

After including the input coefficient the two exponents of $A$ are bounded using

$$
\begin{aligned}
-w+\min(f,m)&\le\min(0,12-p),\\
-w+m-2&\le12-p-2.
\end{aligned}
$$

Thus set $b_p=\max(\min(0,12-p),10-p)$. We have $\sum_{p=0}^{23} b_p=-11$ and $v+b_p>0$. Each integer output has at most

$$
2^{150+280} B^{33+17+4(23-p)} A^{v+b_p}
$$

possible values. Here $38+5\cdot23+1+107+15+2\le280$ accounts for the two terms, clearing, fewer than $2^{15}$ columns and both signs including zero.

## 4. Counting and evaluating

The lower bound for the base-two logarithm of the number of input vectors exceeds the upper bound for the output count by

$$
\begin{aligned}
&150(C-M)-280 M\\
&\quad+(33(C-M)-63M)\log_2 B\\
&\quad+\left(v(C-M)-192129+343\cdot11\right)\log_2 A\\
&=120540+14994\log_2 B+\tfrac{49}2\log_2 A>0.
\end{aligned}
$$

Here $\lfloor x\rfloor+1>x$ on each input coordinate. An unsplit Cauchy estimate with $A^m$ instead would put $12-p$ in place of $b_p$. Its sum would be 12 and the coefficient of $\log_2 A$ in this comparison would be $-7864.5$, so that simpler estimate would fail to prove the required inequality uniformly.

With the split estimate, subtraction gives a nonzero polynomial $P$ with the required zero conditions and the same individual size bounds. Its coefficient 1-norm is below $2^{165}B^{33}A^v$.

For the tail, $|G|\le2^{34} B^{17}$ on the same circle. All monomials normalized by $Z^{23}$ enjoy this bound since $R\le1$. All orders through 23 vanish in the combination. As $TR\ge2$, summing the remaining series gives

$$
|P(T,Y_1,\ldots,Y_4)|\le 2^{320} B^{50} A^{v+24}/T<1.
$$

The first inequality uses $1+165+34+5\cdot24=320$. Thus this integer vanishes.

Now write $r_i=p_i/q_i$ in lowest terms. Take the product of $(\prod q_i)^6 P(Z,y_1,\ldots,y_4)$ over the 2,401 root tuples. This is a **nonzero** integer polynomial in $Z$ by the independence and integrality arguments of [POLYNOMIAL.md, §§1–2](POLYNOMIAL.md). Its value at $T$ is zero, so $T$ divides its lowest nonzero coefficient. On $|Z|=1$ all roots have $|y_1|\le16B$ and $|y_i|\le16A$ for the other three by the elementary root bound there applied with $|h_i|\le2B$ or $2A$ (also directly, $|y_i|\le3+2(|h_i|+3)$). The powers $A^f$ are paid for by the column weights. Since each $q_i<8$ and $150+15+4\cdot17+72=305$, Cauchy's inequality gives

$$
\log_2 T\le2401(310+39\log_2 B+v\log_2 A)<\log_2 N-1,
$$

a contradiction. Both strict numerical comparisons are affine in $\log_2 N$ after taking logs. At $10^8$ the right side of the upper estimate for $\log_2 T$ is less than $99970000$ in every row of (1). The tail exponent before division by $T$ is below $130000$. The ratios of these bounds to $\log_2 N$ decrease thereafter. [four-affine.mjs](four-affine.mjs) checks the inequalities by integer arithmetic.
