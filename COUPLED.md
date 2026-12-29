# Coupling the passive variables at layer 50

**Erdős 677 · Length seven · Research note for review · 29 December 2026**

## Statement

For each of the ordered quadruples $(5/4,5/2,6/5,15/4)$ and $(6,12,6/5,60)$ the rational spaces of [LAYERS.md](LAYERS.md) satisfy
$$
 \dim_{\mathbb Q}W_{46}\ge307027,\qquad
 \dim_{\mathbb Q}W_{45}\ge325318.
$$
The second bound exceeds the **upper** bound of [PAIR-LIMIT.md](PAIR-LIMIT.md) for all full pair selectors together with $W_{47}$ by 5,838. In particular at least that many dimensions are independent modulo that entire construction after scalar extension. This comparison requires no inclusion of the old selector space in the new one.

These are dimensions of homogeneous forms **before** applying $J_{12}=B_8D^4$. Its rational target has dimension 339,570. The calculation does not determine the rank after applying $J_{12}$. There is also an obstruction to just enlarging the four-drop part. Even **all** of $W_{46}$ together with the old full five-drop families leave codimension at least
$$
 339570-343\cdot985-49(3\cdot10+3\cdot1)=98
$$
after projection. Indeed [CUBIC.md](CUBIC.md) bounds the field span for $W_{46}$ by 985 and [PAIR-LIMIT.md](PAIR-LIMIT.md) bounds the contribution from those five-drop families after extending scalars by 1,617. Here a $K$-space of dimension 985 has rational dimension $343\cdot985$ before scalar extension.

Sections 6–8 give a lower bound of **248,115 after projection** on the unrestricted $W_{45}$ and strengthen the preceding obstruction. The six old five-drop families together with all of $W_{46}$ miss at least 196 dimensions. Even with the additional families below, at least 49 dimensions are missing.

## 1. The input families

Use the Faber coordinates of [LAYERS.md, `2](LAYERS.md) with $d=(31,32,32,32)$ and $\alpha_i^7=r_i$, where $r$ is the chosen quadruple and the roots are positive. We have $\alpha_4=\alpha_1\alpha_2\alpha_3^\epsilon$ with $\epsilon=1,-1$ respectively. Work in the 343-element power basis of $K=\mathbb Q(\alpha_1,\alpha_2,\alpha_3)$. A start $\ell$ at variable $k$ leaves degree $b=d_k-2\ell$. With $w=Z^{-2}/7$ and the leading factor $w^\ell$ removed, use the series
$$
 D_{b,e}(w)=\sum_{u,v\ge0} f_{b-e,u} f_{e,v}\alpha_k^{e-2v} w^{u+v},
 \qquad 0\le e\le\min(6,b).
$$
Here $f_{a,q}=7^q[Z^{-2q}] C_a(X(Z))/Z^a$ with $Z=F(X)^{1/7}$, $F(X)=X^7-14X^5+49X^3-36X$ and $C_a$ the polynomial part of $F^{a/7}$ at infinity. We have rescaled each input by the reciprocal of $7^{\sum\ell_k}$, a rational unit. On a vanishing prefix the common output change is multiplication by $7^{50}$ and renaming variables. Terms above total degree 50 are always discarded.

Choose active indices $i<j$. At the other two indices, in increasing order, choose starts $x,y$. Put $E=50-x-y$. For $n=4,5$ take all admissible starts on the active pair with sum from $E-n$ to $E$ and all their allowed powers $e$. On each passive index use the following seven series, indexed by $e=0,\ldots,6$.

Start with $D_{b,e}$. For $q=1,\ldots,n-1$ write the current coefficient of $w^q$ as a sum of $z_{q,t}\alpha_k^{e-2t}$ for $0\le t\le q$, keeping powers unreduced. For every $t$ let $h$ be the residue of $e-2t$ in $[0,6]$. Whenever $h\le b-2q$, subtract
$$
 z_{q,t}\alpha_k^{e-2t-h}w^qD_{b-2q,h}.
$$
The multiplier is rational since $7\mid e-2t-h$. This is an allowed later input. The subtraction cancels that term and may affect later coefficients. The coefficient at $w^n$ must be kept, including all corrections. The array in [Coupled.cs](Coupled.cs) stores each addition before reduction, with a further drop $(u,v)$ sent to $(q+u+v,t+v)$.

Write $u_0=14-n-{\bf1}_{i>1}$ and $v_0=14-n$. Use two rectangles $0\le x\le u_0+c$, $0\le y\le v_0+c$ for $c=0,1$, taking only new pairs at $c=1$. In both retain
$$
 E\le 31+{\bf1}_{i>1}+n-4.
$$
This defines a finite selection. We make no optimality claim. In the first rectangle all corrections through $n-1$ are possible. In the second $b\ge6+2(n-2)$ on both passive indices, so a residual can arise only at drop $n-1$. Below degree 50 it can occur only in degree 49 from the earliest active starts, with no other positive drop. It changes one passive exponent, so it occupies positions disjoint from the ordinary active equations and from the residual on the other side. We impose those residual equations **on the sum of all inputs of a family**, allowing cancellation across passive powers.

## 2. A rank calculation with separate prefixes

For each family write $P$ for the prefix through degree 49 and $H$ for degree 50. Its rational contribution $H(\ker P)$ lies in $W_{50-n}$ by construction. Use a separate input copy and a private prefix for every family, including a separate initial block for $W_{47}$, sharing only the degree-50 coordinates. Projecting the combined image onto its prefix coordinates gives
$$
 \dim \sum H(\ker P)=\operatorname{rank}(\text{combined map})-\sum\operatorname{rank}P.
$$
This works over either field. The initial rational prefix has rank 786,219 by [LAYERS.md](LAYERS.md), also attained modulo $p=72661$. The initial output dimension is 286,258 in both calculations.

For each family let $p_f$ be its prefix rank modulo $p$, $g_f$ its incremental modular output dimension in the indicated order, and $U_f$ any proved upper bound for its rational prefix rank. Then a valid rational lower bound is
$$
 286258+\sum_{f}\max(0,g_f-(U_f-p_f)).
$$
One may omit any families from the sum. Indeed keep only the families giving positive credit. Over the finite field their incremental output dimensions can only increase when predecessors are removed, since each is measured modulo a smaller subspace. Lift the **combined rank** of this subset by a nonzero minor and subtract the rational upper bounds on its separate prefixes. This proves the formula without subtracting modular lower bounds from one another over the rationals. The same argument allows us to retain just the four-drop families even though some five-drop families occur before them in the computation.

## 3. Upper bounds on the rational prefix ranks

Write $P=(A,R)$ for ordinary and residual equations. The ordinary rank is $49a$ where $a$ is the active prefix rank at one passive phase choice. Indeed after extension to $K(\zeta_7)$ and splitting all 343 evaluations, the two passive leading powers give two invertible seven-point Vandermonde matrices. This separates the ordinary equations into 49 blocks of seven compatible evaluations. The ranks agree by conjugacy as in [DUAL.md](DUAL.md) and [TWELFTH.md](TWELFTH.md). The same holds for any initial segment of the ordinary equations. The first 24 ranks are given in [PAIR-LIMIT.md](PAIR-LIMIT.md).

Let $A'$ retain just the first four ordinary layers with the same earliest start. Then
$$
 \operatorname{rank}P
 \le \operatorname{rank}(A',R)+49(a-a'),\qquad \operatorname{rank}A'=49a'.
$$
This follows by restricting $R$ to $\ker A\subseteq\ker A'$. Columns starting after these four layers are zero for $(A',R)$. The code computes its rank over the integers by primitive elimination. For four drops this is the full prefix. For five drops the difference in ordinary ranks uses the following exact active calculations.

| Active indices | $x+y$ | $a$ | $a'$ | Rank of $(A',R)$ for the indicated choices |
|---|---:|---:|---:|---|
| $(1,j)$ | 19 | 224 | 175 | 9,457 at $(10,9),(9,10)$ |
| $(1,j)$ | 20 | 259 | 203 | use separate residuals below |
| $1<i<j$ | 18 | 210 | 168 | 8,722 at $(9,9)$ and 8,820 at $(8,10)$ |
| $1<i<j$ | 19 | 245 | 196 | 11,340 at $(9,10)$ |

At $(1,j)$ with $x=y=11$ for four drops or $x=y=10$ for five drops, bound the two components $R_1,R_2$ separately. For each one compute $b_k=\operatorname{rank}(A',R_k)$. Subadditivity on the common kernel gives
$$
 U_f=49a+(b_1-49a')+(b_2-49a').
$$

| $n$ | $a$ | $a'$ | $b_1=b_2$ | $U_f$ | $p_f$ | Difference |
|---|---:|---:|---:|---:|---:|---:|
| 4 | 231 | 231 | 12,887 | 14,455 | 14,413 | 42 |
| 5 | 259 | 203 | 11,172 | 15,141 | 14,966 | 175 |

We skip all zero-gain families and twelve small five-drop gains, at $x+y=18$ for $(1,j)$ or $17$ for $1<i<j$ in the second rectangle. All other retained prefixes have $U_f=p_f$ except for the differences in the last table.

## 4. Checks and totals

[The table](coupled.tsv) gives every modular increment in order. The results are identical in the two examples. The last column below is the lower bound on the contribution used in `2.

| Rectangle | Drops | Families | Sum of $p_f$ | Sum of $g_f$ | Credited |
|---|---:|---:|---:|---:|---:|
| First | 4 | 18 | 134,799 | 9,849 | 9,849 |
| First | 5 | 6 | 49,833 | 1,617 | 1,617 |
| Additional | 4 | 42 | 411,159 | 10,962 | 10,920 |
| Additional | 5 | 30 | 324,996 | 17,346 | 16,674 |

Only one positive gain incurs the loss of 42. The final row loses $3\cdot175+147=672$. Thus the modular dimension is 326,032, while the rational lower bounds are $286258+9849+10920=307027$ and $307027+1617+16674=325318$.

Run `pwsh -NoProfile -File ./VerifyLayers.ps1` for the initial ranks and `pwsh -NoProfile -File ./VerifyCoupled.ps1` for the new calculation. The latter has three separately runnable stages.

* `-Stage Active` uses [pair-lift.mjs](pair-lift.mjs) to check the integer series table and ordinary ranks. For a shorter active prefix the code increases the dummy passive sum by one and decreases the drop count by one, keeping $E-n$ fixed. Only the sum is used.
* `-Stage Prefixes` uses [Layers.cs](Layers.cs) and [Coupled.cs](Coupled.cs) to verify the integer ranks on which the credits depend. A deferred row retains its leading entry and is processed again, with an unlimited final pass. The order of columns can put the residuals last. No threshold discards a nonzero row.
* `-Stage Modular` uses [CoupledRank.cs](CoupledRank.cs) and [JetLayers.cs](JetLayers.cs). For $\alpha_i=\rho_i z_i$ the radical residue $f$ contributes $\rho^f z^f$ after the rational reduction. The common integer factor from [LAYERS.md](LAYERS.md) is a unit modulo $p$. Each private prefix occupies earlier pivot slots than the common output. After reducing a family, its output pivots have zero prefix and its private slots can be recycled. A coupled row has at most $\binom{5+8}{8}=1287$ entries before aggregation. Indeed the four nonnegative pairs $(q_k-t_k,t_k)$ have total at most five, and the table already combines equal cells. Thus $1287(p-1)=93{,}513{,}420<2^{31}$ bounds the signed integer accumulation. The final pivots are in monomial coordinates, with no jet projection.

The prefix and modular stages accept `-Case Product` or `-Case Balanced`. Both stages and the active check are required for the lower bounds.

## 5. Only eighteen families can fill a particular quotient

Let $S$ be the $K$-span of the projected degree-50 monomials obeying just the pair ceilings 31 for pairs containing index 1 and 32 otherwise. By [CEILINGS.md](CEILINGS.md) this has dimension 986 over $K$. Thus $K^{990}/S$ has **1,372 rational dimensions**. It kills $J_{12}(W_{46})$ and hence all four-drop contributions.

In each five-drop family the sum of an active and a passive exponent is at most $16+10+5=31$, and the passive sum is at most 25, even before cancellation. The active sum is at most $E$. Hence only $E=32$ for $(1,j)$ and $E=33$ for $1<i<j$ can contribute to this quotient. Of the 96 families this leaves exactly 18. Their rational kernel dimensions have the following **upper** bounds, each obtained by subtracting the modular prefix rank from the number of inputs. Here the inequality runs in the useful direction even for the twelve families omitted from the lower bound.

| Active indices | $(x,y)$ | Inputs | $p_f$ | At most per family |
|---|---|---:|---:|---:|
| $(1,j)$ | $(9,9)$ | 9,751 | 9,261 | 490 |
| $(1,j)$ | $(10,8),(8,10)$ | 9,751 | 9,737 | 14 |
| $1<i<j$ | $(8,9)$ | 7,399 | 7,350 | 49 |
| $1<i<j$ | $(9,8)$ | 7,399 | 7,385 | 14 |
| $1<i<j$ | $(7,10)$ | 7,399 | 7,392 | 7 |

There are three choices of active pair per type. The total is at most $3(490+14+14+49+14+7)=1764$. A necessary test for this construction, even augmented by all of $W_{46}$, is therefore a map from at most **1,764** rational dimensions onto **1,372**. Losses of more than 392 dimensions from this upper bound rule it out. Each of the three $(9,9)$ families must contribute at least $1372-(1764-490)=98$ dimensions modulo all the others in the quotient. Surjectivity there would still leave the image inside $S$ to be checked.

## 6. Testing the six full families in the quotient

Let $\pi:K^{990}\to K^{990}/S$ be the quotient map. For each of the two quadruples we obtain
$$
 \operatorname{rank}_{\mathbb Q}(\pi J_{12}|_{W_{45}})\ \ge\ 1155.
$$
In particular $J_{12}(W_{45})$ has rational dimension at least **248,115**. Indeed $J_{12}(W_{46})$ lies in $S$ and truncates to the full 246,960-dimensional image of $J_{11}$ by [DUAL.md](DUAL.md). We can add the lower bound in the quotient to this lower bound inside $S$.

Only the six full five-drop families are used here. The following entries are ranks modulo 72,661, giving lower bounds in characteristic zero.

| Pair | Passive starts | Individual | Cumulative |
|---|---|---:|---:|
| $(1,2)$ | $(9,9)$ | 343 | 343 |
| $(1,3)$ | $(9,9)$ | 343 | 686 |
| $(1,4)$ | $(9,9)$ | 343 | 1,029 |
| $(2,3)$ | $(8,9)$ | 49 | 1,078 |
| $(2,4)$ | $(8,9)$ | 49 | 1,127 |
| $(3,4)$ | $(8,9)$ | 49 | 1,155 |

**Proof.** Extend scalars to $L=K(\zeta_7)$, splitting into 343 evaluations as in [TWELFTH.md](TWELFTH.md). In each component put the projected columns of the 1,372 monomials satisfying the pair bounds of §5 first, followed by all required extreme monomials. Each exponent in the first list is at most 23 by summing the three pair inequalities through its index. The coincidence of the size of this list with the rational quotient dimension is incidental.

Specialize using the three roots and $\zeta_7\mapsto18372$ as in [DUAL.md](DUAL.md), retaining all phase choices. [Boundary.cs](Boundary.cs) obtains 986 pivots among the first columns in **every** component. The upper bound from [CEILINGS.md](CEILINGS.md) precludes any larger minor, also after specialization. Thus after eliminating these columns, the remaining four rows give coordinates modulo the specialized span. We keep the values of these rows on the extreme monomials, separately in each component.

Use the original $Y/X$ expansions and selectors of [DUAL.md, §3](DUAL.md). The selector errors at drop five now vanish in the quotient. Indeed a positive passive drop lowers the active sum to at most $E-1$, while the mixed sums are bounded as in §5. These full families have the same quotient images as their counterparts in §1 after scalar extension. On the active pair the Faber change is triangular after truncation at $E$ and preserves the first surviving form up to rational scaling. On the passive side both bases allow arbitrary leading phase indicators by the Vandermonde change. All positive passive drops vanish modulo $S$.

For each family and each passive choice there are exactly seven matching components. On these seven evaluate the active prefix and all terms of active sum $E$, projecting the latter using the four rows just obtained. Each block thus has 28 output coordinates. Its prefix rank is checked to be 189 on 199 inputs for pairs containing index 1 and 150 on 151 inputs for the other pairs. These are the characteristic-zero ranks from [PAIR-LIMIT.md](PAIR-LIMIT.md). Eliminate the prefix first and place the surviving vectors in the corresponding 28 slots of the common 1,372-dimensional output. Eliminate across all blocks.

Equivalently, append a basis of each copy of $S$ to the output with zero prefix, keeping independent prefixes for all the active blocks. The combined modular rank is the sum of $343\cdot986$, the prefix ranks and the final rank in the table. The first two summands agree with their characteristic-zero counterparts. A nonzero minor of the combined map lifts and subtracting these two known ranks proves the bound. The split calculation measures a rational dimension because scalar extension preserves rank. All original series and selector denominators are units at this specialization. In particular no characteristic-zero identification of modular elimination coefficients is required.

The Taylor computation in [Twelfth.cs](Twelfth.cs) uses the recurrence of [TWELFTH.md](TWELFTH.md). The additional powers through 23 obey the same arithmetic bounds. For each final active output coordinate there are at most six terms before elimination. Prefix length is at most $7\cdot5\cdot10=350$. Normalized pivots and deferred reductions keep all sums in binary64 below $2000p^2<2^{53}$. Run `pwsh -NoProfile -File ./VerifyJetRank.ps1 -Stage Boundary -Threads 4` after the active checks.

## 7. An obstruction even with all 96 families

**Proposition.** The sum of the 96 separately constrained families and all of $W_{46}$ still misses at least **49 rational dimensions** after applying $J_{12}$. This assertion concerns the construction in §1. It leaves unrestricted $W_{45}$ open.

**Proof.** Work over $K$ with the inversion and the common invertible change on jets in [CEILINGS.md, §§2–3](CEILINGS.md). Factor out $\prod t_i^{23}$ and use $y_i=1/t_i$. Write $\mathcal J$ for the six multiplicity-nine jets in these coordinates, identifying $S$ with its transform. Set $U=U_{46}(14,1)$ and $V=U_{43}(13,1)$ in the notation of that note. Thus $U$ consists of degree-46 forms spanned by monomials with pair sums at least 15 for pairs through 1 and at least 14 otherwise. All terms giving $S$ lie in $\mathcal J(U)$.

We first record an equality consequence of the even-$c$ argument there. With $G$ the cubic of [CUBIC.md](CUBIC.md), let $\mathcal H_{43}$ denote *all* degree-43 forms. Then
$$
 \mathcal J(U+G\mathcal H_{43})=S.
$$
Indeed retain the plane coefficient and the first normal coefficient, with multiplicities 9 and 8. The other coordinates number 504. Modulo $L^2$, the codimension of the copy of $GV$ inside the image of $U$ in the polynomial quotient is $12\cdot9-9=99$. The extra vector $LQ^8(y_1y_2y_3y_4)^7 y_1$ is in $U$, has zero jets and is independent modulo $L^2$ of this copy, exactly as in [CEILINGS.md, §3](CEILINGS.md). So at most 98 more vectors from $U$ are needed for the retained data beyond $GV$. For the entire space $G\mathcal H_{43}$ those data factor through the multiplicity-8 and multiplicity-7 plane data of the multiplier, since $G$ vanishes at all six points. Their rank is at most $6(36+28)=384$. This bounds the enlarged image by $504+98+384=986$. It contains $S$ of that dimension, proving equality.

Fix an active pair $(1,j)$ with $x=y=9$ and write $k,l$ for the passive indices. As in §5 all terms with positive passive drop lie in the pair bounds and may be discarded modulo $S$. The remaining input is
$$
 t_k^9 t_l^9 \sum_a h_a t_1^a t_j^{32-a}.
$$
Every exponent in the active pair is at most 21 since the start is at most 16 with at most five drops. In $D^4=(\sum_i\partial_{t_i})^4$ every term using an active derivative belongs after inversion to $U$. In fact it has active sum at most 31 and all other pair bounds continue to hold. Thus the remaining transformed output is
$$
 H(y_1,y_j)P(y_k,y_l),\qquad H=\sum_a h_a y_1^{23-a}y_j^{23-(32-a)} .
$$
Here $P$ is the fixed degree-32 form obtained from $(\partial_{t_k}+\partial_{t_l})^4(t_k^9t_l^9)$ by the same inversion and passive prefactor. It is divisible by $(y_k y_l)^{14}$. The binary form $H$ has degree 14 and is divisible by $(y_1 y_j)^2$.

Write
$$
 G=y_k y_l(Ay_1+By_j)+y_1 y_j(Cy_k+Dy_l)
$$
with all four coefficients nonzero. If $H=(Ay_1+By_j)H_0$, the individual divisibilities by $y_1^2,y_j^2$ persist in $H_0$. Subtract
$$
 G H_0 P/(y_k y_l).
$$
This has jet in $S$ by the equality just proved, since the multiplier is a polynomial of degree $13+30=43$. The remainder $-y_1 y_j(Cy_k+Dy_l)H_0P/(y_k y_l)$ lies in $U$. Its active sum is 15, the passive sum is 31 and each mixed sum is at least $3+13=16$. Hence the map modulo $S$ factors through restriction of $H$ to $Ay_1+By_j=0$, a space of dimension one over $K$. This gives at most 343 rational dimensions per $(9,9)$ family, attained by §6.

In §5 replace the three bounds of 490 by 343. The total is now at most
$$
 3(343+14+14+49+14+7)=1323<1372.
$$
This proves the claimed deficit independently of any deficient modular rank. The six full five-drop families alone have quotient rank between 1,155 and 1,176. Whether their observed 21-dimensional overlap persists over the rationals is a separate question.

Any improvement to the 96-family span that fills the quotient must supply at least 49 additional independent rational directions there. We now check the remaining splits at these extreme sums.

## 8. Remaining passive splits at the extreme active sums

Keep five drops and the same separate prefix requirement. For active sum 32 through index 1 or 33 otherwise, try **every** remaining split $x+y=18$ or 17, respectively, in the nonnegative degree box. Use the correction rule of §1 at all steps, starting only with the available powers $0\le e\le\min(6,b)$ on each passive index. In particular a missing correction at an earlier drop is kept in the prefix, including all products of the two residual series. This specifies one choice of passive series, without adding arbitrary later passive inputs.

There are 15 splits per active pair, three already in §5. For each of the 72 remaining families the prefix alone is injective in each example. In [OtherSplits.cs](OtherSplits.cs) the first passive index has degree $d_r=32$ if the active pair contains index 1 and 31 otherwise, while the second has degree 32. The number of inputs is
$$
 (199\ \text{or}\ 151)\min(7,d_r-2x+1)\min(7,33-2y).
$$
Generate the §1 series, discard degree 50 and reduce the rational power coordinates directly modulo 72,661. The prefix key still records both passive drops separately, each between zero and four. The verifier obtains as many pivots as inputs, giving full column rank over the rationals. Run `pwsh -NoProfile -File ./VerifyCoupled.ps1 -Stage Splits`.

Allowing one joint prefix for these 15 splits at a **fixed** active pair and fixed extreme sum gives the same answer. Indeed a positive passive drop in the prefix can survive only at a final passive exponent $z$ with $d_r-2z<6$, since otherwise the recursion cancels every term. Thus $z\ge13$ at an odd degree and $z\ge14$ at an even degree. The final passive sum is at most $18+4=22$. At most one index can be that high. The sum minus the initial passive sum determines the total passive drop. If positive, it occurred entirely at the unique high index. If zero, the final split is the initial one. Hence the prefix coordinates of different splits are disjoint.

Thus these additional splits give zero output and leave the deficit of §7 unchanged. This check is limited to the specified passive construction with the extreme active sums. It does not exclude other active sums with large passive exponents or joint prefixes across different active pairs or different initial passive sums.
