# Exact field ranks at order twelve via a cubic

**Erdős 677 · Length seven · Research note for review · 29 December 2026**

For either ordered quadruple of [TWELFTH.md](TWELFTH.md), put
$$
r_a=\dim_K\operatorname{span}_K B_8 D^4(W_a).
$$
Then
$$
 (r_{47},r_{46},r_{45})=(982,985,990).
$$
The new assertions are the first two upper bounds. The lower bounds and the third equality are from [TWELFTH.md](TWELFTH.md). All three concern the span over the radical field. The first two upper bounds also hold if we allow arbitrary coefficients in that field on **all** degree-50 monomials satisfying the individual and pair ceilings below.

## 1. Inverted coordinates

Set $h=0$ for start 47 and $h=1$ for start 46. By §§1–2 of [TWELFTH.md](TWELFTH.md), every exponent vector $v$ in a surviving layer satisfies
$$
 v\le b=(17+h,18,18,18),\qquad
 v_i+v_j\le\begin{cases}31&i=1,\\32&i>1\end{cases}\quad(i<j).
$$
The pair ceilings for start 46 also hold at 47 by inclusion. In the variables $y_i=1/t_i$, write $H=t^b R(y)$. Define $U_e(c,h)$ to be the span of degree-$e$ monomials in four variables whose exponents $w$ satisfy
$$
 w_i+w_j\ge c+h\,{\bf1}_{i=1}\qquad(i<j).
$$
We have $R\in U_{21+h}(4,h)$. Each application of $D$ preserves the prefactor and applies $\sum_i(b_i y_i-y_i^2\partial_{y_i})$ to the remaining polynomial. Thus the relevant output before jet evaluation belongs to
$$
 U=U_d(4,h),\qquad d=25+h.
$$
Coordinate inversion and multiplication by the prefactor are invertible on local jets since the six points have no zero coordinates. We will bound even the image of this whole space $U$.

Write $s=(1,1,\epsilon,-1)$ as in [TWELFTH.md](TWELFTH.md), $u_i=\alpha_i^{-2}$ and set
$$
 L=\sum_i s_i(u_i^{-1}-1)y_i,\qquad
 Q=\sum_i s_i(u_i^{-2}-1)y_i^2,\qquad
 G=\sum_i s_i(u_i-1)\prod_{j\ne i}y_j .
$$
All three vanish at the six inverted chain points. The first two identities follow by summing differences of squares and fourth powers along the chain, and the third by multiplying the plane identity in the original coordinates by $\prod_i y_i$. The conic on $L=0$ cut out by $Q$ is smooth as in [NINTH.md](NINTH.md). Each coefficient of $L$ is nonzero. On the plane, $G$ is nonzero and has none of the four $y_i$ as a factor, since on $L=y_i=0$ it restricts to a nonzero constant times the product of the other three coordinates. Each monomial of $G$ has pair sums at least one.

## 2. Keep the plane value and the first normal coefficient

Split the Taylor data of multiplicity nine at each point by powers of a linear coordinate normal to the plane, as in [FORMAL-JETS.md, §3](FORMAL-JETS.md). Use homogeneous coordinates $(L,y_2,y_3,y_4)$ and the chart $y_4=1$. The coefficient of normal order $j$ in degree $e$ comes from a plane form of degree $e-j$. Keep the coefficients of normal powers zero and one. These have plane multiplicities 9 and 8, of joint dimension $6(45+36)=486$. The other data have dimension $990-486=504$.

The retained map on $U$ factors through
$$
 \bar U=U_d(4,h)/L^2 U_{d-2}(4,h).
$$
Likewise set $e=d-3$ and $\bar V=U_e(3,h)/L^2 U_{e-2}(3,h)$. Multiplication by $G$ gives an injection $\bar V\to\bar U$. Indeed if $GF$ is divisible by $L^2$ then $F$ is divisible by $L^2$, since $G$ is nonzero on the plane. Dividing by $L^2$ preserves the lower bounds on pair sums. For each pair, the least total degree in its two variables is additive on products by multiplication of the lowest nonzero homogeneous components over the domain in the other two variables. This degree for $L$ is zero for every pair.

On $\bar V$ keep the same two normal coefficients with plane multiplicities 8 and 7. Their rank is bounded by
$$
 r(e,8)+r(e-1,7)
$$
where $r$ is the plane rank in [FORMAL-JETS.md, equation (2)](FORMAL-JETS.md). Multiplication by $G$ carries the kernel into the kernel of the retained map on $\bar U$. Indeed the normal coefficient of order zero of $G$ vanishes at each point, and the first normal coefficient multiplies the plane value of $F$, already zero to multiplicity eight.

One additional independent kernel vector in $\bar U$ is represented by
$$
 L Q^8 (y_1 y_2 y_3 y_4)^2 y_1^h .
$$
Its degree is $d$, all pair bounds hold and it vanishes to multiplicity at least nine. If it were $GF$ modulo $L^2$, then $L$ would divide $F$. Dividing once by $L$ and restricting to the plane would make $G$ there a divisor of $Q^8(y_1 y_2 y_3 y_4)^2 y_1^h$. This is impossible in the plane polynomial ring. The quadratic is irreducible by smoothness, none of the four linear factors divides the cubic, and its degree is odd. This argument also shows that the displayed vector is nonzero modulo $L^2$.

## 3. Count

The dimensions follow by counting the four nonnegative exponents of fixed sum with the indicated six pair inequalities. Multiplication by $L^2$ is injective.

| $h$ | $\dim U_d(4,h)$ | $\dim U_{d-2}(4,h)$ | $\dim U_e(3,h)$ | $\dim U_{e-2}(3,h)$ |
|---|---:|---:|---:|---:|
| 0 | 2104 | 1548 | 1644 | 1187 |
| 1 | 2182 | 1603 | 1722 | 1242 |

The rank of all the jets is therefore at most
$$
 504+\dim\bar U-\dim\bar V+r(e,8)+r(e-1,7)-1.
$$

| $h$ | $\dim\bar U$ | $\dim\bar V$ | $r(e,8)$ | $r(e-1,7)$ | Result |
|---|---:|---:|---:|---:|---:|
| 0 | 556 | 457 | 212 | 168 | 982 |
| 1 | 579 | 480 | 215 | 168 | 985 |

Use [cubic-count.mjs](cubic-count.mjs) for the elementary counts and [TWELFTH.md, §4](TWELFTH.md) to reproduce the lower bounds. The upper bounds require no inference from a deficient modular rank.
