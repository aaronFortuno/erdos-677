# Rational interpolation at orders fourteen through seventeen

**Erdős 677 · Two length-seven configurations · 30 December 2026 · Research draft**

Use the two ordered ratio lists $(5/4,5/2,6/5,15/4)$ and $(6,12,6/5,60)$ and the rational layer spaces $W_a$ of [LAYERS.md](LAYERS.md). The map $J_k=B_{k-4}D^4$ takes the order-$(k-4)$ jets of $D^4 H_{50}$ at the six chain points. Its target has dimension $(k-1)(k-2)(k-3)$ over the degree-343 field $K$. We use the definitions, radical independence, and cubic division rules of [FULL-THIRTEEN.md](FULL-THIRTEEN.md).

| Order | Start | Rational rank | Rational target |
|---:|---:|---:|---:|
| 14 | 41 | 588,245 | 588,588 |
| 14 | 40 | 588,588 | 588,588 |
| 15 | 39 | 749,112 | 749,112 |
| 16 | 36 | 936,390 | 936,390 |
| 17 | 35 | at least 1,149,050 | 1,152,480 |

The table records the intermediate rank at order 17 before [the three face tests](FACES.md). The upper bounds for starts 41, 40 and 37 at orders 14, 15 and 16 respectively follow from [CEILINGS.md, §§1–4](CEILINGS.md). These are deficits of at least 1, 4 and 1 over $K$. Nesting proves the claimed cutoffs once the lower bounds are established. The interpolation test concerns these two ordered lists. It does not improve the numerical collision bound.

## 1. Independent coefficients by repeated subdivision

At degree $50-n$, $0\le n\le N=50-a$, take the positions satisfying
$$
v_i\ge u,\qquad v_i+n\le M_i,\qquad v_i+v_j+n\le A\ (i=1),\quad v_i+v_j+n\le B\ (1<i<j).
$$
Here and below pairs are written with $i<j$. The parameters, counts of terminal positions and their certified jet ranks over $K$ are as follows.

| Start $a$ | $u$ | $M$ | $A,B$ | Initial level | Positions | Order | Rank at least |
|---:|---:|---|---|---:|---:|---:|---:|
| 41 | 6 | 22,22,22,22 | 33,34 | 1 | 2,069 | 14 | 1,712 |
| 40 | 7 | 22,23,23,23 | 34,34 | 1 | 1,847 | 14 | 1,715 |
| 39 | 6 | 23,24,24,24 | 34,35 | 2 | 2,547 | 15 | 2,180 |
| 36 | 6 | 26,27,27,27 | 36,36 | 3 | 3,184 | 16 | 2,728 |

Each region is closed under raising any coordinate until degree 50. We claim the entire coefficient array in the region can be prescribed by rational combinations of inputs starting in it. Thus the terminal coefficients are independent over $K$ even after imposing the rational prefix.

At level $l$ use $b(l)=(12-l,13-l,13-l,13-l)$ and group positions by $f=\min(v,b(l))$ componentwise. Coordinates at the threshold are active. A shift that changes the label increases its sum. If there are at least three active coordinates and $l>0$, subdivide that block with level $l-1$ and repeat. Earlier labels are recovered by taking the minima again, so the final label and level determine the whole path. Ordering the children at each step by label sum makes the map block triangular. Within a final diagonal block no passive exponent can change. Powers zero through six are available at all passive indices and span their radical field $R$ by rational combinations. With no active coordinate the position is freely prescribed, since any three radicals suffice.

For a nonempty active set $I$ put $q=50-\sum f_i$. In every final block the excesses over the active thresholds are exactly the tuples
$$
w\ge0,\qquad \max(0,q-N)\le |w|\le q.
$$
This finite assertion, including the limits on $q$ below, is checked by **region** in [higher.mjs](higher.mjs). It loops over $n$ and the first three exponents, determines the fourth from the degree, tests the inequalities and compares the entire tuple list at each label. The numbers of labels are 498, 522, 508 and 599 in table order.

With $h=|I|$ there are $7^{h-1}$ output coordinates over $R$ per tuple. For an active start $w$ the power cap at index $i$ is the smaller of six and $6+2l+\mathbf 1_{i=1}-2w_i$. A negative cap gives no input. The following full ranks at the largest required $q$ suffice. A range begins at the indicated lower bound on the total excess.

| Level | Active indices | Range | Rank over $R$ |
|---:|---|---|---:|
| 0 | single | 0–8 | 9 |
| 0 | pair | 0–7 | 252 |
| 0 | triple excluding 1 | 0–5 | 2,744 |
| 0 | triple through 1 | 0–6 | 4,116 |
| 1 | single, start 41, index 1 | 2–11 | 10 |
| 1 | single, start 41, other | 1–10 | 10 |
| 1 | pair, start 41 | 1–10 | 455 |
| 1 | single, other starts | 1–11 | 11 |
| 1 | pair through 1, other starts | 1–11 | 539 |
| 1 | pair excluding 1, other starts | 0–10 | 462 |
| 2 | single or pair | 2–13 | 12 or 714 |
| 2 | single at start 36 | 0–14 | 15 |
| 3 | single | 3–17 | 15 |
| 3 | pair through 1 | 3–17 | 1,155 |
| 3 | pair excluding 1 | 2–16 | 1,050 |

The two triple certificates are those of [order13.mjs](order13.mjs). All other rows are checked in the new verifier. For smaller upper cutoffs project to those degrees, since starts at higher degrees do not affect them. When extra low excesses are needed, each omitted tuple has all seven leading powers at every active index and can be prescribed in increasing degree. At level 1 the lower cutoff two occurs only for a singleton, for which the leading constant suffices. In the start-41 pair row the omitted excess is just zero. This proves surjectivity on all diagonal blocks and hence the claim.

The projection uses the coefficient of $u^4$ in
$$
\prod_{i=1}^3(z_i+X_i+u)^{v_i}(1+u)^{v_4},
$$
where $z$ is a chain point. We omit the common factor $4!$. Truncation in $X$ through degree $k-4$ and modular elimination give the first table. No deficient modular rank is used as an upper bound.

## 2. Boundary families

Use the following two active indices with the listed base exponents. Passive indices are in increasing order. The range gives the permitted total active excess for starts and outputs. Impose zero before the last excess, without shifting the passive coordinates. The two-variable prefixes, including the seven compatible phases, and the extra tangent coordinates have the following ranks.

| Start | Pair | Base | Passive | Excess | Inputs | Prefix | With values |
|---:|---|---|---|---|---:|---:|---:|
| 41 | $(1,j)$ | 11,12 | $x,16-x$ for $7\le x\le9$ | 2–11 | 451 | 441 | 448 |
| 40 | $(3,4)$ | 12,12 | 7,8 | 1–11 | 480 | 455 | 462 |
| 39 | $(1,j)$ | 11,12 | 7,8 | 1–12 | 549 | 539 | 546 |
| 36 | $(3,4)$ | 11,11 | 6,7 | 1–15 | 851 | 833 | 840 |

All input counts and ranks here are over the field of the two passive radicals. The ranks in the last column reach the whole target. A positive shift at either passive index puts the term back in the region of §1 at its own degree. The verifier checks this for every nonnegative shift from the base, including the initial active excess. Thus all such tails can be removed simultaneously. Without a passive shift the active sum exceeds its pair ceiling by one, so these desired terms remain intact.

Use the inverted coordinates of [CUBIC.md](CUBIC.md). Take out $\prod t_i^b$ after $D^4$ with $b=26,27,29$ at orders 14, 15, 16 respectively. On the plane $L=0$ write $C$ for the cubic $G=0$, $g_i=s_i(\alpha_i^{-2}-1)$, $L_i=s_i(\alpha_i^2-1)$ and $\Pi=\prod y_i$. At $P_{ij}$ where the active coordinates $x=y_i,z=y_j$ vanish, put $v=y_r,w=y_s$ for the passive ones, $(v,w)=(t,1)$ at that point, $t=-L_s/L_r$. Along $C$, $x=\rho z+O(z^2)$ with $\rho=-g_i/g_j$.

For terminal active sum $E$, active coefficients $h_d$ at $(d,E-d)$, and passive exponents $a,c$, the terms with only passive derivatives have form
$$
H(x,z)P(v,w),\quad
H=\sum_d h_d x^{b-d}z^{b-E+d},\qquad
P=\sum_{j=0}^4\binom4j(a)_j(c)_{4-j} v^{b-a+j}w^{b-c+4-j}.
$$
Use falling factorials. The values in the table are $H(\rho,1)$ across the seven compatible phases. All terms with an active derivative satisfy the original pair caps after differentiation, since the only excessive sum is reduced. In the last three rows the factor $P(t,1)$ is nonzero by direct modular evaluation. The first row needs no such assumption.

## 3. Exact rank at start 41 for order fourteen

For this paragraph let $U$ be the degree-58 monomial space after inversion with pair degrees at least 19 through index 1 and at least 18 otherwise. Its jet image, even enlarged by all multiples of $G$ of degree 58, has dimension at most 1,712 over $K$. Indeed apply the even-$c$ argument of [CEILINGS, §3](CEILINGS.md) with $m=11,c=18,h=1$. The last factor in the bound for the retained plane and first normal data already allows an arbitrary degree-55 multiplier of $G$, since it counts all plane data of multiplicities ten and nine. The extra kernel vector and the codimension inside $U$ are unchanged. The 1,712 independent directions of §1 therefore fill that enlarged image over $K$ with rational inputs.

Now consider any column of the start-40 region. If its sums through 1 are at most 33 it lies in that image after projection. Otherwise a single pair $(1,j)$ has sum 34. Its passive split is one of $(7,9),(8,8),(9,7)$ and the active exponents run from 11 through 22 at index 1. Modulo the enlarged image the projected column depends only on the tangent value of $H$. Indeed if $H=(g_jx+g_i z)H_0$, subtract $G H_0 P/(vw)$. The error is a multiple of $xz(g_r w+g_s v)H_0 P/(vw)$ and belongs to $U$. Its active sum is 19, and the mixed degrees are at least $4+16=20$. Here $H$ retains at least fourth and third powers of $x,z$ respectively and $P$ has both exponents at least 17.

The first row of §2 can prescribe any such tangent value over $K$, using the common passive split of the column. Hence every jet from the start-40 region is attainable at start 41. This gives $1715\cdot343=588245$ over the rationals, matching the upper bound.

## 4. A single tangent condition at orders fourteen and sixteen

At order 16 the minimum-six region of §1 yields a modular rank of only 2,728. We first add a small group of 45 monomials with first exponent five. Take this index passive and the other three active at bases $(12,12,13)$. The base start is 42, so use all active excesses through eight. The remaining degree caps before truncating at six are $(8,8,6)$. The active output rank over $\mathbb Q(\alpha_1)$ is $49\binom{11}3=8085$ on 8,412 inputs for both signs. The check is [ActiveBox.cs](ActiveBox.cs), using the original branch series at 72,661 and all 49 embeddings fixing the passive radical. This gives arbitrary $K$ coefficients on the 45 terminal excesses of sum eight. Indeed every positive passive shift enters the start-36 region. Its first exponent is at least six, each individual exponent plus $n$ is at most 21 and each pair sum plus $n$ is at most 33. Those tails can therefore be cancelled. The enlarged projection has rank at least 2,729 over $K$ by the verifier. All its pair sums are at most 36.

Now take either order. The base image just constructed at order 16, or the start-40 region at order 14, has all pair sums at most $M=36,34$ respectively. For clarity write the parameters in increasing order.

| Order | Multiplicity $m$ | Inversion $b$ | Degree $4b-46$ | Pair bound $M$ | Minimum pair degree $c=2b-M$ |
|---:|---:|---:|---:|---:|---:|
| 14 | 11 | 26 | 58 | 34 | 18 |
| 16 | 13 | 29 | 70 | 36 | 22 |

Use the $(3,4)$ family of §2. Suppose its jets lie in the base image. Adding a suitable base correction yields a form $A$ with zero jets of multiplicity $m$ at the six chain points. Its restriction to $C$ has order at least $c$ at the six coordinate points except possibly $P_{34}$, where it has order at least $c-1$. Divide on $C$ by $Q^m\Pi^{c/2-1}$ by [the two division rules](FULL-THIRTEEN.md). The remaining quartic has order at least two at five points and one at $P_{34}$.

Divide successively by $y_1,y_2$ on the curve. At each step all three zeros on that coordinate line are present. The remaining conic vanishes at the five points other than $P_{12}$. Divide by $y_3$. The remaining linear form vanishes at $P_{14},P_{24}$ and so is proportional to $y_4$ on the plane. Thus the quartic is a multiple of $\Pi$ modulo $G$ on that plane, restoring order $c$ at $P_{34}$.

Consequently $H(\rho,1)P(t,1)=0$ there. The second factor is nonzero. The tangent test in §2 supplies the entire first factor over $K$, adding 343 rational dimensions. This proves full rational rank at start 40 for order 14 and at start 36 for order 16.

## 5. Three values and one derivative at order fifteen

Here $b=27$, the inverted degree is 62, and the jet multiplicity is 12. The pair caps $(34,35)$ give minimum pair degrees 20 through index 1 and 19 otherwise. Call the corresponding space $U$. For each of the three active pairs $(1,j)$ of §2,
$$
H_j(x,z)=\sum_{a=0}^{12}h_{11+a}x^{16-a}z^{3+a},\qquad \rho_j=-g_1/g_j.
$$
Write $P$ for the passive polynomial of §2 at $(7,8)$, of degree 43. If a sum of the three jet images is in the base, we obtain a form $A$ vanishing to multiplicity 12 by adding a correction in $U$. It has order at least 19 at all six coordinate points on $C$. Divide by $Q^{12}\Pi^9$ along $C$. The remaining conic passes through all six coordinate points and is zero, since there are three distinct points on each of four lines. Thus $A$ is divisible by $G$ on the plane.

The order-19 coefficients at $P_{1j}$ show that $H_j(\rho_j,1)=0$ for all three pairs. Indeed the other two families have mixed degrees at least $54-(24+8)=22$, and $P(t,1)$ is nonzero. These necessary conditions give three independent $K$ values by §2.

On the kernel of those conditions, write $H_j=(g_jx+g_1z)H_j^0$. Replace $H_jP$ modulo $U$ by $G T_j$ with $T_j=H_j^0 P/(vw)$. The error has active degree 20 and mixed degrees at least $4+18=22$. Absorb these errors into the correction. On the plane write $A=GT$. The divided correction has orders at least 19 at the three points through 1 and at least 18 at the rest. The form $T$ of degree 59 has order at least 11 at the chain points. Dividing by $Q^{11}\Pi^9$ along $C$ gives a linear form $D$. Comparing the order-18 term at each point through 1 gives
$$
 D(P_{1j})=
 \frac{H'_j(\rho_j,1)P(t,1)}{g_j\,t^{10}\rho_j^9 Q(P_{1j})^{11}},
$$
where the derivative is in the first variable. This follows exactly as in [FULL-THIRTEEN, §3](FULL-THIRTEEN.md), using $\Pi=\rho_j t z^2+O(z^3)$ along $C$.

For the specified representatives, $P_{12}/L_4-P_{13}/L_4+P_{14}/L_3=0$. Apply $D$ to this relation. The required weighted sum of the three derivatives is zero. Since $1/(g_j\rho_j^9)=-g_j^8/g_1^9$, the weights, after removing a common nonzero factor, are $g_j^8$ times nonzero elements of the respective passive fields. The derivative space of each family on its prefix and value kernel is linear over that passive field. Thus the passive factors do not affect the dimension of their sum.

For each of 49 passive phase choices the rank on 549 inputs is 539 for the prefix, 546 with values and 549 with weighted derivatives. Embed the three resulting derivative vectors in the seven corresponding slots of the same 343-dimensional coordinate space. Across the three pairs the cumulative ranks are 147, 294, 343. Equivalently the combined matrix with $3\cdot49$ separate sets of 546 initial coordinates and 343 common derivative coordinates has full row rank. This proves the final gain of 343 by a single nonzero minor of a stacked map. There is no subtraction of unrelated modular lower bounds. The total rational rank is $(2180+3+1)343=749112$.

## 6. The initial bound for order seventeen

At start 35 the target dimension is $3360\cdot343=1152480$. We obtain
$$
1149050=3350\cdot343\le\dim_{\mathbb Q} J_{17}(W_{35})\le1152480.
$$
The construction in this section leaves **at most 3,430** rational dimensions to settle. [FACES.md](FACES.md) supplies all of them and proves sharpness at this start.

Use §1 with $N=15$, minima $(5,6,6,6)$, maxima $(26,27,27,27)$, pair bounds $(36,37)$ and initial level 3. The 3,536 terminal positions give modular jet rank 3,346. The full stack has 634 labels. Here is why the corresponding coefficients are available.

* At level 3 all pairs can reach $q=17$. For pairs through 1 and for singletons we can prescribe excesses 3 through 17 and recover excess two from its leading powers. The new test for pairs excluding 1 gives full rank $7(\binom{19}2-3)=1176$ at excesses 2 through 17.
* With first coordinate five and level 1 active indices $(2,3,4)$, raise just the fourth threshold to 13. At fourth coordinate twelve this leaves a pair with $q=9$ at level 1. At thirteen and above this gives the $(12,12,13)$ triple of §4 with $q=8$. In all other blocks use the subdivision of §1. The verifier checks the excess lists and limits on all blocks, recording the special triple as level $-1$.

For the three additional families take $(1,j)$ with bases $(9,10)$, passive exponents $(6,7)$ and excesses 3 through 18. The first possible start is $9+10+6+7+3=35$. All positive passive shifts are absorbed by the same region. On 1,186 inputs over each passive field the prefix of 1,155 coordinates through excess 17, the seven tangent values and the seven first derivatives together have rank 1,169. This time one family alone can prescribe all seven derivatives with prefix and values zero.

To justify the four extra $K$ coordinates, repeat §5 with inversion exponent 30, degree 74 and multiplicity 14. The base has minimum pair degrees 24 through 1 and 23 otherwise. The new active sum is 37, with
$$
H_j=\sum_{a=0}^{18}h_{9+a}x^{21-a}z^{2+a}.
$$
The passive polynomial has degree 51 and exponents at least 23. Its value at $(t,1)$ is nonzero by the verifier. On the curve divide by $Q^{14}\Pi^{11}$ to get a conic through all six coordinate points, necessarily zero. The same three tangent conditions follow. After tangent cancellation, subtract $G T_j$ as in §5. The error has active degree 24, passive degree 50 and mixed degrees at least $3+22=25$. After division on the plane by $G$ the corrected degree is 71, with multiplicity at least 13 at the six chain points and order at least 22 at the coordinate points. Dividing by $Q^{13}\Pi^{11}$ yields a linear form. The same relation on the three collinear representatives forces a weighted sum of derivatives to vanish. All three weights are nonzero. Setting the other two families to zero shows the full gain of one more $K$ coordinate. The lower bound follows.

The construction above leaves ten field dimensions. [FACES.md](FACES.md) settles the question using the following distinction. An exponent of five at any of indices 2, 3 or 4 leaves an active triple including the odd degree 31. The 8,085-row proof in §4 is specific to the three even degrees. It cannot simply be permuted to these new faces.

## 7. Reproduction

Run in the repository directory with Node.js 24 and PowerShell 7.6. The first command supplies the previously proved small triple blocks. The second checks the new triple in §4. The last two test all other new blocks, passive factors, support checks and projection ranks.

~~~powershell
node .\order13.mjs
pwsh -NoProfile -File .\VerifyBox.ps1 -Triple16
node .\higher.mjs
node .\higher.mjs --second
~~~

[higher.mjs](higher.mjs) uses 82,013 by default and 72,661 with the second flag. The optional flag `--short` skips the large projections. It uses the triangular Faber coordinates of [LAYERS, §2](LAYERS.md), now through 17 drops. The order-$j$ coefficients are scaled by $7^j$, an invertible row and column scaling. The eligible starts in each block are closed under increasing active excess until truncation. Thus the change preserves the first surviving form up to a common nonzero factor. The free projection is computed with unscaled monomial columns.

The phase character of a product with powers $w$ reduces, after eliminating the last active index $j$, to $w_i-s_i s_jw_j$ modulo seven at the other active indices. The tangent rows are recovered by evaluating those characters. In §5 we vary the two passive phases, give the first active radical phase zero initially, determine the other active phase from the relation and then traverse all seven compatible choices. Only the initial phase of the second active index affects the local matrix, so a cache of seven is sufficient. Placement into common coordinates uses all the passive phases.

Integer inverse-series operations use BigInt. The other products and deferred elimination sums are bounded by $p^3+11000p^2<2^{53}$. In the Faber calculation there are at most $\binom{21}4=5985$ allocations of at most 17 drops to four factors per input and every term is reduced. In the C# calculation three residues fit in a signed 64-bit product, and there are at most 8,085 pivots. The root and nonzero-minor arguments are those in [FULL-TWELVE, §6](FULL-TWELVE.md). These computational arguments remain open to review, without human or proof-assistant verification.
