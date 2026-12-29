# Four ratios at the first partial layer

**Erdős 677 · Length seven · Research note for review · 29 December 2026**

**Update.** [NINTH.md](NINTH.md) answers the rank question at the end of this note for both test cases. [TENTH.md](TENTH.md) extends the field calculations to the next order.

## 1. Which tests can help?

Use the polynomial space, field $K$ and six chain points of [FOUR-CHAINS.md, §§1–3](FOUR-CHAINS.md). Take $(d_1,d_2,d_3,d_4)=(31,32,32,32)$, with the orientations as there. At $n=50$ the prescription in §5 of that note uses $h=46$ for both margins, with $g=27$. In the chart $t_4=1$ the retained data are the Taylor coefficients of $H=H_{50}$ through total order 46 at $p=(1,1,1)$. A jet of order $k$ at a point means all Taylor coefficients through total order $k$ there.

**Claim.** For either product pattern with the allowed ratios and the independence assumption, no linear condition on the central data can be deduced from identities on the six chain jets of order at most eight alone, even if those identities use all earlier complete vanishings. Here is the precise statement.

Let $V=K[x_1,x_2,x_3]_{\le50}$ be the formal space in the chart, with $x_i=t_i/t_4$. Let $W\subset V$ be the rational subspace of layers coming from rational auxiliary polynomials for which all earlier layers vanish. Let $A$ be the central 46-jet and $B_k$ the six $k$-jets at the chain points. Then

$$
B_8(W)+B_8(\ker A)=B_8(V). \tag{1}
$$

Indeed if a linear functional of $B_8$ vanishes on $W$ and factors on $V$ through $A$, it kills both summands. Thus it vanishes on $V$, and $A$ itself is surjective there. This includes rational linear combinations using the radical coordinates. We do not prove that $A(W)$ is the whole central space. Identities using more data than the six jets can behave differently.

## 2. Interpolation in the six directions

**Separation lemma.** For either product pattern the six lines from $p$ to the chain points $z$ of [FOUR-CHAINS.md, §2](FOUR-CHAINS.md) are distinct. Consequently, if

$$
n\ge 6k+5,\qquad h+k+1\le n,
$$

the $h$-jet at $p$ and the six $k$-jets at the chain points can be prescribed independently on the space of formal degree-$n$ layers over $K$.

To check the lines, put $a=\alpha_1^{-2}, b=\alpha_2^{-2}, c=\alpha_3^{-2\epsilon}$. For $\epsilon=1$ the first edge is identified by the unique coordinate equal to 1. For the two permutations beginning with edge 1 the points are $(1,a,ab)$ and $(1,ac,a)$. The determinant of the last two coordinates after subtraction of $p$ is

$$
(a-1)^2-(ab-1)(ac-1)\ne0.
$$

Indeed $a^2bc$ occurs only once, and the distinct monomials in this expression are independent over the rationals by the radical basis. Relabelling handles any first edge. For $\epsilon=-1$ the six points, in lexicographic order of the permutations, are

$$
(1,a,abc),\ (1,ac,ac),\ (b,1,abc),\ (bc,1,bc),\ (c,ca,c),\ (cb,c,c).
$$

The first pair has first coordinate 1, the second has second coordinate 1 and the last has no coordinate 1. In the first pair only the second point has equal last two coordinates. In the second pair only the second point has equal first and last coordinates. In the last pair only the first point has equal first and last coordinates. These equality tests survive subtraction of $p$ and nonzero scaling. All required inequalities follow from the same basis property.

Start with any polynomial giving the prescribed Taylor coefficients at $p$, of degree at most $h$. Fix a target chain point $q$. For each of the five other chain points choose an affine linear polynomial zero there and at $p$, but nonzero at $q$. This is possible by the distinct lines. Raise each to the power $k+1$ and multiply them. Add further linear factors vanishing at $p$ but nonzero at $q$ until the product has degree $n-k$. This is possible by the first inequality. The product vanishes to order at least $h+1$ at $p$ by the second. Its constant term in the Taylor expansion at $q$ is a unit. Multiplying it by the Taylor polynomial through degree $k$ of the desired correction divided by this product adjusts the jet at $q$ without disturbing any other data. Repeat for all six points and homogenize with $t_4$.

At $n=50$, $h=46$, this proves complete independence through order three without using $W$. At order four take any chain point $q$ and write $f(s)=H(p+s(q-p))$. If the central jet is zero then $f$ is a combination of $s^{47},\ldots,s^{50}$. In particular

$$
\left.\left(\frac{d}{ds}\right)^4\big(s^{-47}f(s)\big)\right|_{s=1}=0. \tag{2}
$$

This is a nontrivial relation on each fourth jet. It follows from central vanishing and by itself saves no row.

## 3. Exact number of shared conditions

Use the shifted Euler operator

$$
E=\sum_{i=1}^3(x_i-1)\partial_{x_i},\qquad
T=(E-47)(E-48)(E-49)(E-50).
$$

For $4\le k\le8$, the image $B_k(\ker A)$ consists exactly of the jets on which the induced map $B_k(H)\mapsto B_{k-4}(TH)$ vanishes. The codimension in the space of all six jets is $6\binom{k-1}3$ over $K$, giving respectively 6, 24, 60, 120 and 210. At $k=4$ the six constraints are precisely (2), since on the ray $E$ acts as $s\,d/ds$ and $s^{51}(d/ds)^4s^{-47}$ acting on $f$ gives the same product of four operators.

For a proof put $w=x-p$, $v_q=q-p$ and choose a linear form $L$ nonzero at all six vectors $v_q$. This is possible over the infinite field $K$. Elements of $\ker A$ are sums of homogeneous polynomials in $w$ of degrees $r=47,48,49,50$. On the plane $L=1$, the normalized vectors $v_q/L(v_q)$ are six distinct points. For each $r$ the corresponding polynomial on this plane has degree at most $r$ and is otherwise arbitrary by homogenization with $L$. Its $k$-jets at the six points can be prescribed independently. Indeed the normalized points are not all collinear. Exactly two, those beginning with edge 1, lie on the line where the first coordinate of the displacement is zero. For any one target there must be two other points whose joining line avoids the target, since otherwise all six would be collinear. A linear factor for this line and one for each of the three remaining points suffice. Raise each to power $k+1$ and use the same local correction of degree at most $k$ as above. The total cost is at most $4(k+1)+k\le44$.

Near each $q$ use $s=L(w)/L(v_q)$ and two affine coordinates $u$ on the plane for $w/L(w)$, centred at $v_q/L(v_q)$. These are invertible local coordinates since $L(v_q)\ne0$. Holding $u$ fixed gives $E=s\,d/ds$. Absorbing the constants $L(v_q)^r$, every coefficient of $u^\beta$ through order $k$ is an independently chosen combination of $s^{47},\ldots,s^{50}$. For $m=k-|\beta|$ these combinations have jet rank $\min(4,m+1)$ through order $m$ at 1, by division by the unit $s^{47}$. This is exactly the kernel of $T$ on those jets. For $m<4$ there is no constraint, while for $m\ge4$ the coefficient of the fourth derivative is $s^4$, a unit at 1, so the orders 4 through $m$ are successively determined by the first four coefficients when the output jet is zero. This also proves surjectivity onto the jets of order $k-4$. The same separating polynomials on the plane, homogenized in $w$, separate the six directions. The four factors can equally be taken as linear forms on the ambient space, so the degree-44 bound with a three-variable correction also gives surjectivity of $B_k$ on $V$.

## 4. Testing actual polynomials

For $k=8$ it remains to span the 210 coordinates of $B_4(TH)$ over $K$ using actual elements of $W$. Consider the nonnegative indices $\ell=(\ell_1,\ldots,\ell_4)$ of sum 50 such that $b_i=d_i-2\ell_i\ge0$ and

$$
\sum_{i=1}^4\max(0,6-b_i)\le6. \tag{3}
$$

There are 216 choices. For each such choice,

$$
K\,x_1^{\ell_1}x_2^{\ell_2}x_3^{\ell_3}\ \subseteq W.
$$

Indeed the allowed monomials $\prod_i X_i^{b_i-e_i}Y_i^{e_i}$ start at layer 50, with leading multiplier $\prod_i\alpha_i^{e_i}$. Fix a basis monomial in $\alpha_1,\alpha_2,\alpha_3$. Modulo seven, the four exponents giving this monomial up to a nonzero rational factor form a line of seven choices, parallel to $(1,1,\epsilon,-1)$ by the product relation. Each coordinate runs through all seven residues along that line. Taking representatives from zero to six, the restriction $e_i\le b_i$ rules out $\max(0,6-b_i)$ choices. By (3) at least one choice survives for every basis monomial. Rational combinations therefore realize every desired multiplier. This step is essential because $W$ was only assumed to be a rational subspace.

Conversely, if the sum in (3) is at least seven, each coordinate forbids a consecutive interval of residues on the parameter line, because its slope is $1$ or $-1$. Varying the base point of that line in $\mathbb F_7^4$ translates the four forbidden intervals independently. They can therefore be placed end to end to cover the seven residues. This gives a coset missing from the allowed exponent box. Thus 216 is exact for this particular way of obtaining unrestricted multipliers at one index directly from monomials starting there. Partial multiplier spaces and cancellation between earlier terms are still available.

For the 216 monomials just obtained, [four-jets.mjs](four-jets.mjs) verifies row rank 210 over $K$ for every allowed ordered quadruple. The matrix has 35 rows per point. Starting with Taylor coefficients of the monomial through order eight at $q$, apply the four factors in order. If $J$ denotes the current coefficients, the update for $E-r$ is

$$
J'_\beta=(|\beta|-r)J_\beta+
\sum_{i=1}^3(\beta_i+1)(q_i-1)J_{\beta+e_i}
$$

with $e_i$ the unit multiindices. Discard one highest order after each update. The code processes indices in increasing total order, so the higher entries are still available.

For the rank witness we specialize each $\alpha_i$ to the unique seventh root of $r_i$ in a prime field with $7\nmid p_{\rm mod}-1$ and $p_{\rm mod}>5$. The only denominators involve units there. This defines a ring map on the coefficients used here, since the first three radicals satisfy the three seventh-power equations with no further relations after reduction to exponents below seven, and the fourth is their prescribed product or quotient. A nonzero minor after specialization certifies a nonzero minor in characteristic zero. We never infer dependence from a failed specialization.

All computations use integers exactly representable in binary64. For primes at most 10,007, the initial products of three residues are below $10007^3$. Each Euler update has absolute value at most $50\cdot10007+24\cdot10007^2$ before reduction. In elimination at most 216 products of two residues accumulate before a pivot entry is reduced. Normalization reduces each entry before multiplication. All bounds are below $2^{53}$.

The script enumerates all 22 ratios, each ordered independent first triple and both signs, retaining exactly those for which the required fourth ratio is allowed. All triples of each resulting quadruple are independent since the product relation has coefficients $\pm1$. There are 846 ordered cases for the positive sign and 1,944 for the negative sign. The row rank gives $B_4(TW)$ equal to the full output. Section 3 now gives (1) by subtraction. Truncation proves the same statement for every smaller order.

All 2,790 matrices attain rank 210 modulo 10,007. An independent computation in the adversarial review used the following alternative entry formula. Let $H=x_1^{\ell_1}x_2^{\ell_2}x_3^{\ell_3}$. Its output Taylor coefficient at $q$ of multiindex $\beta$, divided by $24$, is

$$
[u^4](1+u)^{|\beta|-47}
\prod_{i=1}^3 \binom{\ell_i}{\beta_i}
(q_i+u(q_i-1))^{\ell_i-\beta_i}
$$

when $\beta_i\le\ell_i$ for all $i$, and zero otherwise. This follows by applying the radial formula in §3 at $x=q+y$, putting $s=1+u$ and extracting the coefficient of $y^\beta$.

Run `node four-jets.mjs` for the finite check. The calculation does not build the large polynomial matrix. The next order is nine. The map $B_5(TH)$ then has $6\binom83=336$ outputs, so the 216 monomials alone would no longer suffice. This does not imply an actual saving.

A count for the next experiment is available with `node four-boxes.mjs`. There are 560 choices of the nonnegative $b_i$ with the required parities and sum 27. The corresponding 292,418 monomials starting at layer 50 span 136,178 rational coordinates there. Indeed for each index the number is exactly the number of distinct triples

$$
(e_1+e_4,\ e_2+e_4,\ e_3+\epsilon e_4)\pmod 7,
\qquad 0\le e_i\le\min(6,b_i).
$$

The 344 indices omitted from (3) contribute 62,090 of these rational dimensions. Thus there are enough input dimensions for the prospective $336\cdot343=115248$ outputs. [NINTH.md](NINTH.md) proves that the direct space falls short, then uses a cancellation from the previous layer.
