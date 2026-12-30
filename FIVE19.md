# Rational ranks with all terminal exponents at least five

**Erdős 677 · Two length-seven configurations · 30 December 2026 · Research draft**

Fix either ordered list $(5/4,5/2,6/5,15/4)$ or $(6,12,6/5,60)$. Let $\alpha_i$ be the positive seventh roots, $K=\mathbb Q(\alpha_1,\ldots,\alpha_4)$, $\Pi=\prod_i t_i$, and $V_d$ the degree-$d$ forms over $K$. Write $J=J_{19}=B_{15}D^4$ and let $W_a$ be the rational layer space of [LAYERS.md](LAYERS.md). We study
$$
 S_a=W_a\cap \Pi^5 V_{30}.
$$
The exponent restriction is imposed only on the **terminal** form. In particular, we allow inputs and intermediate coefficients with exponents below five. The proof first characterizes the relevant boundary coefficients by extracting two passive powers, and then checks their independence after applying $J$.

**Theorem.** For both ordered lists the following rational ranks are exact. The last column also uses the four coordinate faces of [NINETEEN.md, §5](NINETEEN.md).

| Start $a$ | Interior rank over $\mathbb Q$ | Additional pair rank over $\mathbb Q$ | $\dim_{\mathbb Q} J(S_a)$ | $\dim_{\mathbb Q} J(W_a)$ at least |
|---:|---:|---:|---:|---:|
| 33 | 1,521,548 | 16,758 | 1,538,306 | 1,556,142 |
| 32 | 1,564,423 | 19,698 | 1,584,121 | 1,601,957 |
| 31 | 1,592,206 | 13,230 | 1,605,436 | 1,623,272 |

Since $[K:\mathbb Q]=343$ and none of the three ranks of $J(S_a)$ is divisible by 343, none of these three rational images is closed under multiplication by $K$.

## 1. Interior and boundary

Let $P_5(A,B)$ denote the $K$-span of the degree-50 monomials with exponents at least five and pair sums at most $A$ through index 1 and $B$ elsewhere. The interior space $\widehat I_a$ of [INTERIOR19.md](INTERIOR19.md) is $P_5(A_0,B_0)$ with the indicated caps, without individual maxima. The larger caps $(A,B)$ follow from [NINETEEN.md, §1](NINETEEN.md).

| $a$ | $(A_0,B_0)$ | $(A,B)$ | Boundary active pair $i<j$ | Active sum $E$ | Ordered passive split $(c,d)$ |
|---:|---|---|---|---:|---|
| 33 | 37, 38 | 38, 38 | $i=1$ | 38 | $(5,7),(6,6),(7,5)$ |
| 32 | 38, 38 | 38, 39 | $i>1$ | 39 | $(5,6),(6,5)$ |
| 31 | 38, 39 | 39, 39 | $i=1$ | 39 | $(5,6),(6,5)$ |

For each row there are three choices of pair. The passive split assigns exponents $c,d$ to the complementary indices $k<l$. The interior construction supplies the entire $J(\widehat I_a)$ over the rationals using elements of $S_a$, by the equality of images in [INTERIOR19.md](INTERIOR19.md). Every coefficient outside the interior must occur on at least one of the boundaries in the table. Sections 2–3 bound the contribution of each such pair and split separately.

## 2. Extracting a passive coefficient

Fix a boundary pair and split. Put $R=\mathbb Q(\alpha_k,\alpha_l)$. Any three radicals generate $K$ with the basis of powers zero through six by [FULL-THIRTEEN.md](FULL-THIRTEEN.md). Thus $[R:\mathbb Q]=49$, and either active radical alone has degree seven over $R$.

Use the original branch series $S_r(t_r)=Y_r/X_r$ of [LAYERS.md, §1](LAYERS.md), of constant term $\alpha_r$, with degrees $d_1=31$ and $d_2=d_3=d_4=32$. Inputs are products of
$$
 t_r^{b_r} S_r(t_r)^{e_r},\qquad 0\le e_r\le\min(6,d_r-2b_r).
$$
A negative upper limit means there is no input. Before applying the terminal map, take an arbitrary rational input combination with starts $\sum b_r\ge a$ and layers below 50 zero. Extract $[t_k^c t_l^d]$ from it. The result through active degree $E=50-c-d$ is an **$R$-linear** combination of
$$
 t_i^u t_j^v S_i(t_i)^e S_j(t_j)^f,\qquad
 u+v\ge D_0=a-c-d=E-(50-a).
 \tag{1}
$$
In fact, terms with $b_k>c$ or $b_l>d$ contribute zero. For every other term, $u+v\ge a-b_k-b_l\ge D_0$, and the passive multiplier is the product of the coefficients at shifts $c-b_k,d-b_l$ in the two passive series. These belong to their respective radical fields even for positive shifts. The active prefix in (1), through degree $E-1$, vanishes by the full prefix hypothesis. No cancellation is assumed separately at any passive start, or separately for each active input.

We next eliminate small active starts in this already extracted combination. The univariate tests of [Five19.mjs](Five19.mjs) give full column ranks over $K$ for each indicated index.

| Active index | Starts at least | Output degrees | Rank |
|---|---:|---|---:|
| 1 | 13 | 13–29 | 12 |
| 2, 3, 4 | 13 | 13–29 | 16 |
| 1 | 12 | 12–30 | 19 |

For fixed $u$, assume smaller $i$-starts have already been removed. The coefficient at $t_i^u$ is a combination of the univariate inputs at $j$, with starts $v\ge D_0-u$. Its coefficient on a given $(v,f)$ has the form $\sum_e r_{u,v,e,f}\alpha_i^e$ with $r_{u,v,e,f}\in R$, grouping equal active inputs in (1). Its outputs through degree $E-1-u$ vanish. When the relevant univariate test applies, all the displayed sums are zero. Independence of the seven powers over $R$ makes each $r_{u,v,e,f}$ zero. This removes the whole start, including its higher shifts. We can then repeat in increasing $u$ and subsequently interchange $i,j$ for the other coordinate.

For starts 33 and 32 we have $D_0=21$. Every active start at most eight forces the other start to be at least 13, with outputs known through at least 29. At start 31, $D_0=20$. Remove $i$-starts through seven and $j$-starts through seven the same way. When the $j$-start equals eight the remaining index is 1, with starts at least 12 and outputs known through 30. The final univariate test removes this case. Thus the active starts obey the respective bases $(x,y)$ in the next table.

## 3. The prefix and ten coefficients along the marked line

Work in the original coordinates and put $s=(1,1,\epsilon,-1)$ with $\epsilon=1,-1$ respectively. Write $L=\sum_r L_r t_r$ with $L_r=s_r(\alpha_r^{-2}-1)$, as in [FACES.md, §1](FACES.md). On the active line $t_k=t_l=0$ in the chart $t_j=1$, its zero has $t_i=\tau=-L_j/L_i$. If the terminal coefficients from (1) are $h_u$ at exponents $(u,E-u)$, retain the first ten Taylor coefficients at $\tau$ of
$$
 T(X)=\sum_{u=x}^{E-y} h_u X^{u-5}.
 \tag{2}
$$
This is the active binary form after removing five powers at each index and setting $t_j=1$.

Use inputs (1) with $u\ge x,v\ge y$ and active total from $D_0$ through $E$. Each output coordinate in $K$ contributes seven coordinates over $R$. The prefix uses all positions with the same lower bounds and total through $E-1$. The last rank stacks the prefix with the ten coefficients (2). The results hold for every pair in its row, for both signs.

| $a$ | $(x,y)$ | $D_0$ | Inputs over $R$ | Prefix rank over $R$ | Stacked rank over $R$ | Prefix nullity over $R$ |
|---:|---|---:|---:|---:|---:|---:|
| 33 | 9, 9 | 21 | 1,466 | 1,428 | 1,466 | 38 |
| 32 | 9, 9 | 21 | 1,642 | 1,575 | 1,642 | 67 |
| 31 | 8, 9 | 20 | 1,774 | 1,729 | 1,774 | 45 |

The prefix has full row rank, and the stacked matrix has full column rank. Therefore (2) detects the full prefix kernel. Section 2 implies that the rational dimension of the boundary contribution for a fixed pair and split is at most 49 times the stated nullity. This gives an upper bound even without assuming disjointness of the different boundary supports. Map a form to its list of boundary coefficients and note that the kernel lies in $\widehat I_a$.

## 4. Realizing the separate families

Conversely take any element of a listed prefix kernel over $R$. Use passive starts exactly $c,d$. The unshifted terms of their available powers span $R$ by rational combinations, so each desired coefficient in (1) can be supplied independently. The total starts are at least $a$. Terms with no passive shift give zero prefix and the chosen boundary array.

Every positive passive shift through layer 50 is in the freely attainable region for its own layer. Indeed for any such term let $n$ be the difference of its degree from 50, taken nonnegative, and $\delta\ge1$ the total passive shift. The active sum plus $n$ is $E-\delta$ and is within its interior cap. The two active exponents plus $n$ are separately at most $E-y-1$ and $E-x-1$. Any mixed pair sum plus $n$ is at most $E-\min(x,y)+\max(c,d)$, which is at most 36, 36 and 37 in table order. The passive pair sum plus $n$ is at most $50-x-y$, and the stronger bound $50-D_0$ follows from the active start condition. Each passive exponent plus $n$ is at most $\max(c,d)+50-a$. These bounds give individual maxima at most 29, 30 and 30 and all required pair bounds. The minima hold at every index.

By [Tangent18.md, §1](Tangent18.md) and [NINETEEN.md, §5](NINETEEN.md) all these positive shifts can be cancelled together, through the terminal layer, by other rational inputs in the interior region. The remaining boundary array lies in $S_a$. In particular the unshifted exponent at index $j$ can reach 31 at start 31. This exponent does not occur in the shifts that have to be removed and need not satisfy the individual interior maximum 30. Distinct pairs and splits are disjoint here. In each array both active exponents are at least eight and both passive exponents are at most seven.

## 5. Independence after the fourth derivative

For the larger caps $(A,B)$ of §1, the rank of the raw multiplicity-20 jets on $P_5(A,B)$ equals the rank after applying $J$. For $(38,38)$ and $(38,39)$ this is the equality proved in [INTERIOR19.md](INTERIOR19.md). For $(39,39)$ it follows from the raw upper bound 4,717 of [RAW19.md](RAW19.md) and the matching projection calculation of [RelaxedRank.cs](RelaxedRank.cs). Since $J$ factors through the raw jets, the two kernels coincide on each of these spaces.

Suppose a sum of the realized boundary arrays projects into $J(\widehat I_a)$. After adding an interior correction, the resulting form $\Pi^5 f$ has zero $J$ and lies in $P_5(A,B)$. Consequently the degree-30 form $f$ vanishes to multiplicity 20 at all six chain points. By [FACES.md, §1](FACES.md), $f\in (L,Q,G)^{20}$ with homogeneous multipliers, where the degrees are $1,2,3$ respectively. Every product of 20 generators of degree at most 30 contains at least ten copies of $L$, so $L^{10}$ divides $f$.

Fix the active pair $i,j$ and put $b=c+d-10$. All terms of $f$ have total degree at least $b$ in the complementary variables $t_k,t_l$, by the cap on $i,j$. Division by $L^{10}$ preserves the least total degree in $t_k,t_l$ because the degree-zero part $(L_i t_i+L_j t_j)^{10}$ is nonzero. Thus every coefficient of total degree exactly $b$ in these two variables is divisible by $(L_i t_i+L_j t_j)^{10}$. For the coefficient at $(c-5,d-5)$ only the matching pair and split contributes. The interior has degree at least $b+1$, and every other pair has one active exponent at least eight at a passive index before removing the fifth powers. In the chart $t_j=1$ that coefficient is exactly (2). Its ten Taylor coefficients must vanish. The stacked rank forces the entire family element to be zero.

This proves independence of all the pair contributions modulo the interior after projection. There are respectively nine, six and six families. Multiplication by $49$ and by the nullities in §3 gives $16758,19698,13230$ rational dimensions. Adding the interior ranks proves the first assertion. As $J(S_a)$ is contained in the jets of forms with common factor $\Pi$ after differentiation, the successive face gains $21+15+10+6=52$ in [NINETEEN.md, §5](NINETEEN.md) still add $52\cdot343$ independent rational dimensions. This proves the final column without any assumption of $K$-linearity on $J(S_a)$.

## 6. Exact ranks after taking the field span

Consider taking the span over $K$ only after imposing all prefix equations over $\mathbb Q$. This gives the following larger ranks.

| $a$ | $\dim_K\operatorname{span}_K J(S_a)$ | Rational dimension of this span | Excess over $\dim_{\mathbb Q} J(S_a)$ |
|---:|---:|---:|---:|
| 33 | 4,561 | 1,564,423 | 26,117 |
| 32 | 4,642 | 1,592,206 | 8,085 |
| 31 | 4,717 | 1,617,931 | 12,495 |

For this calculation impose all seven compatible phases of the prefix as before, and instead of (2) append all terminal coefficients in just the principal phase. The increase in rank is $21,22,23$ respectively, exactly $E-x-y+1$. Indeed the prefix is the scalar extension of the $R$-linear prefix of §3. Extending its kernel to $K$ and applying the active terminal map by $K$-linear combinations gives precisely the $K$-span of the terminal outputs of that kernel. A further extension to a splitting field gives the indicated matrix, with one embedding selected for the terminal coefficients. Thus the $K$-span contains the entire active strip for each split.

At starts 32 and 31, these strips and the interior suffice up to individual maximum 30 in $P_5(A,B)$. Indeed, if the active sum is 39 with both exponents at most 30, both are at least nine. Every monomial outside the interior up to that maximum is therefore one of the tested terminal positions. The upper and lower bounds on the two larger spaces coincide as in §5.

At start 33 an active sum of 38 with maximum 30 could also have endpoints $(8,30)$ and $(30,8)$ outside the strip. After dividing by $\Pi^5$, the corresponding binary monomial $F(t_i,t_j)$ has exponents $(3,25)$ or $(25,3)$. Choose $F_0$ in the span of $t_i^r t_j^{28-r}$ for $4\le r\le24$ matching the first twenty Taylor coefficients of $F$ at $\tau$ in the chart $t_j=1$. This is possible since $\tau\ne0$ and twenty consecutive powers starting with the fourth span that quotient. Write
$$
 F-F_0=(L_i t_i+L_j t_j)^{20}U .
$$
The quotient $U$ retains at least three powers of each active coordinate by coprimality. With $P=t_k^{c-5}t_l^{d-5}$, the form $L^{20}UP$ has zero raw jets. Its terms of total passive degree two are $(F-F_0)P$. All remaining terms have passive degree at least three and each active exponent at least three, so multiplying them back by $\Pi^5$ puts them in $\widehat I_{33}$. Thus the endpoint images also lie in the $K$-span. This reaches the rank 4,561 of the larger space with individual maximum 30, proving the table.

## 7. Verification

Run the interior calculations of [NINETEEN.md](NINETEEN.md) together with the following from the repository directory using PowerShell 7 and Node.js 24.

~~~powershell
pwsh -NoProfile -File .\VerifyApex.ps1 -ProjectionOnly
node .\Five19.mjs
~~~

[Five19.mjs](Five19.mjs) works at 72,661 with the least roots and primitive seventh root of [CEILINGS.md, §1](CEILINGS.md). It expands the original branch series through 19 shifts. For $z$ equal to the chosen radical and $t=X^{-2}$ it solves
$$
 S^7-14t S^5+49t^2 S^3-36t^3 S=z^7(1-14t+49t^2-36t^3),\qquad S(0)=z.
$$
The successive division by $7z^6$ is valid and the residual is checked at each order. For an active pair vary the two roots by phases $\omega^h,\omega^{-s_i s_j h}$ for $0\le h<7$, holding both passive radicals fixed. These seven embeddings split $K/R$. In each phase (2) uses the corresponding conjugate of $\tau$. The verifier inserts each input as a row, with the prefix columns first. Rows whose prefix reduces to zero are then reduced in two separate matrices, one for the Taylor coefficients across all phases and the other for the terminal coefficients in the principal phase. These checks yield full row or column ranks on the respective outputs or inputs as required. The conclusions over characteristic zero use nonzero minors and the known full prefix rank.

The largest sum for an entry in the elimination includes at most 23 initial products and fewer than 1,800 pivot contributions. Each product of reduced residues is less than $p^2$. The recurrence, binomial coefficients through degree 31 and modular operations are within the same exact integer range, with $p^3+2000p^2<2^{53}$. This calculation concerns the two ordered lists and does not determine the rank on all of $W_a$.
