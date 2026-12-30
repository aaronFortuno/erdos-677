# The sharp rational cutoff at order eighteen

**Erdős 677 · Two length-seven configurations · 30 December 2026 · Research draft**

Use both ordered quadruples and the notation of [HIGHER.md](HIGHER.md). Let $J=J_{18}$. Its target has dimension $4080$ over $K$, or $1399440$ over $\mathbb Q$. Over $K$ take the span of the jets of all degree-50 monomials in either of the following terminal regions. Denote the two dimensions by $r_a$.

| Start $a$ | Minima | Maximum per index | Pair maximum through index 1 | Other pairs |
|---:|---|---:|---:|---:|
| 32 | $(5,5,5,5)$ | 30 | 38 | 38 |
| 33 | $(5,5,5,5)$ | 29 | 37 | 38 |

**Theorem.** For each ordered list separately the rational ranks are
$$
 \dim_{\mathbb Q} J(W_{32})=4080\cdot343=1399440,\qquad
 \dim_{\mathbb Q} J(W_{33})=4079\cdot343=1399097.
$$
Thus 32 is the largest start giving the full projection. By [CEILINGS.md, §4](CEILINGS.md) the second rank is at most the stated number. The first is the whole target. We construct lower bounds for the actual rational input spaces. This result is about interpolation and leaves the collision bound unchanged.

**Intermediate bound.** Before removing common factors on the three faces, the rational images already have subspaces supported by inputs with terminal exponents at least five and satisfying
$$
\dim_{\mathbb Q}J(W_{32})\ge343(r_{32}+1),\qquad
\dim_{\mathbb Q}J(W_{33})\ge343(r_{33}+3).
$$
The second tangent construction uses only the split $(6,6)$ of the passive exponents. The conic tests in §5 supply the remaining $10\cdot343$ dimensions at both starts.

## 1. Outer blocks and the small exponent

At degree $50-n$, $0\le n\le50-a$, lower every maximum in the row by $n$ and keep the minima. The region is closed under raising any one exponent until degree 50. It admits arbitrary $K$ coefficients on every layer by the following refinement of [HIGHER.md, §1](HIGHER.md).

Begin with the uniform threshold 9. Use the same block labels $f$ given by componentwise minima with that threshold, active indices at the threshold and $q=50-\sum f_i$. When there are one or two active indices the excesses in each block are all tuples of sum from $\max(0,q-(50-a))$ through $q$. Indeed the ceilings at the active indices or active pair give the limits on $q$ in the table below. Any passive coordinate is at most eight, so the mixed inequalities follow from the individual ceiling. With no active index a position is free by the available seven powers.

The ranks over the passive field at the largest $q$ are as follows. In each row the output rank is the whole target.

| Start | Active indices | Excess range | Rank |
|---:|---|---|---:|
| 32 | one | 3–21 | 19 |
| 32 | two | 2–20 | 1,596 |
| 33 | one | 3–20 | 18 |
| 33 | pair through 1 | 2–19 | 1,449 |
| 33 | other pair | 3–20 | 1,575 |

Projecting away the last degree suffices for rows three and four. Shorter blocks follow by projection and the addition of the available lower leading powers. For a singleton only the leading constant is needed. For a pair all powers from zero through six are available at each index at the omitted low starts. The 1,596-row test uses 1,613 inputs through 1 and 1,789 otherwise. The last row uses 1,642 inputs.

For three or four active indices subdivide successively by the thresholds $b(l)=(12-l,13-l,13-l,13-l)$ for $l=3,2,1,0$, stopping at fewer than three active indices. There are two exceptions below. The table gives bounds on $q$ for the final blocks. Through 1 means that index 1 is active.

| Level | Singleton through 1 / other | Pair through 1 / other | Triple through 1 / other |
|---:|---:|---:|---:|
| 3 | 18 / 17 | 17 / 16 | — |
| 2 | 15 / 15 | 14 / 14 | — |
| 1 | 11 / 11 | 10 / 10 | — |
| 0 | 8 / 8 | 7 / 7 | 6 / 5 |

At level 2, if three indices are active and the remaining nonfirst exponent is five, raise the first threshold alone from 10 to 11. At exponent 10 this leaves a pair with $q=13$. Otherwise the active bases are $(11,11,11)$ and $q=12$. This is precisely the full prefix of the test in §5. The active coefficient map is unchanged when the passive exponent rises from four to five, since in each case all seven powers at the passive index are available and only zero passive shift is used. At level 1 with three active indices and first exponent five, raise the fourth threshold alone from 12 to 13 as in [HIGHER.md, §6](HIGHER.md). This gives a pair with $q=9$ or the triple $(12,12,13)$ with $q=8$.

The function **audit** in [Tangent18.mjs](Tangent18.mjs) enumerates all positions and compares every final block to the complete excess list with the stated lower cutoff. It checks closure and the table above. It obtains 777 labels at start 32 and 718 at start 33. At level 3 use the earlier tests in [HIGHER.md](HIGHER.md) and the additional full singleton check through excess 18 at index 1. At level 2 the additional checks give full rank 16 for singletons and $7\binom{16}{2}=840$ for pairs, including excess zero. All lower levels use the earlier certificates. Omitted low starts in those tests are restored by leading powers as in that note. Thus each diagonal block has full output rank and the triangular argument gives arbitrary coefficients over $K$ on the whole region, in particular on the terminal layer while zeroing the prefix.

The individual maxima 30 and 29 also hold for all of $W_{32}$ and $W_{33}$ respectively. If the exponent at one index in a terminal coefficient were larger, the active starts after extracting the remaining three coordinates would be at least 13, because their sum differs from the terminal degree by at most $50-a$. The active coefficients are in $K$. Their outputs through active degree 29 vanish by the prefix condition. On the full list of starts at least 13, these 17 outputs already have full column rank, 12 at index 1 and 16 otherwise. These maxima are attained in the free regions, for instance by permutations of $(30,8,6,6)$ and $(29,8,7,6)$ respectively.

## 2. Two exceptional families

Use the following starts, with positive passive shifts removed by §1. The active indices have base $(9,9)$ in both cases. Unshifted terms exceed their active pair cap by one. Any term shifted at least once passively returns to the preceding region at its own layer. This follows by the bounds on total excess or by the exhaustive shift check in [Tangent18.mjs](Tangent18.mjs).

| Start | Active pair | Passive split in increasing index order | Active excess | Inputs | Prefix | With values |
|---:|---|---|---|---:|---:|---:|
| 32 | $(3,4)$ | $(5,6)$ | 3–21 | 1,642 | 1,575 | 1,582 |
| 33 | $(1,j)$ | $(6,6)$ | 3–20 | 1,466 | 1,428 | 1,435 |

As in [HIGHER.md, §2](HIGHER.md), after four derivatives and inversion take out $\prod_i t_i^{32}$. This gives forms of degree 82 and jets of multiplicity 15. Use $x,z$ for the active coordinates $y_i,y_j$ and $v,w$ for the passive coordinates $y_k,y_l$ in increasing index order. Here $y_i=1/t_i$, and the linear, quadratic and complementary cubic coefficients are respectively $L_i=s_i(\alpha_i^2-1)$, $Q_i=s_i(\alpha_i^4-1)$ and $g_i=s_i(\alpha_i^{-2}-1)$, with $s=(1,1,\epsilon,-1)$ as in [FACES.md](FACES.md). Put $C=V(L,G)$, $\Pi=\prod y_i$, $\rho=-g_i/g_j$ and $t=-L_l/L_k$. Near the marked point $P_{ij}$ on $C$ in the chart $w=1$ we have $v=t+O(z)$ and $x=\rho z+O(z^2)$.

The terms using only passive derivatives have the form
$$
 H(x,z)P(v,w),\qquad H=\sum_{u=0}^{E-18}h_u x^{23-u}z^{41-E+u},\qquad
 P=\sum_{b=0}^4\binom4b(c)_b(d)_{4-b}\,v^{32-c+b}w^{36-d-b},
$$
where $E=39,38$ respectively is the terminal active sum and $(c,d)$ is the passive split. The coefficients $h_u$ correspond to active exponents $(9+u,E-9-u)$. Parentheses are falling factorials. Terms with an active derivative land in the original pair bounds because they reduce the only excessive sum. The mixed sums before differentiation are at most $30+6=36$ and $29+6=35$ respectively.

The table counts ranks over the passive field for all prefix outputs and then the seven compatible conjugates of $H(\rho,1)$. Full stacked rank makes this value arbitrary over $K$ on the prefix kernel. The passive value $P(t,1)$ is nonzero for both signs and every indicated pair. This proves attainability of the data used below. The geometry is needed to show that they survive the projection.

## 3. Start 32

The free image lies in the jets of forms with all pair degrees at least 26. Suppose that a family output lies in this image. Correct it by a free form so that its jets vanish. On $C$ the resulting degree-82 form vanishes to order at least 26 at all six marked points except possibly $P_{34}$, where the minimum is 25.

Divide on $C$ by $Q^{15}\Pi^{12}$ using the division rules of [FULL-THIRTEEN.md, §3](FULL-THIRTEEN.md). The remaining quartic has order at least two at five points and at least one at $P_{34}$. Divide successively by $y_1,y_2$ on the curve. All three required zeros occur on each line at the corresponding step. The conic left vanishes at the five points other than $P_{12}$. Divide by $y_3$. The resulting linear form vanishes at $P_{14},P_{24}$ and is proportional to $y_4$ on the plane. Thus the quartic is a multiple of $\Pi$ modulo $G$, so the original order at $P_{34}$ was at least 26.

In particular $H(\rho,1)P(t,1)=0$. This forces the arbitrary tangent value to vanish in any relation, proving the gain of 343 rational dimensions.

## 4. Start 33 with a single passive split

The free image at start 33 uses pair orders at least 27 through 1 and at least 26 elsewhere. For each of the three active pairs $(1,j)$ use the passive split $(6,6)$. Suppose a sum of the three family outputs lies in the free image. Include the terms with an active derivative in the correction. We only need the resulting pair inequalities, without assuming these terms belong to the attainable free image. We obtain a degree-82 form
$$
S=U+\sum_{j=2}^4 H_j P
$$
with multiplicity 15 at all six chain points, where $U$ satisfies the free pair orders. Here $P$ denotes the passive polynomial in the coordinates complementary to each pair. The mixed pair orders of each family are at least $64-35=29$. On $C$, all coordinate points have order at least 26. Division by $Q^{15}\Pi^{13}$ leaves a constant $\lambda$. At each $P_{1j}$ only its matching family can contribute at order 26. In its notation, putting $Q_p(v)=Q(0,0,v,1)$ in active then passive coordinate order gives
$$
H_j(\rho,1)P(t,1)=\lambda\,\rho^{13}t^{13}Q_p(t)^{15}.
\tag{1}
$$
This already gives two independent conditions on the three tangent values. A normal coefficient forces the third.

Set $S'=S-\lambda Q^{15}\Pi^{13}$. It has the same required jet vanishing and lies in the ideal of $C$. Its monomials have every pair degree at least 26. By the ambient division argument of [W44-THIRTEEN.md, §2](W44-THIRTEEN.md),
$$
S'=G B+L E,
$$
where $B,E$ have degrees 79,81 and all pair degrees at least 25,26 respectively. To check the lifting in these degrees, on the plane the quotient of $S'$ by $G$ has multiplicity at least 25 at each marked point. The space spanned by degree-79 monomials of all pair degrees at least 25 restricts to plane dimension $\binom{81}{2}-6\binom{26}{2}$ by the count of [CEILINGS.md, §2](CEILINGS.md), since $78>3\cdot24$. These six sets of plane multiplicity conditions are independent. At any one point use the two nonvanishing coordinates each to power 25 to kill the other five sets. The remaining degree 29 allows arbitrary jets through degree 24 there. Thus the quotient lifts to $B$ with the stated bounds. Subtract $GB$ and divide by $L$, preserving pair degrees.

At each chain point the local parameters $L,G$ and a curve parameter are independent. The linear normal coefficients of $S'$ therefore show that the restriction of $E$ to $C$ vanishes there to order at least 14. Divide on $C$ to obtain $E=Q^{14}\Pi^{13}M$ with $M$ linear.

At a fixed active pair put $x=\rho z,w=1$ but keep $v$ variable. The leading term of $G$ in $z$ vanishes identically since $g_j\rho+g_1=0$. Consequently $G B$ has no contribution at order 26. As $E$ has pair degree at least 26, the coefficient $E_{26}(v)$ of $z^{26}$ in this substitution satisfies
$$
(L_k v+L_l) E_{26}(v)
 = H_j(\rho,1)P(v,1)-\lambda\rho^{13}v^{13}Q_p(v)^{15}.
$$
Differentiate in $v$ and evaluate at $t$, using (1). The coefficient $E_{26}(t)$ is also the order-26 coefficient along the curve since substitution of higher terms cannot affect it. Comparing with $Q^{14}\Pi^{13}M$ gives
$$
 M(P_{1j})=\lambda\,D_j,\qquad
 D_j=\frac{Q_p(t)\left(P'(t,1)/P(t,1)-13/t\right)-15Q_p'(t)}{L_k}.
$$
The prime on $P$ is the first partial derivative. As in [FULL-THIRTEEN.md, §3](FULL-THIRTEEN.md), the three representatives satisfy
$$
 P_{12}/L_4-P_{13}/L_4+P_{14}/L_3=0.
$$
The coefficient $D_2/L_4-D_3/L_4+D_4/L_3$ is nonzero. Its reductions in the order of the two ratio lists are $(11558,81635)$ at 82,013 and $(30182,13449)$ at 72,661. Applying $M$ to the relation gives $\lambda=0$. Equation (1) now forces each of the three arbitrary tangent values to vanish. This proves an additional $3\cdot343=1029$ independent rational dimensions on the start-33 free image.

## 5. Three faces and the last ten dimensions

The following active test supplies both the prefix used in §1 and the terminal data needed here. It does not depend on any of the preceding rank conclusions. Use the original coordinates and $L,Q,G$ of [FACES.md, §§1–3](FACES.md) from now on, undoing the inversion of §§2–4. At each $j=2,3,4$ take passive exponent four with the three other exponents starting at eleven. The total start is 37. The active caps before subtracting twice the starting excess are $(9,10,10)$. Use all active excesses of total at most 13, with powers from zero through the smaller of six and the remaining cap. There are 23,398 columns over $R=\mathbb Q(\alpha_j)$. Use the eight terminal coordinates (4) of [FACES.md](FACES.md) on the homogeneous excess form of degree 13. The full prefix has $\binom{15}{3}=455$ positions over $K$.

[Faces18.cs](Faces18.cs) at $p=72661$ gives the following ranks over the passive field. Each of the six tests reaches its full output rank. Elimination stops once all rows are spanned.

| Sign | Passive index | Prefix rank | Rank with the eight coordinates |
|---:|---|---:|---:|
| $+1$ | 2, 3, 4 separately | 22,295 | 22,687 |
| $-1$ | 2, 3, 4 separately | 22,295 | 22,687 |

For the calculation use the monic Faber polynomials of [LAYERS.md, §2](LAYERS.md). Write $X=Z B(u)$, $u=Z^{-2}$. Here the unscaled $B$ has constant term one and satisfies
$$
 B^7-14uB^5+49u^2B^3-36u^3B=1 .
$$
For each power $e$, subtract lower Faber polynomials in descending degree to cancel the terms of $B^e$ at orders 1 through $\lfloor e/2\rfloor$. Denote the resulting normalized coefficients by $F_{e,t}$. At an index with remaining cap $b$ and chosen power $e$, the terms at shift $t+v$ are
$$
 F_{e,t} F_{b-e,v}\,\alpha_i^{e-2t}.
$$
With active signs $\sigma=(\sigma_1,\sigma_2,\sigma_3)$, write $w_i=e_i-2t_i$. For the prefix the two Fourier indices modulo seven are $w_i-\sigma_i\sigma_3 w_3$ for $i=1,2$ in active order. At the terminal degree evaluate these characters at all 49 compatible phases, then apply (4) using the corresponding conjugate coefficients. This is the split form of the $R$-linear map. Invertibility of the Fourier transformation and the lifting argument of [FACES.md, §5](FACES.md) prove full rank in characteristic zero. The change back to ordinary variables is triangular, with identity on the first surviving layer. We can therefore set the active prefix to zero and prescribe the eight coordinates over $K$ by rational inputs.

If the passive exponent increases, the resulting position in layer $50-n$ has all exponents at least five, $v_i+n\le24$ and $v_i+v_k+n\le35$ for $i\ne k$. These are positions in §1 at either start. All such shifts are removed simultaneously using §1. The Faber changes only raise exponents and the region is closed under raising. Equivalently one can first undo the coordinate change on the zero-prefix family and correct in ordinary variables. The remaining terminal terms are
$$
 H=t_j^4\prod_{i\ne j} t_i^{11}\, f((t_i)_{i\ne j}),\qquad \deg f=13 .
$$

At multiplicity $m=15$ the initial factor $E=\prod_i t_i$ gives $d=42$ and $h=3$ in [FACES.md, §2](FACES.md). All terminal terms of §§1–4 have exponents at least five, hence after $D^4$ the jets lie in $T(E)$. Remove $t_2,t_3,t_4$ successively. On the face $t_j=0$ only the four derivatives in $t_j$ survive after division by the remaining factor $E'=E/t_j$. The multiplier of $f$ is $24\prod_{i\ne j}t_i^{11}/E'$, a unit there at both points of the conic. By the lemma, the new contributions span each successive quotient, giving gains $6,3,1$ over $K$ in units of 343 rational dimensions. At each step the earlier family lies in the denominator of the quotient. It need not fill that denominator. This distinction is essential at start 33.

## 6. Projection and reproduction

The verifier orders the monomials in three batches. First use the start-33 region. Then increase the pair cap through 1 to 38 while retaining the individual maximum 29. Finally raise the individual maximum to 30. The 4,689, 4,878 and 4,926 cumulative columns give modular ranks 4,066, 4,069 and 4,069 respectively. As in [HIGHER.md, §1](HIGHER.md) the computation uses the common displacement coefficient of order four and jets through degree fourteen at six points. Nonzero minors certify the lower bounds. No deficient modular rank is taken as an upper bound.

Combining the three computations gives, in units of 343 rational dimensions,
$$
 4069+1+10=4080\quad(a=32),\qquad
 4066+3+10=4079\quad(a=33).
$$
These match the target and the upper bound respectively, proving the theorem.

Run [Tangent18.mjs](Tangent18.mjs) with Node.js 24 after the earlier certificates in [HIGHER.md](HIGHER.md).

~~~powershell
node .\Tangent18.mjs
node .\Tangent18.mjs --second
node .\Tangent18.mjs --projection
pwsh -NoProfile -File .\VerifyFaces18.ps1
~~~

The default prime is 82,013. The second flag selects 72,661. The two commands without the projection flag check the outer ranks, passive tails, tangent data, and the normal compatibility coefficient. The projection flag instead computes the three ranks of the free columns and can optionally be combined with the second flag. The active checks use scaled Faber coordinates through 19 drops, phase characters and the same lifting argument as [HIGHER.md, §7](HIGHER.md). The extra check for start 31 is explained in [NINETEEN.md](NINETEEN.md). There are at most $\binom{23}4=8855$ drop allocations with at most four factors. Each term is reduced. Elimination has at most 4,080 pivots, and the bound $p^3+14000p^2<2^{53}$ suffices. The series table uses BigInt. For §5 the separate PowerShell 7 verifier uses 72,661 and the same roots as [FACES.md](FACES.md). Each product of three residues fits in a signed 64-bit integer. With at most $\binom{19}{6}=27132$ allocations of six drops and 22,687 pivots the delayed sums are bounded by $(27132+22687)p^2<2^{53}$. The vector operations are exact on these integers. To run one test, append e.g. `-Sign -1 -Passive 3`. No independent human or proof-assistant verification is claimed.
