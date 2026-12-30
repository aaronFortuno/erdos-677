# Order nineteen. Separating defects at the six points

**Erdős 677 · Two length-seven configurations · 30 December 2026 · Research draft**

Fix either ordered list $(5/4,5/2,6/5,15/4)$ or $(6,12,6/5,60)$. Retain the degree-343 field $K$, the spaces $W_a$ of [LAYERS.md](LAYERS.md) and $J=J_{19}=B_{15}D^4$. At each chain point the local ring is truncated at total degree 16, retaining orders 0 through 15. There are $6\binom{18}{3}=4896$ coordinates over $K$. The formal image on all degree-50 forms has dimension **4,892** by [FORMAL-JETS.md, §3](FORMAL-JETS.md). It is this image that the rational test seeks to fill.

For caps $(A,B)$ let $P(A,B)$ be the $K$-span of all degree-50 monomials with pair sums at most $A$ for pairs through index 1 and at most $B$ for the other three pairs. We obtain the following **exact ranks of the larger spaces** and hence upper bounds for the actual rational ranks.

| Start $a$ | $(A,B)$ | $\dim_K J(P(A,B))$ | Defect inside the formal image | Upper bound on $\dim_{\mathbb Q} J(W_a)$ |
|---:|---|---:|---:|---:|
| 33 | 38, 38 | 4,878 | 14 | 1,673,154 |
| 32 | 38, 39 | 4,888 | 4 | 1,676,584 |
| 31 | 39, 39 | 4,892 | 0 | 1,677,956 |

In particular a start **at most 31 is necessary** for rational equality with the formal image. The third row does not imply equality for the actual inputs at 31. Section 5 gives the initial lower bounds on those inputs. [APEX19.md](APEX19.md) proves equality at 31 and improves the lower bounds at 32 and 33.

## 1. The two planes

The inclusions $W_a\subset P(A,B)$ follow from [CEILINGS.md, §1](CEILINGS.md), with the same test extended to $n=50-a=19$. For the new cap 39 at $n=19$ the active starts to test begin at $40-19=21$ and the outputs end at 39. In each of the six pairs the matrix at 72,661 has full column rank through those outputs for both lists. The statement concerns the rational prefix before any extension of scalars on surviving forms.

Write $L_t,Q_t,G_t$ for the three forms of [FACES.md, §1](FACES.md) in the original coordinates and $L,Q,G$ for the forms in the inverse coordinates $y_i=1/t_i$ of [Tangent18.md, §2](Tangent18.md). Inverting coordinates interchanges $L_t$ with $G$ and $G_t$ with $L$ up to units at each of the six points. The gradient of $G_t$ along the conic $L_t=Q_t=0$ is nonzero at each point by the simple-zero argument in that note on the coordinate faces. Thus $L_t,G_t,Q_t$ give local parameters, after dehomogenization. In particular $L,G$ are regular transverse parameters along the inverse cubic at the six points.

For $b=2,3$ project the local jet spaces further modulo $(L,G)^b$. Denote the projected product by $Z_b$. At transverse order $s<b$ there are $s+1$ choices of exponents for $L,G$ and $16-s$ coefficients along the curve at each point. Therefore
$$
 \dim_K Z_2=6(16+2\cdot15)=276,\qquad
 \dim_K Z_3=6(16+2\cdot15+3\cdot14)=528.
$$

**Independence from the formal defect.** The full formal image projects onto both $Z_b$. Indeed it comes from all degree-46 forms, since $D^4$ is surjective in characteristic zero by integration in a coordinate along its direction. In the original chart use
$$
 L_t^i G_t^j Q_t^k,\qquad i+j<b,\qquad i+j+k\le15.
$$
Their degrees are at most 32. For each of the six points multiply by a product of five linear forms, one vanishing at each other point but nonzero at the chosen point. Complete to degree 46 using a common linear form nonzero at all six. By going in increasing local total degree the leading monomials independently prescribe every retained coefficient. Inversion and multiplication by a unit preserve the projected spaces. Consequently a deficit of $\delta$ in $Z_b$ decreases the formal upper bound from 4,892 to $4892-\delta$. This explains why one can add these deficits to the pre-existing four.

## 2. A finite count on the inverse cubic

For $B=38,39$ use inversion exponent $p_0=32,33$ respectively. Each individual exponent is at most $\lfloor(3B-50)/2\rfloor=p_0$ by adding the three pair inequalities through it. After differentiation, inversion and multiplication by $\Pi^{p_0}$ with $\Pi=\prod_i y_i$, the resulting forms are in $U_d(c,h)$ of [CEILINGS.md, §2](CEILINGS.md), where
$$
 d=4p_0-46,\qquad c=2p_0-B,\qquad h=B-A.
$$
This space has all pair degrees at least $c$, increased to $c+h$ through index 1. Multiplication by $L$ preserves the lower bounds and multiplication by $G$ increases every lower bound by at least one.

At transverse position $(i,j)$, $s=i+j<b$, choose representatives in $U_D(C,h)$ with $D=d-i-3j$, $C=c-j$, modulo
$$
 L U_{D-1}(C,h)+G U_{D-3}(C-1,h).
$$
The plane count of [CEILINGS.md, §2](CEILINGS.md) gives
$$
 v(D,C,h)-v(D-3,C-1,h)=3D-6C-3h=3d-6c-3h-3s
$$
representatives. Indeed $v(D,C,h)$ is the dimension after dividing out the first summand. On the plane multiplication by $G$ is injective on the restricted source for the second summand. The count applies since $D-1>3(C+h-1)$ also after decreasing $(D,C)$ by $(3,1)$ for every case used below. Recursively splitting off $L,G$ shows that the representatives multiplied by $L^iG^j$ span $U_d(c,h)$ modulo the global ideal $(L,G)^b$. Thus their total number bounds the dimension of this global quotient of $U_d(c,h)$. Any independent classes in it with zero jets decrease the projected rank by the same number.

## 3. Two extra obstructions

**Caps $(38,38)$.** Here $(d,c,h)=(82,26,0)$. At orders $s=0,1,2$ the count in §2 gives at most
$$
 90+2\cdot87+3\cdot84=516
$$
classes. Two forms of degree 82 in the kernel are
$$
 L^2 Q^{14}\Pi^{13},\qquad G^2 Q^{14}\Pi^{12}.
$$
Each has all pair degrees at least 26 and multiplicity at least 16 at the six points. They are independent modulo $(L,G)^3$. On the cubic $V(L,G)$ choose a smooth point with $\Pi Q\ne0$. Such points exist even locally near a chain point, since $\Pi$ is a unit there and $Q$ restricts to a simple zero on the curve by [FULL-THIRTEEN.md, §3](FULL-THIRTEEN.md). Equivalently, on the plane the smooth conic $Q=0$ meets $G=0$ in exactly the six simple points by the same conic argument as in [FACES.md](FACES.md) with the radicals inverted. At the chosen point the two leading transverse terms are nonzero multiples of $L^2,G^2$. The projected rank is at most $516-2=514$, a deficit of **14** in $Z_3$.

**Caps $(38,39)$.** Here $(d,c,h)=(86,27,1)$. Use $Z_2$ only. The count gives at most $93+2\cdot90=273$ classes. A kernel vector of degree 86 is
$$
 G Q^{15}\Pi^{13}y_1 .
$$
It satisfies the pair bounds, has multiplicity at least 16 and is nonzero modulo $(L,G)^2$ by its first transverse term at the same kind of point. The projected rank is at most $273-1=272$, a deficit of **four** in $Z_2$.

## 4. Matching lower bounds for the relaxed problems

Use [RelaxedRank.cs](RelaxedRank.cs) with the order-19 option. Even restricting each exponent to the interval from 4 through 30 suffices. For each successive pair of caps include the newly admitted monomials and evaluate the order-15 jets of $D^4$ by the recurrence of [JET-RANK.md, §3](JET-RANK.md). At 72,661 the respective numbers of independent columns reach 4,878, 4,888 and 4,892 for each sign. These nonzero minors lift by the same argument as [CEILINGS.md, §5](CEILINGS.md). Together with §§1–3 these prove the exact ranks of the three relaxed images.

The columns used here are allowed by the pair inequalities. A certificate of attainability by rational combinations with vanishing prefix is a separate task.

## 5. Lower bounds on the rational inputs

We combine three constructions. The numbers in the three middle columns measure rational dimensions in units of 343. They are lower bounds on gains, without assuming that the entire rational image is a $K$-space.

| Start | Interior | Pairs | Faces | Rational rank at least |
|---:|---:|---:|---:|---:|
| 33 | 4,436 | 3 | 52 | 1,540,413 |
| 32 | 4,561 | 1 | 52 | 1,582,602 |
| 31 | 4,642 | 4 | 52 | 1,611,414 |

### The interior

Use the two regions in [Tangent18.md, §1](Tangent18.md), with all minima five. At start 31 take individual maxima 30, pair ceilings 38 through index 1 and 39 elsewhere. As before, in layer $50-n$ lower the maxima and ceilings by $n$. The only new outer pair test has two indices excluding 1, bases $(9,9)$ and excesses 2 through 21. At both primes all such tests have full rank 1,750 on 1,789 inputs. The outer singleton and the pairs through 1 have the same maximum $q$ as for start 32, with one additional low excess available by the leading powers. The inner subdivisions and ranks from [Tangent18.md](Tangent18.md) apply unchanged. Its verifier checks all 787 labels for the new start, including closure. This proves rational availability of arbitrary coefficients over $K$ on the three regions with zero prefix.

The 4,689, 4,926 and 5,058 terminal monomials in the three nested regions give modular ranks 4,436, 4,561 and 4,642 at order 19. These are separate from the relaxation calculation in §4.

### The pairs

At starts 33 and 32 use the same pairs as in [Tangent18.md, §§2–4](Tangent18.md). Projection from order 19 onto order 18 preserves the earlier independence modulo the corresponding interior. Thus their gains at order 19 are at least three and one respectively.

At start 31 the active pair is $(1,j)$, $j=2,3,4$, the bases are $(9,9)$, and the passive split in increasing index order is $(5,6)$. Take active excesses 2 through 21. The verifier checks that positive passive shifts are all in the interior at their own layer. With inversion exponent 33, put $x=y_1,z=y_j$ and write $v,w$ for the passive coordinates. At the marked point $P_{1j}$ set $w=1$, $t=-L_l/L_k$, $\rho_j=-g_1/g_j$ for passive indices $k<l$. The contribution from passive derivatives is
$$
 H_j(x,z)P(v,w),\qquad H_j=\sum_{a=0}^{21} h_{9+a} x^{24-a} z^{3+a},
 \qquad P=\sum_{b=0}^4\binom4b(5)_b(6)_{4-b}\,v^{28+b}w^{31-b}.
$$
Here the parentheses stand for falling factorials. The nonvanishing of $P(t,1)$ follows from the same check as at start 32 in [Tangent18.md](Tangent18.md), since changing the inversion exponent multiplies the passive polynomial by $vw$. Each family has 1,613 inputs over the passive field. Its prefix through excess 20, the seven conjugates of $H_j(\rho_j,1)$ and the seven conjugates of its first partial derivative have joint rank $1596+7+7=1610$. Thus the values and derivatives are arbitrary in $K$ with zero prefix.

We detail the adaptation of [HIGHER.md, §5](HIGHER.md). Suppose a sum of the three jet images is in the interior image. Add a correction so that the resulting form of degree 86 vanishes to multiplicity 16 at the six chain points. The correction, including all terms with an active derivative, has pair orders at least 28 through index 1 and 27 elsewhere. Every family has mixed orders at least $66-(30+6)=30$. On the curve $V(L,G)$ divide the corrected form by $Q^{16}\Pi^{13}$ by the division rules of [FULL-THIRTEEN.md, §3](FULL-THIRTEEN.md). The resulting conic has a zero at each marked coordinate point. It is zero on the plane, since the four coordinate lines each contain three such points. Consequently the three order-27 terms give $H_j(\rho_j,1)=0$.

Write $H_j=(g_jx+g_1z)H_j^0$. Replace $H_jP$ by $G H_j^0 P/(vw)$ modulo the correction space. Indeed the error has active degree 28 and passive degree 58. Every term of $H_j^0$ retains both active exponents at least three, and every passive exponent in $P/(vw)$ is at least 26. The mixed bounds follow. On the plane the correction is now divisible by $G$ and its quotient has orders at least 27 through 1 and 26 elsewhere. The total divided form has degree 83, multiplicity at least 15 at the chain points and orders at least 26 at the coordinate points. Dividing on the curve by $Q^{15}\Pi^{13}$ leaves a linear form $D$. Comparing the leading coefficients as in [HIGHER.md, §5](HIGHER.md) gives
$$
 D(P_{1j})=\frac{H'_j(\rho_j,1) P(t,1)}
 {g_j\,t^{14}\rho_j^{13} Q(P_{1j})^{15}}.
$$
The three representatives are collinear. All weights are nonzero. Taking just one nonzero derivative with the three tangent values zero violates this constraint, so the first derivatives give a fourth independent $K$ coordinate. The terminal exponents in all pair constructions are at least five.

### The four faces

In the original coordinates we can now apply [FACES.md, §2](FACES.md) with $m=16$, $E=t_1t_2t_3t_4$ and $d=42$. Remove factors in order $1,2,3,4$. The initial deficit of the containing space is $\binom83=56$, and the final one is four. The following tests certify the 52 additional dimensions in units of 343. Each has passive exponent four. Active bases are in increasing active index order.

| Passive index | $h$ | Bases | Maximum excess | Terminal coordinates over $K$ | Prefix rank over $R$ | Joint rank over $R$ | Gain |
|---:|---:|---|---:|---:|---:|---:|---:|
| 1 | 6 | 12, 11, 11 | 12 | 24 | 17,836 | 19,012 | 21 |
| 2 | 5 | 11, 11, 11 | 13 | 18 | 22,295 | 23,177 | 15 |
| 3 | 4 | 11, 11, 11 | 13 | 12 | 22,295 | 22,883 | 10 |
| 4 | 3 | 11, 11, 11 | 13 | 8 | 22,295 | 22,687 | 6 |

Here $R$ is the field of the passive radical. For $X=x-A-By$ in the chart of [FACES.md, §3](FACES.md), take the coefficient of $X^r$ in $f(A+By+X,y,1)$ modulo $q(y)^{h-2r}$ for $2r<h$. These coordinates are precisely the weighted truncation in the lemma. Indeed $L$ is proportional to $X$ and $Q-q$ is divisible by $X$, so replacing $Q$ by $q$ or conversely preserves the filtration by weights two and one. The separable quadratic $q$ gives both points at once. The last row is already part of the order-18 calculation.

As in [Tangent18.md, §5](Tangent18.md), positive passive shifts satisfy all minima and $v_i+n\le24$, with pair sums plus $n$ at most 35. They are absorbed by the interior even at start 33. On the face the four derivatives in the passive coordinate leave $24$ times an active monomial unit after removing the remaining common factors. Each joint rank reaches the entire output, for both signs. The quotient argument proves the successive gains, even though we have not filled the containing subspace at the previous step.

In particular, at start 31 the gap to the formal image is at most $194\cdot343=66542$ rational dimensions. [APEX19.md](APEX19.md) eliminates this entire remaining gap by using two adjacent exterior blocks.

## 6. Reproduction

Run the earlier tests in [Tangent18.md](Tangent18.md) and then the following with PowerShell 7 and Node.js 24.

~~~powershell
node .\formal-jets.mjs
pwsh -NoProfile -File .\VerifyJetRank.ps1 -Stage Ceilings -Threads 2
pwsh -NoProfile -File .\VerifyJetRank.ps1 -Stage Nineteen -Threads 2
pwsh -NoProfile -File .\VerifyFaces18.ps1 -Order19
~~~

The last command checks the four face ranks at 72,661. The two invocations of [Tangent18.mjs](Tangent18.mjs) without the projection flag also check the extra subdivision and pair ranks here, at 82,013 and 72,661 respectively. The projection calculations in [RelaxedRank.cs](RelaxedRank.cs) use 72,661 with the same roots and arithmetic as in [CEILINGS.md](CEILINGS.md), now with at most 4,896 pivots. The face calculation applies the arithmetic in [Tangent18.md, §6](Tangent18.md) with at most 23,177 pivots, still within exact integer arithmetic since $(27132+23177)72661^2<2^{53}$. This draft remains open to critical review. Human review, a proof-assistant check and priority are not claimed.
