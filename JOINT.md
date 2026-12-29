# A joint obstruction at the exact cutoff in length seven

**Erdős 677 · Supplement to [the method note](ANCHOR.md) · 29 December 2026**

On each of the 22 curves in [SEVEN.md](SEVEN.md), let $\pi:C\to D$ be the quotient by $(x,y)\mapsto(-x,-y)$. Let $H'$ be the sum of the seven images at infinity, $O'$ the image of the origin and $S'$ the sum of the two images of $(\pm2,\pm2)$. The following two classes in the rational Jacobian of $D$ are independent even modulo torsion:

$$
B_1=7O'-H',\qquad B_2=7S'-2H'.
$$

The proof is a finite calculation with [joint.mjs](joint.mjs), described below. It does not need a torsion bound or the order of any finite group as input. The calculation uses the method of [Khuri-Makdisi](https://arxiv.org/abs/math/0409209) and the idea of reducing modulo $p^2$ used by [Julsgaard](https://github.com/T-Julsgaard/Erdos677/blob/master/src/verification/length_seven_curves/verify_677_length_seven_rank_six.py) to bound the rank from below. We use specific pairs of divisors, monomial coordinates and a direct test of the $p+1$ directions. We do not infer independence of these two classes from the rank of the Jacobian.

### Consequence for Taylor cancellation

Take the two functions $f_1=y/x$ and $f_2=(y^2-4)/(x^2-4)$ of [ANCHOR.md](ANCHOR.md). Let $J(U_1,V_1;U_2,V_2;X,Y,W)$ be a polynomial **over $\mathbb Q$**, homogeneous of degrees $(d_1,d_2,e)$ in the three groups of variables, with $d_1,d_2\ge0$ not both zero and $e\ge0$. Write $\alpha=r^{1/7}$, and $P(t)=[1:B(t):t]$ for the branch at infinity with $B(0)=\alpha$, using $t=1/x$. Suppose that the coefficient of $z_1^{i_1}z_2^{i_2}t^j$ in
$J(1,\alpha+z_1;1,\alpha^2+z_2;1,B(t),t)$ vanishes whenever

$$
2i_1+4i_2+j<e+(6d_1+10d_2)/7.
$$

Then the section $J(1,f_1;1,f_2;X,Y,W)$ is identically zero on $C$. Indeed, substitution gives order at least $e+(6d_1+10d_2)/7$ at the chosen point and rationality gives this at all seven points by conjugation. If the section were nonzero, equality in the divisor count of that note forces the divisor of the section divided by $W^e$ to be
$((6d_1+10d_2)/7)H-\sum d_i(f_i)_\infty$.
Multiplication by seven gives $d_1\Delta_1+d_2\Delta_2=0$ in the class group of $C$. The branch points at infinity and at the origin push forward with multiplicity one, while each of the two free orbits in $S$ contributes twice its image. Thus $\pi_*\Delta_1=-B_1$ and $\pi_*\Delta_2=-2B_2$, giving $-d_1B_1-2d_2B_2=0$, a contradiction. This also covers both individual functions. The result only concerns this particular cancellation strategy for excluding an isolated point. Rationality matters. For example $W(V_1-\alpha U_1)$ satisfies the strict cutoff at the chosen branch alone but does not vanish identically on the graph.

### The certificate

For each ratio the script supplies an odd prime $p$ of good reduction and an integer $n$. These integers were found by finite-field point counting, but are just witnesses. We verify that $U=nB_1$ and $V=nB_2$ reduce to zero modulo $p$ and that **none** of $U,V+iU$ for $0\le i<p$ is zero modulo $p^2$.

Indeed, good reduction follows by the critical-value check of [Julsgaard](https://github.com/T-Julsgaard/Erdos677/blob/master/src/paper/julsgaard-erdos677.tex). The cubic $R$ in the script vanishes on the *squares* of critical values of $F$ by direct polynomial division of $R(F^2)$ by $F'$. The coprimality test for $R(z)$ and $R(r^2z)$ excludes an affine singularity. At infinity $p\nmid 7ab$. The quotient is smooth, since the involution has order two invertible at $p$ and the eight fixed points stay distinct. The quotient has genus six by Riemann-Hurwitz.

In the formal group at the identity of the Jacobian, the quotient of the kernel of reduction modulo $p$ by the kernel of reduction modulo $p^2$ is the additive tangent space over $\mathbb F_p$. More explicitly, on parameters in $p\mathbb Z_p$ the group law is addition modulo $p^2$. No nonzero torsion is in this kernel of reduction modulo $p$. Multiplication by an integer prime to $p$ preserves the minimum valuation of the parameters. Multiplication by $p$ increases it by exactly one, since the quadratic terms of the multiplication series have the factor $\binom p2$ from iterating the bilinear part of the group law, and higher terms have larger valuation. Hence an integral relation up to torsion between $B_1,B_2$ could be divided by the gcd of its coefficients modulo torsion, then multiplied by $n$ to give an actual relation between $U,V$ with some coefficient prime to $p$. This contradicts the $p+1$ tests.

### Section spaces and arithmetic

Here are details allowing the computation to be checked without any assumptions on random choices or point counts. Work over $\mathbb Z_p$ and compute reductions modulo $p^2$. Put $A=2H'$ and $L_j=L(jA)$. For $1\le j\le6$ the basis of $L_j$ consists of $x^i y^h$ with $i+h$ even, $i+h\le4j$ and $0\le h<7$. They descend by invariance, have the required pole bounds since $\pi^*H'=2H$, and are independent also modulo $p$ by the monic degree-seven equation for $y$. Their number $14j-5$ is the Riemann-Roch dimension. Multiplication reduces powers of $y$ using that same equation.

Represent $[E-A]$ for effective $E$ of degree 14 by $W_E=L(2A-E)\subset L_2$. Throughout, positive-degree line bundles used for these section spaces have degree at least 14, hence zero first cohomology and formation of sections commutes with reduction. The subspaces have bases that stay independent in the special fibre. The zero class uses $W_A=L_1$. For $B_1$ take $E=7O'+H'$, imposing total degree at most six and order at least 14 upstairs at the origin. Only the even powers there are needed, since $y$ is odd in $x$. For $B_2$ take $E=7S'$ and impose order seven at each of $(2,2),(2,-2)$ by expanding $y$ in $x-2$. In all three expansions $F'(y)$ is a unit at the initial value.

Given $W_E,W_G$, the operation called `flip` returns a representative of the negative of the sum.

1. The products span $P=L(4A-E-G)$. Containment is automatic and the code checks rank 23 modulo $p$, the full dimension.
2. Choose a section $s$ nonzero modulo $p$ from $\{s\in L_3:sL_1\subset P\}=L(3A-E-G)$. Containment from right to left and the checked dimension nine suffice. The residual divisor $K=\operatorname{div}(s)+3A-E-G$ is effective of degree 14. It is a relative effective Cartier divisor, finite flat over the base, since the primitive section is nonzero on the geometrically integral special fibre.
3. Return $\{v\in L_2:vP\subset sL_3\}=W_K$. Again, the right side is contained by adding the divisor inequalities and has dimension nine. We stop as soon as a subset of the equations has 14 independent pivots modulo $p$, since even this subset now cuts out exactly the desired space. Finally $[K-A]=-[E-A]-[G-A]$.

All ranks here can be checked in the residue field. For the lift, the code uses unit pivots modulo $p^2$. Each displayed kernel actually contains the indicated free module of full expected rank with independent reduction. Thus the pivot count alone suffices to obtain the exact lifted kernel, and the computation also rejects nonzero residual rows when extracting those kernels. A chosen primitive section lifts to $\mathbb Z_p$ by the same rank criterion. The divisor operations can therefore be interpreted on the smooth model throughout. The integer multiplication routine reads digits in base $-2$.

### Testing the kernel

For a final $W_E$ impose the linear conditions on $g\in L_1$ that $gL_1\subset W_E$. These give $L(A-E)$ since $L_1$ has no base points as a line bundle of degree 14. The same argument works locally modulo $p^2$ by taking a section generating the line bundle at the given point. Over the residue field, the kernel has dimension one exactly for a trivial class because $A-E$ has degree zero. Hence the script requires eight unit pivots out of nine columns. After elimination, a primitive solution lifts modulo $p^2$ if and only if all residual rows vanish. Such a solution trivializes the degree-zero line bundle because its reduction is nowhere zero. Conversely a trivialization supplies a primitive solution. Thus a nonzero residual entry certifies a nonzero tangent.

Run `node joint.mjs` from this directory. The code only needs integer arithmetic. For $p\le17$ each product in the section multiplication contributes at most $(p^2-1)^3$ to a coordinate and there are at most $51\cdot37$ contributions. The accumulators use binary64 within the exact integer range and are reduced before conversion to small integer vectors. The largest critical-value coefficient is below $2^{50}$ and reduced before multiplication. This proof tests the specified divisor classes only and gives no upper bound for the full rank.
