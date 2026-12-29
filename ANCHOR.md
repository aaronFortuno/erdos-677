# Why an independent rational approximation can fail to replace a second point

**Method note · Erdős 677 · 29 December 2026**

In [the length-seven argument](SEVEN.md), two hypothetical integral points on a curve are used to rule out their coexistence. Can an ordinary rational approximation to the limiting slope replace one of the points? We give two obstructions in the range of scales below. They are specific to this substitution. They do not prove that the original curve has an integral point, or rule out other ways to exclude one.

## Statement

Let $C$ be a smooth geometrically integral plane curve over $\mathbb Q$ of degree $k$. Suppose the line at infinity meets it in $k$ distinct conjugate points, each with first coordinate nonzero. Fix a real one, $Q_0$, and a nonconstant rational function $f$ defined over $\mathbb Q$, finite there. Put

$$
\beta=f(Q_0),\qquad T=\operatorname{ord}_{Q_0}(f-\beta),\qquad
N=\deg(f:C\to\mathbb P^1),\qquad \rho=N/k.
$$

Suppose $T>2\rho$. Use coordinates $[X:Y:W]$ and $t=W/X$ near $Q_0$. This is a uniformizer by transversality. Write the local point with $X$ normalized to one as $P(t)=[1:B(t):t]$.

**Arithmetic obstruction.** At any sufficiently large integral point $P=[x:y:1]$ on this branch with $x>0$, no reduced fraction $p/q$ satisfying

$$
|\beta-p/q|\le C_0/q^2,\qquad
x^{\rho+\epsilon}\le q\le x^{T-\rho-\epsilon} \tag{1}
$$

exists, for any fixed $C_0>0$ and $\epsilon>0$. The threshold may depend on the curve, the function and the constants.

**Interpolation obstruction.** Let $J(U,V;X,Y,W)$ be a rational polynomial homogeneous of degree $d>0$ in $(U,V)$ and $e>0$ in $(X,Y,W)$. Put $\lambda=e/d$. Make the following cancellation requirement on the Taylor series of $J(1,\beta+z;1,B(t),t)$:

$$
[z^i t^j]J=0\quad\text{for all }2\lambda i+j\le2e. \tag{2}
$$

When $\rho\le\lambda\le T-\rho$, this forces

$$
J(1,f(P);P)=0
$$

identically on the curve. In particular substituting the rational value supplied by the point itself cannot yield a nonzero integer. More precisely, the derivatives in $V$ of orders $0\le l\le d$ also vanish on this graph whenever

$$
(1-l/d)\min(Td,2e)\ \ge\ e+\rho(d-l). \tag{3}
$$

The scale in (2) comes from balancing $q^d=x^e$. Evaluating at integers $(q,p;x,y,1)$ costs a factor $q^d x^e=x^{2e}$. With a second-order approximation, a term $z^i t^j$ would save $x^{2\lambda i+j}$ up to constants. The obstruction applies to cancellation of all these coefficients, even if a dimension count has left nonzero polynomials.

## Proof of the arithmetic statement

For a rational $u/v$ in lowest terms let $H(u/v)=\max(|u|,|v|)$. We first give the elementary height estimate

$$
H(f(P))\ll_\eta x^{\rho+\eta}\qquad(\eta>0). \tag{4}
$$

Choose a large fixed integer $s$ and an integer $b$ with $b/s<\rho+\eta$ and $kb+1-(k-1)(k-2)/2>sN$. Homogeneous forms of degree $b\ge k$ on $C$ have dimension $kb+1-(k-1)(k-2)/2$ by subtracting multiples of the equation. At the poles of $f$ impose vanishing to at least $s$ times their multiplicities. This costs at most $sN$ linear conditions over the algebraic closure, and the space is Galois invariant, so there is a rational form $S$ nonzero on the curve satisfying them. Indeed one can take a coefficientwise field trace after scaling a nonzero coordinate to one in a rational basis of forms modulo the curve equation.

The section $S f^s$ is regular on the whole curve and is represented by a homogeneous rational form of degree $b$. To see this directly, dehomogenize on $W=1$. Regular functions there belong to the affine coordinate ring. A polynomial representative of degree $b'>b$ must have leading form vanishing at every point at infinity, since the pole orders there are at most $b$. The leading form is divisible by the product of the $k$ distinct linear factors defining those directions. Subtract a multiple of the curve equation to lower the degree and repeat. Rehomogenize to degree $b$.

Clear coefficient denominators in both forms by one common multiplier. Outside the finitely many zeros of $S$ on $C$, their values represent $f(P)^s$, with magnitudes $O(x^b)$ since $y/x$ stays bounded on this branch. This proves (4).

Write $f(P)=u/v$ in lowest terms with $v>0$. Then $|\beta-u/v|\ll x^{-T}$ by the Taylor expansion. Use (4) with $\eta=\epsilon/2$. For large $x$ we have $v<q$ in (1). Thus

$$
1\le qv\,|p/q-u/v|\ll v/q+qv\,x^{-T}\ll x^{-\epsilon/2},
$$

which is impossible.

## Proof of the interpolation statement

Substitute $z=f(P(t))-\beta$ after differentiating $l$ times in $V$. A surviving term with $i\ge l$ has order at least $T(i-l)+j$. From (2),

$$
\frac{i-l}{d}+\frac{j}{2e}>1-l/d,
$$

so the resulting section of $\mathcal O_C(e)$ vanishes to order strictly greater than $(1-l/d)\min(Td,2e)$ at $Q_0$. Conjugation gives the same bound at every point at infinity. Its poles away from infinity have total degree at most $(d-l)N$, since the polynomial degree in $f$ is at most $d-l$. Unless identically zero, its total zero degree is therefore at most $ke+(d-l)N$, by the degree of the plane section and the equality of zero and pole degrees for rational functions on a projective curve. This contradicts (3). For $l=0$ the condition is precisely $\rho\le e/d\le T-\rho$.

## The two functions used at length seven

Let $F(x)=x(x^2-1)(x^2-4)(x^2-9)$ and let $C$ be the projective curve for $F(y)=rF(x)$ with one of the 22 ratios in [SEVEN.md](SEVEN.md). That note proves smoothness and the single orbit at infinity. Write $\alpha=r^{1/7}$. The following degrees and orders follow from the grid and the expansion used by [Julsgaard](https://github.com/T-Julsgaard/Erdos677/blob/master/src/paper/julsgaard-erdos677.tex).

| $f$ in affine coordinates | $\beta$ | $N$ | $T$ | Closed interval for (2) |
|---|---|---:|---:|---|
| $y/x$ | $\alpha$ | 6 | 2 | $[6/7,8/7]$ |
| $(y^2-4)/(x^2-4)$ | $\alpha^2$ | 10 | 4 | $[10/7,18/7]$ |

The first pencil of lines has one common simple point at the origin. The second pencil of conics has four common simple points $(\pm2,\pm2)$. In each case the coordinates of the points are simple roots of $F$, and neither pencil has base points at infinity. This gives degrees $7-1$ and $14-4$. At infinity $y/x=\alpha+2(\alpha^{-1}-\alpha)t^2+O(t^4)$ with $t=1/x$. For the second ratio use $U=x^2-4$, $V=y^2-4$ and $F(x)^2=U^7(1-42/U^2+O(U^{-3}))$. The first correction to $V/U$ is $6(\alpha^{-2}-\alpha^2)U^{-2}$, nonzero since $\alpha>1$.

At the central scale $e=d$ for the first function, the derivatives up to $\lfloor d/8\rfloor$ are forced to vanish. For $e=2d$ for the second function the corresponding bound is $\lfloor2d/9\rfloor$. These are restrictions on this particular approach to an isolated point. The arithmetic assertion concerns scales strictly inside the intervals, while the algebraic assertion includes the endpoints.

## Trying several fractions from the same point

The obstruction persists for any fixed finite collection of functions from this curve. Let $f_v$ be nonconstant rational functions over $\mathbb Q$ finite at $Q_0$, with the corresponding $\beta_v,T_v,N_v,\rho_v$ as before. Use a polynomial of degree $d_v$ in each pair of approximation variables, homogeneous in each pair and of homogeneous degree $e$ in the plane variables. In its expansion at $(1,\beta_v+z_v)$ and $P(t)$ suppose that every coefficient of $t^j\prod_v z_v^{i_v}$ vanishes whenever

$$
j+\sum_v T_v i_v\le e+\sum_v\rho_v d_v .
$$

Then the evaluation on **all the graphs simultaneously** is identically zero. Indeed substitute $z_v=f_v(P(t))-\beta_v$. The section has order strictly greater than $e+\sum_v \rho_v d_v$ at each of the $k$ conjugate points at infinity. Its total pole degree elsewhere is at most $\sum_v N_vd_v$. The same degree comparison as above proves the assertion. This argument uses the particular displayed cancellation condition. It makes no claim that every auxiliary construction must impose that condition.

For the two functions in the table, put $g_1=\gcd(x,y)$, $g_2=\gcd(x^2-4,y^2-4)$ at a large integral point. Write $q_1=x/g_1$ and $q_2=(x^2-4)/g_2$. Both $\gcd(g_1,g_2)$ and $\gcd(q_1,q_2)$ divide 4, since both divide $x$ and $x^2-4$. In spite of the small common factor, complete cancellation at
$2i_1+4i_2+j\le e+(6d_1+10d_2)/7$ forces zero. Using the two fractions together in this manner cannot supply the independent second point.

## Cancelling strictly below the cutoff for a single function

For either one of the two functions in the table, we can sharpen the last obstruction to include the borderline case, using a separate result of Julsgaard. For this section only, we use the rational torsion-freeness of the Jacobian of the quotient curve $\mathcal D=C/\langle\iota\rangle$, $\iota(x,y)=(-x,-y)$, reported for all 22 ratios in [Julsgaard, section on length seven, proposition on the curves, part (d)](https://github.com/T-Julsgaard/Erdos677/blob/master/src/paper/julsgaard-erdos677.tex). We have not repeated his point counts.

Assume $[z^i t^j]J=0$ whenever $Ti+j<e+\rho d$, now with a **strict** cutoff and $d>0$. If the section on the graph did not vanish identically, its order at infinity would have to be exactly $e+\rho d$ at each conjugate and its poles would have to exhaust the allowed divisor $d(f)_\infty$. Otherwise the total degree argument would again give a contradiction. Hence $\rho d$ must be integral and $7\mid d$.

Let $H$ be the divisor at infinity. Dividing the section by $W^e$ shows that the divisor $\rho d H-d(f)_\infty$ would be principal, so the class of

$$
\Delta_f=7(f)_\infty-NH
$$

would be torsion. We rule this out separately for the two functions.

Write $\pi:C\to\mathcal D$ for the quotient map, $O=(0,0)$ and $S$ for the sum of the four points $(\pm2,\pm2)$. The divisor of poles of a ratio of forms of degree $c$ is linearly equivalent to $cH$ minus the common base divisor, by taking the zeros of the denominator. The two classes in question are therefore represented by

$$
\Delta_1=H-7O,\qquad \Delta_2=4H-7S .
$$

- For the first class, if it were torsion, its pushforward under $\pi$ would vanish by the cited torsion-freeness. Pullback gives $2\Delta_1=0$ in the divisor class group, since the divisor is invariant. This would give a nonzero conic section with order 14 at $O$.
- For the second, write $H'$ for the sum of the seven images at infinity, $S'$ for the sum of the two images of the four grid points. The former are branch points of $\pi$, and the latter have two distinct preimages each. Thus $\Delta_2=\pi^*(2H'-7S')$. If this class were torsion, pushing forward would make $2H'-7S'$ torsion, hence zero. Then $\Delta_2$ itself would be principal, giving a nonzero quartic section vanishing to order seven at every point of $S$.

As in the height argument, sections of these degrees are represented by homogeneous forms. To exclude both cases, [boundary.mjs](boundary.mjs) computes the linear maps taking the coefficients of a form to its initial local Taylor coefficients. It expands $y$ in $x-x_0$ recursively using $F(y)=rF(x)$, since $F'(y_0)$ is a unit modulo 10007 at all the indicated points. The matrices have full column rank modulo 10007 for every ratio, namely 6 for the 14-by-6 conic matrix and 15 for the 28-by-15 quartic matrix. Denominators are units there. Thus they also have full column rank in characteristic zero.

This rules out equality in the divisor count for each of the two functions individually, subject to the stated torsion input. The [joint certificate](JOINT.md) proves the stronger result for these two functions together without invoking torsion-freeness. For arbitrary families of functions the earlier argument still uses the non-strict cutoff.
