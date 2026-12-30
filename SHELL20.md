# Three further coordinate faces at order twenty

**Erdős 677 · Two length-seven configurations · Research draft**

Fix either ordered list of [TWENTY.md](TWENTY.md). Use its field $K$ of degree 343, $J=B_{16}D^4$ and the rational space $W_{28}$ of [LAYERS.md](LAYERS.md). We study faces where a specified nonfirst exponent equals four. All assertions concern the interpolation problem on these two lists.

The argument separates three tasks. Small blocks reduce each new face to a triple with 75,460 target coordinates over a degree-seven field. Known prefix tests already give lower bounds without solving the entire triple. A separate pair calculation supplies the eleven additional coordinates needed when the second face reaches pair sum 41. The last section gives the implications of the full triple calculation proved in [TRIPLE20.md](TRIPLE20.md).

## 1. Outer blocks and the remaining triple

For $1\le r\le4$ let $\mathcal R_r$ consist of all $v$ of degree $50-n$, $0\le n\le22$, satisfying
$$
 v_i\ge\begin{cases}4&i\le r,\\5&i>r,\end{cases}
 \quad v_i+n\le M_i,\quad v_i+v_j+n\le40\quad(i<j),
 \qquad M=(32,33,33,33).
$$
The individual bounds apply at all four indices. The entire region $\mathcal R_1$ can be prescribed by rational inputs by [TWENTY.md, §3](TWENTY.md). At each $p=2,3,4$ the difference $\mathcal F_p=\mathcal R_p\setminus\mathcal R_{p-1}$ has $v_p=4$. The other three exponents are at least six, since every complementary sum is at least ten. Each unit shift through degree 50 preserves the region. A positive shift at $p$ goes directly into $\mathcal R_1$. Thus the three new faces can be handled independently, with all such shifted terms cancelled in $\mathcal R_1$ at the end.

On $\mathcal F_p$ the other three coordinates have sum $46-n$. Their degrees in the branch representation are $31,32,32$ in increasing index order. Call the first one odd. The unshifted factor at $p$ gives arbitrary scalars in $R_p=\mathbb Q(\alpha_p)$ by rational inputs, since powers zero through six are allowed. Each cell has 49 coordinates over $R_p$.

Use the labels of [HIGHER.md, §1](HIGHER.md) on the other three coordinates, taking their componentwise minima with the current thresholds. An index at its threshold is active. Start at $(7,8,8)$, passing to $(8,8,8)$ and then $(9,9,9)$ as long as all three remain active. At each step shifts changing a label strictly increase its sum. Write $q$ for 46 minus the sum of the three labels. In a block with $h$ active indices the excesses are all nonnegative $h$-tuples of sum from $\max(0,q-22)$ through $q$.

| Thresholds | Active indices | $q$ | Number of blocks per face |
|---|---|---:|---:|
| $7,8,8$ | One | 25 | 3 |
| $7,8,8$ | Odd and one even | 24 or 25 | 4 |
| $7,8,8$ | Both even | 24 | 1 |
| $8,8,8$ | Both even | 23 | 1 |
| $9,9,9$ | Zero | 22 | 1 |
| $9,9,9$ | One | 21 | 3 |
| $9,9,9$ | Two | 20 | 3 |
| $9,9,9$ | All three | 19 | 1 |

[faces20.mjs](faces20.mjs) enumerates all positions and compares every excess list with this description. Each face has 4,324 cells through degree 50, including 430 terminal cells. Of these, 1,540 cells through degree 50 are in the last block.

The first four rows use [Wide20.cs](Wide20.cs), with maximum excess 25 and minimum three for singletons and odd-even pairs, or 24 and two for even-even pairs. The next three rows use the passive leading powers and [Tangent18.mjs](Tangent18.mjs), testing singletons at excesses 3 through 21 and pairs at 2 through 20. For a smaller upper limit project away the higher targets. Restore missing low excesses by starting there, using the seven leading powers at each coordinate. Their leading coefficients span $K$ by radical independence, and their higher coefficients are corrected afterwards. This proves that the sixteen exterior blocks can be set successively, including every terminal position in them.

Denote the remaining block at $(9,9,9)$ by $T_p$. Its inputs consist of the three active starts $a_i\ge9$ with $\sum a_i\le46$, and powers $0\le e_i\le\min(6,d_i-2a_i)$, $d=(31,32,32)$. The output cells run over the same simplex of starts with no upper bound from the powers. Thus the source and target dimensions over $R_p$ are respectively
$$
 77\,438,\qquad 49\binom{22}{3}=75\,460.
$$
Full rank of $T_p$ is sufficient to prescribe all of $\mathcal F_p$.

## 2. Six pair blocks and a central block

In $T_p$ raise the thresholds one at a time from nine to ten and then from ten to eleven. In each pass raise the two even indices in increasing order and then the odd index. Freeze the exponent at the old threshold for the portion removed. At its unshifted value all seven powers are available. The row counts below are over the degree-49 field obtained by adjoining the frozen radical to $R_p$. The bases of the two remaining indices are given with the odd one first if present.

| Frozen exponent | Pair | Bases | Maximum excess | Inputs | Outputs | Difference |
|---:|---|---|---:|---:|---:|---:|
| 9 | Odd, even | $9,9$ | 19 | 1,760 | 1,470 | 290 |
| 9 | Odd, even | $9,10$ | 18 | 1,480 | 1,330 | 150 |
| 9 | Even, even | $10,10$ | 17 | 1,369 | 1,197 | 172 |
| 10 | Odd, even | $10,10$ | 16 | 1,221 | 1,071 | 150 |
| 10 | Odd, even | $10,11$ | 15 | 990 | 952 | 38 |
| 10 | Even, even | $11,11$ | 14 | 900 | 840 | 60 |

The small tests in [Fronts20.cs](Fronts20.cs) check full output rank in each row at the principal specialization for each list and each $p$. As in [APEX19.md](APEX19.md), a nonzero minor there suffices for surjectivity over the stated field. A shift in the frozen coordinate can affect later blocks, so solve the rows in the displayed order.

The center at $(11,11,11)$ has 23,398 columns and $49\binom{16}{3}=27\,440$ rows over $R_p$. It has 22,295 prefix rows and $49\cdot105$ terminal rows. The preceding six blocks have $7(290+150+172+150+38+60)=6\,020$ free inputs over $R_p$ after solving their own equations. To use one such input, take its full series and cancel its effect on all later frozen blocks in succession. Only the resulting center component is available for increasing the central rank. The dimension count alone does not establish that these corrections span the missing rows.

Even discarding every such correction, [NINETEEN.md, §5](NINETEEN.md) proves full prefix rank in the center and the following joint ranks with selected terminal coordinates.

| $p$ | Joint rank over $R_p$ | Selected terminal coordinates over $K$ | Upper bound $\delta_p$ on lost dimensions in units of 343 |
|---:|---:|---:|---:|
| 2 | 23,177 | 18 | 87 |
| 3 | 22,883 | 12 | 93 |
| 4 | 22,687 | 8 | 97 |

In particular the prefix of each whole face can be prescribed. With prefix zero, its terminal rational subspace has codimension at most $343\delta_p$ in all 430 cells over $K$. Indeed all earlier blocks are prescribed first, then the center prefix and the indicated terminal coordinates are prescribed with their previous contributions subtracted. Only the other $105-18$, $105-12$ or $105-8$ terminal coordinates can be lost. This reasoning does not require the available terminal subspaces to be $K$-linear.

More generally, any lower bound $75\,460-e_p$ on the rank of $T_p$ over $R_p$ allows replacing $\delta_p$ by $\min(\delta_p,e_p/49)$. The entire triple has codimension at most $7e_p$ over the rationals. Since the prefix is onto, the same bound holds on its terminal rows after imposing zero prefix.

## 3. Eleven further coordinates from the split $(5,4)$

Use $P(u,B)$ of [UPPER20.md](UPPER20.md), with minima $u$, pair cap 40 through index 1 and cap $B$ elsewhere. Put
$$
 P_* = P(4555,41)+P(5455,40),\qquad P_+=P(4455,41).
$$
The upper bounds for the raw and projected ranks are 5,631 and 5,642 respectively for these two spaces. The projection calculation of [Fronts20.cs](Fronts20.cs) reaches both bounds. As $J$ factors through the raw jets $B_{20}$, their kernels on $P_+$ therefore coincide.

Write $H=t_1^4t_2^4t_3^5t_4^5 f\in P_+$ and consider
$$
 T(X)=\partial_{t_1}f(0,0,X,1)
     =\sum_u [t_1^5t_2^4t_3^u t_4^{41-u}]H\,X^{u-5}.
$$
With $L,Q,G$ as in [UPPER20.md, §2](UPPER20.md) let $\tau=-L_4/L_3$. The eleven coefficients $[z^j]T(\tau+z)$ for $0\le j\le10$ factor through $J$ on $P_+$ and vanish on $P_*$.

To prove this, the split $(5,4)$ is absent on $P_*$. If $J(H)=0$ on $P_+$, the common monomial is a unit at the six points, so $f\in (I^{21})_{32}$, $I=(L,Q,G)$. Write $f=L^{10}F$, $F\in(I^{11})_{22}$ by degree. Every monomial of $f$ vanishes on the line $t_1=t_2=0$ since $v_3+v_4\le41$. Hence $F$ vanishes there too. Modulo $L$ one has $F=cQ^{11}$ by degree. At $(0,0,\tau,1)$ the value of $Q$ is nonzero, forcing $c=0$. Thus $f=L^{11}F_1$ with $F_1$ still vanishing identically on the line. Taking the derivative and restricting to the line gives a multiple of $(L_3X+L_4)^{11}$, as claimed.

The pair tests [PAIRS41.md, §2](PAIRS41.md) give all eleven coordinates independently in $K$ with zero unshifted prefix, using active indices 3 and 4 with bases $(7,7)$ and excesses 5 through 27. The passive exponents are now $(5,4)$, with the same passive field and total as $(4,5)$. For a positive total passive shift $b$ at degree $50-n$, the active sum plus $n$ is $41-b\le40$. Each active exponent plus $n$ is at most 33, each mixed pair plus $n$ at most $41-7+5=39$, and each passive exponent plus $n$ at most $5+22=27$. The passive pair plus $n$ is at most $50-19=31$. Thus these terms lie in $\mathcal R_2$, even though an unshifted boundary exponent may reach 34. [faces20.mjs](faces20.mjs) checks the analogous containment for every choice of $p$ and both orientations.

Cancel the shifted prefix using §2 and $\mathcal R_1$. Any terminal corrections lie in $P_*$, so all eleven coefficients are preserved even when the center is only known to have full prefix. These rational inputs give exactly $11\cdot343$ further dimensions modulo $J(P_*)$, by the two matching ranks above.

## 4. Consequences for the actual rational inputs

The following projection ranks are the targets of [Fronts20.cs](Fronts20.cs), in units of $K$-dimension. The counts are cumulative. The first row uses the whole image of $P(4555,41)$ by [PAIRS41.md](PAIRS41.md). Further faces in this table initially mean the full terminal cells of §1, without imposing any remaining central deficiency.

| Allowed support, added successively | Rank |
|---|---:|
| $P(4555,41)$ | 5,313 |
| $\mathcal F_2$ | 5,631 |
| Split $(5,4)$ on indices 1 and 2 | 5,642 |
| $\mathcal F_3$ | 5,758 |
| $\mathcal F_4$ | 5,779 |

The first three equalities use the upper bounds of [UPPER20.md](UPPER20.md). After the third face all forms after differentiation are divisible by $t_4$, giving at most $R(45,17)=5758$ by [FORMAL-JETS.md](FORMAL-JETS.md). The last upper bound is the unrestricted formal rank. For each lower bound it suffices to find the indicated rank by reduction modulo 72,661 at the principal specialization. The projections use the Taylor recurrence of [TWENTY.md](TWENTY.md). The first two unrestricted support spaces may be sampled on fewer monomials as soon as the upper bound is reached.

For a face with full triple rank replace its $\delta_p$ by zero. Otherwise the values from §2 apply. By §3 the second face together with the split $(5,4)$ reaches at least $(5642-\delta_2)\cdot343$ rational dimensions. Indeed a linear map loses at most the codimension of the input subspace on restriction. The split contributes its eleven coordinates modulo the entire preceding containing image. The same codimension argument for the next face gives at least $(5758-\delta_2-\delta_3)\cdot343$.

One may also add the weighted face gains of [TWENTY.md, §4](TWENTY.md) on the remaining faces. All forms through the second face retain the common factors $t_3t_4$ after differentiation, and through the third face they retain $t_4$. The weighted tests therefore give 12 and 8 further units respectively when those faces have yet to be used. In particular
$$
 \frac{\dim_{\mathbb Q}J(W_{28})}{343}
 \ \ge\ \max\{5642-\delta_2+12+8,\quad
 5758-\delta_2-\delta_3+8,\quad
 5779-\delta_2-\delta_3-\delta_4\}.
$$
Using only the small pair tests, the earlier prefix calculations and the projections, the first two bounds give 5,575 and 5,586 respectively. The latter is 1,915,998 rational dimensions. The full triples for indices 2 and 3 give at least 5,766. With [all three verified](TRIPLE20.md), the result is 5,779 and hence equality with the entire formal image. The numerical counts of §2 on their own do not certify any of those full triples.

## 5. Reproduction

Run the earlier tests in [TWENTY.md](TWENTY.md), [NINETEEN.md](NINETEEN.md) and [PAIRS41.md](PAIRS41.md). Then run

~~~powershell
node .\faces20.mjs
pwsh -NoProfile -File .\VerifyFronts.ps1 -ShellsOnly
pwsh -NoProfile -File .\VerifyFronts.ps1 -ProjectionOnly
~~~

The first command checks combinatorial supports and dimensions. The second tests the six pair blocks for all three passive choices and both lists. The third computes the ranks of the stated containing projections. These commands do not test the full combined central elimination.
