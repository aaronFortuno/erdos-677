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
