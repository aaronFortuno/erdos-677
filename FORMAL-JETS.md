# The common plane and the exact formal quotient in every order

**Erdős 677 · Length seven · Research note for review · 29 December 2026**

## 1. Two different jet spaces

Use the hypotheses of [FOUR-CHAINS.md, §1](FOUR-CHAINS.md) and [NINTH.md, §1](NINTH.md). Let $V_d$ be the space of all homogeneous polynomials of degree $d$ in $t_1,\ldots,t_4$ over the radical field $K$. Write $A$ for the central Taylor data through order 46 on $V_{50}$ at $p=(1,1,1,1)$, and $B_k$ for the Taylor data through order $k$ at the six chain points $q$, all in the chart $t_4=1$. Put $D=\sum_i\partial_{t_i}$. These are **formal** spaces. Actual layer forms have additional rational restrictions.

**Proposition.** For every $k\ge4$ there is a canonical isomorphism induced by $D^4$,
$$
 B_k(V_{50})/B_k(\ker A)\ \simeq\ B_{k-4}(V_{46}).
 \tag{1}
$$
In particular testing $J_k=B_{k-4}D^4$ suffices for the comparison with the formal central data in every order. The right side has full jet dimension $6\binom{k-1}{3}$ through $k=18$. At $k=19$ it has dimension 4,892 instead of 4,896. The raw space $B_k(V_{50})$ already has its first defect at $k=16$.

The assertion is about images in (1). When the raw evaluation fails to be onto, a kernel statement on the entire space of abstract jets would require separate justification.

## 2. A fourth primitive adapted to all six chains

Put $u_i=\alpha_i^{-2}$ and $s=(1,1,\epsilon,-1)$. The chain points satisfy
$$
 L(t)=\sum_i s_i(u_i-1)t_i=0,\qquad
 Q(t)=\sum_i s_i(u_i^2-1)t_i^2=0.
$$
Indeed at each edge the two values are $t_i$ and $u_i t_i$, for normalized inverse squares of successive vertices, with the orientation encoded by $s_i$. Sum the differences, and then the differences of their squares, around the cycle.

We have $D L=L(p)\ne0$. The monomials $1,u_1,u_2,u_3,u_4$ have distinct classes in the 343-element radical basis since $u_4=u_1u_2u_3^\epsilon$. Thus we can take independent linear coordinates
$$
 \tau=L/(DL),\qquad y_i=t_i-t_4\quad (1\le i\le3).
$$
Here $D=\partial_\tau$ and the six points have $\tau=0$. The linear form $\ell=t_4-\tau$ depends only on $y$ and equals one at the chain points. In the chart $\ell=1$, the normal variable $\tau$ and two coordinates on the affine $y$-plane are legitimate local coordinates. Changing charts and trivializing a homogeneous form by a different nonzero linear form preserve its order of vanishing.

In the coordinates $(t_4,y)$ the central Taylor data select the terms of $y$-degree at most 46. These are precisely the terms with $t_4$-exponent at least four, and $D$ differentiates in $t_4$ at fixed $y$. Thus $\ker A=\ker D^4$ on $V_{50}$.

For $G=\sum_j\tau^j g_{46-j}(y)$ define
$$
 S G=\sum_j\frac{j!}{(j+4)!}\tau^{j+4} g_{46-j}(y).
$$
Then $D^4 S G=G$. If $G$ vanishes to order at least $m$ at all six points, $SG$ vanishes to order at least $m+4$ there. This follows term by term in the chart $\ell=1$, since distinct normal powers are independent.

Consequently $B_k(H)\mapsto B_{k-4}(D^4H)$ is well defined and onto the right side of (1). If the output vanishes, then $S D^4H$ has vanishing $k$-jets. The difference $H-S D^4H$ lies in $\ker A$ and has the same $k$-jets as $H$. This proves (1), including the reverse inclusion for the kernel. No separation of points by high powers of lines is needed for this step.

## 3. Ranks of the formal images

The six points lie on the smooth plane conic $L=Q=0$. For completeness, the diagonal quadratic form is nonsingular and the only possible radical of its restriction to $L=0$ is along the vector proportional to $(1/(u_i+1))_i$. This vector lies in the plane exactly when
$$
 \sum_i s_i (u_i-1)/(u_i+1)=0 .
$$
Replacing $u_i$ by $\alpha_i^2$ negates the sum. Nonvanishing follows from [NINTH.md, §2](NINTH.md). The six points are distinct as in [FOUR-JETS.md](FOUR-JETS.md). In particular no line contains three of them.

Let $r(d,m)$ be the rank of plane forms of degree $d$ evaluated to multiplicity $m$ at the six points, that is, through jet order $m-1$. Set it to zero for $d<0$ or $m\le0$. Otherwise
$$
 r(d,m)=
 \begin{cases}
  3m(m+1),&d\ge3m,\\
  2d+1+r(d-2,m-1),&d<3m .
 \end{cases}
 \tag{2}
$$

For the first case fix a target point. Choose two distinct lines from it to two of the other points. Multiply each line by two lines pairing the remaining four nontarget points. The resulting cubics $U,V$ vanish at all six points, with independent linear parts at the target. A third cubic $W$ covers the five nontarget points and is nonzero at the target, using two pairs and one further line. Now $U^a V^b W^{m-a-b}$ with $a+b<m$ vanish to order at least $m$ at the other points. They span all required jets at the target by their successive leading parts. Multiply by a common power of a linear form nonzero at the target to reach degree $d$.

For the second case a kernel form restricts to a section of degree $2d$ on the conic with at least $6m$ zeros counted with multiplicity. Since $6m>2d$, it is divisible by the conic. Division lowers each required multiplicity by exactly one because the conic is smooth. Subtracting the kernel dimension and using the difference of the two plane polynomial dimensions gives (2), also for $d=0,1$.

Expanding in $\tau$ now gives the rank in three affine variables,
$$
 R(d,m)=\sum_{j=0}^{m-1}r(d-j,m-j).
 \tag{3}
$$
Each coefficient has exactly the indicated plane degree and the normal powers separate jet coordinates. Apply (3) with $(d,m)=(50,k+1)$ for the raw space and $(46,k-3)$ for the quotient.

| $k$ | Raw rank | Raw defect | Quotient rank | Quotient defect |
|---:|---:|---:|---:|---:|
| 11 | 2,184 | 0 | 720 | 0 |
| 12 | 2,730 | 0 | 990 | 0 |
| 13 | 3,360 | 0 | 1,320 | 0 |
| 14 | 4,080 | 0 | 1,716 | 0 |
| 15 | 4,896 | 0 | 2,184 | 0 |
| 16 | 5,813 | 1 | 2,730 | 0 |
| 17 | 6,820 | 20 | 3,360 | 0 |
| 18 | 7,896 | 84 | 4,080 | 0 |
| 19 | 9,020 | 220 | 4,892 | 4 |

For the first quotient defect only the term $r(46,16)$ is deficient. Its two conic divisions cost $(96-93)+(90-89)=4$. All dimensions here are over $K$. Run `node formal-jets.mjs` to check the arithmetic.

These four missing coordinates at order 19 are already absent from the formal image. They do not save four central equations for actual inputs. For any rationally allowed subspace $W\subset V_{50}$ the test is whether $J_k(W)$ fills the right side of (1) over the rationals. A positive answer gives $B_k(W)+B_k(\ker A)=B_k(V_{50})$.
