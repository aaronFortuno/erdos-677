# The next obstruction at order twenty

**Erdős 677 · Two length-seven configurations · 30 December 2026 · Research draft**

**Update.** [The completed order-20 argument](RANKS20.md) proves that start 28 suffices, with exact ranks also at starts 29 and 30. The results here give the necessary start and the first lower bounds.

Fix either ordered list in [APEX19.md](APEX19.md). The projection $J_{20}=B_{16}D^4$ takes jets of multiplicity 17 at the six chain points. Its unrestricted image has dimension $5814-\binom73=5779$ over the degree-343 field $K$. Indeed fourth differentiation maps $V_{50}$ onto $V_{46}$, and the defect formula in [FACES.md, §2](FACES.md) has $h=3\cdot17-46=5$. The maximum formal rational rank is $5779\cdot343=1982197$.

**Necessary start.** At order twenty one must start at layer **28 or earlier** to attain that image by rational inputs. We use only the pair restrictions and the jet geometry, so the obstruction still applies after taking the $K$-span of the terminal forms once the prefix has been imposed.

## 1. Inverted restrictions

Write $P(A,B)$ for the larger monomial spaces in [NINETEEN.md](NINETEEN.md). Let $L,Q,G$ be the inverted linear, quadratic and cubic forms and put $\Pi=\prod y_i$ in those coordinates. For the pair caps at starts 31, 30 and 29 we use the same coefficient extraction as in [CEILINGS.md, §1](CEILINGS.md). The required caps are $(39,39)$, $(39,40)$ and $(40,40)$ respectively.

At each chain point further project the local jet to its quotient modulo $(L,G)^b$. Denote the six resulting spaces together by $Z_b$. For $1\le b\le3$,
$$
 \dim_K Z_b=6\sum_{s=0}^{b-1}(s+1)(17-s).
$$
The formal image still projects onto all of $Z_b$. In the original parameters $L_t,G_t,Q_t$, the required local monomials have total order at most 16 and combined exponent of $L_t,G_t$ below $b$. Their homogeneous degrees are at most 34. Point selection requires five more degrees, which is within the available 46. Now apply the increasing-order argument and coordinate inversion of [NINETEEN.md, §1](NINETEEN.md). Every lost dimension on $Z_b$ is additional to the 35 already lost in the formal image.

Use inversion exponent $p_0=\lfloor(3B-50)/2\rfloor$. After inversion the containing polynomial space is $U_d(c,h)$ with
$$
 d=4p_0-46,\quad c=2p_0-B,\quad h=B-A .
$$
Here $h$ denotes the difference of the caps. It is unrelated to the defect parameter in the introduction. At transverse order $s$ the count of [NINETEEN.md, §2](NINETEEN.md) gives at most $(s+1)(3d-6c-3h-3s)$ representatives before subtracting independent kernel classes. The required inequalities $D-1>3(C+h-1)$ hold for $D=d-i-3j$, $C=c-j$, $i+j<b$, also after replacing $(D,C)$ by $(D-3,C-1)$.

| Start | $(d,c,h)$ | $b$ | $\dim Z_b$ | Representatives at most | Extra kernel class |
|---:|---|---:|---:|---:|---|
| 31 | 86, 27, 0 | 3 | 564 | $96+186+270=552$ | $LGQ^{15}\Pi^{13}$ |
| 30 | 94, 30, 1 | 2 | 294 | $99+192=291$ | $LQ^{16}\Pi^{15}y_1$ |
| 29 | 94, 30, 0 | 1 | 102 | $102$ | $Q^{17}\Pi^{15}$ |

Each class has the stated degree, the required pair orders and multiplicity at least 17 at the six chain points. To see it is nonzero modulo $(L,G)^b$, use a smooth point on the cubic $V(L,G)$ away from $Q\Pi=0$ as in [NINETEEN.md, §3](NINETEEN.md). The transverse term of order $b-1$ is a nonzero multiple of $LG$, $L$ or 1 respectively. This subtracts one from each count. The additional deficits are therefore at least 13, 4 and 1. Nesting proves the necessary start.

## 2. Checking sharpness when only pairs are imposed

Use [RelaxedRank.cs](RelaxedRank.cs) with the order-20 tests. In these lower bounds even imposing all exponents at least three suffices. Successively include newly admitted columns, using the order in [CEILINGS.md, §5](CEILINGS.md), and project by the four-factor Taylor recurrence at the principal specialization for each list.

| Start | Pair caps | Exact relaxed rank over $K$ | Upper bound on actual rational rank |
|---:|---|---:|---:|
| 31 | 39, 39 | 5,766 | 1,977,738 |
| 30 | 39, 40 | 5,775 | 1,980,825 |
| 29 | 40, 40 | 5,778 | 1,981,854 |
| 28 | 40, 41 | 5,779 | 1,982,197 |

In each case the indicated rank is reached modulo 72,661 and hence is a lower bound over $K$. These match §1 and the formal dimension. The last row uses the further pair check at $n=22$ in [PairBounds.cs](PairBounds.cs). That row does not establish full rank on the actual inputs.

## 3. Two larger regions of genuinely available coefficients

Consider all indices $v$ of degree $50-n$, $0\le n\le50-a$. Impose $v_1\ge4$, $v_i\ge5$ at the other three indices. The upper constraints are $v_i+n\le M_i$, $v_i+v_j+n\le A$ through index 1 and $\le B$ otherwise. We use

| Start $a$ | $M$ | $A$ | $B$ | First thresholds |
|---:|---:|---:|---:|---|
| 29 | $(32,32,32,32)$ | 39 | 40 | $(8,8,8,8)$ |
| 28 | $(32,33,33,33)$ | 40 | 40 | $(7,8,8,8)$ |

These rows use stricter pair caps than §2. We prove that every coefficient in the region can be set arbitrarily in $K$ using rational inputs, including setting all layers before 50 to zero.

Both regions are closed under raising any one exponent through degree 50. Use the block convention of [HIGHER.md, §1](HIGHER.md). Label a position by $f=\min(v,b)$ componentwise at the current threshold $b$. An index attaining its threshold is active. Set $q=50-\sum_i f_i$, $N=50-a$. Terms changing their label increase its sum. A diagonal block fixes the passive exponents, with all powers through six available there. With no active indices the coefficients can therefore be set freely.

For one or two active indices at the initial thresholds, the excess vectors are exactly those with sum from $\max(0,q-N)$ to $q$. For a singleton the individual bound implies $q\le M_i-b_i$. For a pair its bound gives $q\le A-b_i-b_j$ or $B-b_i-b_j$ and implies the active individual bounds because the other active exponent is at least eight, except for index 1 at start 28. In that case subtracting its minimum seven gives the nonfirst maximum 33. Mixed pair bounds with passive indices follow from $\max_i M_i+7\le A$. All passive individual and passive pair bounds hold at the smallest eligible total by the same inequalities.

For three or four active indices raise the thresholds to uniform eight if necessary, then uniform nine, stopping when fewer than three remain. The extra stage at eight gives only even-degree pairs, with $q\le22$. At nine the new singletons have $q\le21$ and pairs have $q\le20$. All blocks with three or four indices still active at nine are full blocks of the start-31 proof in [APEX19.md](APEX19.md) and [NINETEEN.md](NINETEEN.md). Indeed the sum of their labels is at least $4+9+9+9=31$. At any position in such a block each individual exponent plus $n$ is at most 28 and each pair sum plus $n$ is at most 37. Thus the old and new inequalities permit precisely the same tuples in this block.

[wide20.mjs](wide20.mjs) verifies closure, compares the full excess list in every outer block with the claimed list, and checks inclusion at the inner stage. It obtains 229 and 230 outer labels respectively. At both starts there are 21,620 positions across the layers in the shared inner part. [Wide20.cs](Wide20.cs) verifies the following full ranks at the initial thresholds, using original branch expansions and compatible phases as in [APEX19.md](APEX19.md).

| Start | Indices | Excesses | Rank over passive field |
|---:|---|---|---:|
| 29 | singleton | 3–24 | 22 |
| 29 | pair through 1 | 2–23 | 2,079 |
| 29 | other pair | 3–24 | 2,233 |
| 28 | singleton | 3–25 | 23 |
| 28 | pair through 1 | 3–25 | 2,415 |
| 28 | other pair | 2–24 | 2,254 |

For smaller $q$ discard higher outputs and add any missing low excesses by the available seven leading powers at each index. The test at threshold eight on nonfirst pairs also covers the extra subdivision at start 28. For threshold nine the same projection and low-excess argument applies to the ranks already checked for starts 31–33, including those for index 1 in [Tangent18.mjs](Tangent18.mjs). After the outer blocks are set, apply the full start-31 map to the remaining errors in the inner part and prescribe zero on all its other positions. The old closed region lies in the enlarged one, so this preserves the outer data. This proves the claimed rational attainability.

## 4. Lower bounds on the actual projections

Apply the order-20 jet recurrence to the new regions and the three earlier ones in [APEX19.md, §4](APEX19.md). The projection test uses only exponents up to 32 at start 28, omitting 24 of the 5,866 available monomials. The table counts gains in units of 343 rational dimensions. The last column is in rational dimensions.

| Start | Tested positions | Initial rank at least | Pairs added | Face gains | Rational rank at least |
|---:|---:|---:|---:|---:|---:|
| 33 | 4,962 | 4,793 | 3 | 38 | 1,658,062 |
| 32 | 5,202 | 4,936 | 1 | 38 | 1,706,425 |
| 31 | 5,400 | 5,071 | 4 | 38 | 1,753,759 |
| 29 | 5,767 | 5,239 | 0 | 38 | 1,810,011 |
| 28 | 5,842 | 5,277 | 0 | 38 | 1,823,045 |

All initial ranks in this table are modular lower bounds. For the first three rows the separate pair gains follow by truncation to order 19 and the proof in [APEX19.md, §4](APEX19.md). No extra pair gains are assumed in the last two rows. All the indicated forms before differentiation have exponents at least five at the last three coordinates. Hence the jets after differentiation lie in the image with common factor $E=t_2t_3t_4$.

For the three face gains return to the original coordinates and [FACES.md, §2](FACES.md). Remove $t_2,t_3,t_4$ successively. At multiplicity 17 the parameter $h=3m-(46-\deg E)$ immediately before each removal is 8, 7 and 6 respectively. In any relation modulo the preceding containing image the face coefficients of weights strictly below $h-1$ must all vanish. The last three tests in [NINETEEN.md, §5](NINETEEN.md) prescribe the coefficients through weights 4, 3 and 2, respectively. All those weights are strictly below the corresponding limit. Thus **every** one of the tested $18+12+8=38$ coefficients contributes independently over $K$ in units of 343 rational dimensions. This uses exactly the same attainable families, without any requirement to prescribe the still higher weights.

### A limit of the initial region at 28

Even lifting all individual maxima cannot improve 5,277 for $v_1\ge4$, $v_2,v_3,v_4\ge5$ and caps $(40,40)$. Divide out $t_1^4t_2^5t_3^5t_4^5$ from the raw forms and use degree 31 and multiplicity 21. As in [RAW19.md, §§1–3](RAW19.md) the remaining monomial ideal $Y$ has lower pair order one on the three pairs through index 1 and zero elsewhere. Its codimension increases by three per degree in the range needed. The unrestricted raw rank is $R(31,21)=5313$ by the recurrence of [FORMAL-JETS.md](FORMAL-JETS.md). The kernel in degree 31 equals $L_t^{11} (L_t,Q_t,G_t)^{10}_{20}$, where the subscript means the degree-20 piece of the ideal power. Hence the initial loss in the count of [RAW19.md, (1)](RAW19.md) is $11\cdot3=33$.

Modulo $Y$ and $L_t^2$ there are six slots. The remaining degree-20 kernel projects into at most three of them. At normal order zero only $Q_t^{10}$ occurs. At order one the terms containing $G_t$ vanish modulo $Y$, and linear multipliers of $L_t Q_t^9$ contribute at most two dimensions. Indeed $t_1\in Y$ and the remaining linear forms modulo $L_t,t_1$ have dimension two. This costs a further three dimensions. Thus the raw rank, and therefore the order-20 rank on this region, is at most $5313-33-3=5277$. The projection test matches this upper bound. Any further gains beyond this region must use additional support, such as a pair sum of 41 or another small exponent.

These initial bounds leave a gap of at most $464\cdot343=159152$ at start 28. [RANKS20.md](RANKS20.md) closes it by the two additional families just identified.

## 5. Reproduction

Run the earlier tests in [APEX19.md](APEX19.md) and then the following with PowerShell 7 and Node.js 24.

~~~powershell
pwsh -NoProfile -File .\VerifyJetRank.ps1 -Stage Ceilings -Threads 2
node .\wide20.mjs
pwsh -NoProfile -File .\VerifyWide.ps1
~~~

[PairBounds.cs](PairBounds.cs) now retains shifts through 22. [VerifyWide.ps1](VerifyWide.ps1) runs the new small active tests and the projection and relaxation checks in [RelaxedRank.cs](RelaxedRank.cs). Its `-BlocksOnly` flag skips the latter checks. In the Taylor calculation, products of three reduced residues fit in signed 64-bit arithmetic and the bound $p+5814p^2<2^{53}$ covers the delayed sums. The same nonzero-minor lifting arguments as before apply. The actual lower bounds and the necessary-start proof concern only these two ordered lists. This is a research draft for independent review.
