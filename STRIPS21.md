# Pair sums of 41 at order twenty-one

**Erdős 677 · Two length-seven configurations · Research draft**

Fix either list $(5/4,5/2,6/5,15/4)$ or $(6,12,6/5,60)$ separately. Use the layers $W_a$ of [LAYERS.md](LAYERS.md) and $J=J_{21}=B_{17}D^4$. The formal image $F=J(V_{50})$ has dimension $6\binom{20}{3}-\binom{10}{3}=6720$ over the radical field $K$ by [FORMAL-JETS.md](FORMAL-JETS.md) and [FACES.md, §2](FACES.md).

## 1. Base and targets

In layer $50-n$, $0\le n\le22$, consider the base region
$$
 v\ge(3,4,4,4),\qquad v_i+n\le M_i,\quad M=(32,33,33,33),\qquad
 v_i+v_j+n\le40\quad(i<j).
$$
Use [TWENTYONE.md](TWENTYONE.md) for the calculation governing the availability of this base. First suppose all coefficients in it can be prescribed in $K$ by rational inputs from start 28, with zero elsewhere. Write $B_0$ for the image of its terminal monomials under $J$ with free coefficients.

Put $x(v)=v_1+\max_{i>1}v_i$, $y(v)=\max_{1<i<j}(v_i+v_j)$. Use the following extra terminal sets, always with minima $(3,4,4,4)$.

* $S_B$ has $y(v)=41$, $x(v)\le40$ and all exponents at most 34.
* $S_A$ has $x(v)=41$, $y(v)\le40$, $7\le v_1\le33$ and all other exponents at most 34.

Let $V_B$ be $B_0$ plus the $K$-span of the projections of $S_B$, and let $V_{AB}$ include $S_A$ as well. The rank tests on terminal monomials are in [Order21.cs](Order21.cs). The following comparisons transfer these tests to actual rational inputs.
$$
\begin{aligned}
 \dim_{\mathbb Q} J(W_{28})&\ge343(\dim_K V_B+\dim_K B_0-6706),\\
 V_B&\subseteq J(W_{27}),\\
 \dim_{\mathbb Q} J(W_{27})&\ge343(\dim_K V_{AB}+\dim_K V_B-6716).
\end{aligned}
$$
In particular the projection lower bounds $6703,6716,6720$ on $B_0,V_B,V_{AB}$ respectively give $\dim_{\mathbb Q}J(W_{28})\ge6713\cdot343$ and $\dim_{\mathbb Q}J(W_{27})=6720\cdot343$. The argument uses the preprojection base hypothesis above. It does not require the base projection to attain its upper bound of 6,706.

## 2. Prescribing the boundary data

Let $i<j$ be the active indices, $k<l$ the passive ones. Both passive exponents $c,d$ admit all powers through six in [LAYERS.md, §1](LAYERS.md). With no passive shift these powers give arbitrary coefficients over $R=\mathbb Q(\alpha_k,\alpha_l)$ by rational combinations. This field has degree 49 over $\mathbb Q$, with $[K:R]=7$.

For an active pair of sum 41 let $h_u$ denote the coefficient at active exponents $(u,41-u)$ for the chosen passive split. In inverted coordinates use exponent 35 and put
$$
 H(X,Z)=\sum_u h_u X^{35-u}Z^{u-6},\qquad
 g_i=s_i(\alpha_i^{-2}-1),\qquad
 \rho=-g_i/g_j,
$$
where $s=(1,1,\epsilon,-1)$ with $\epsilon=1,-1$ respectively. The three data required below are the coefficients of $H(\rho+T,1)$ at orders zero through two.

For $S_B$, the active pair excludes 1 and the passive split in increasing index order is $(3,6),(4,5)$ or $(5,4)$. Use active bases $(7,7)$. For $S_A$, the active pair is $(1,j)$ with bases $(7,8)$, and the passive split is $(4,5)$ or $(5,4)$. The maximum active exponents are then $(34,34)$ and $(33,34)$ respectively. The other sums are at most 40, since any mixed sum is at most $41-7+6=40$. Each terminal monomial lies in exactly one strip. There are $3\cdot3\cdot28=252$ in $S_B$ and $3\cdot2\cdot27=162$ in $S_A$.

Include active starts at or above the two bases with total at least $a-9$. The prefix uses active degrees $a-9,\ldots,40$. For each active degree $m$ and bases $(r,t)$ there are $m-r-t+1$ output positions, each with seven coordinates over $R$. At active start $(u,w)$ the powers have upper bounds $\min(6,d_i-2u)$ and $\min(6,d_j-2w)$ for the original branch degrees $(d_1,d_2,d_3,d_4)=(31,32,32,32)$. These give the following ranks over $R$.

| Start | Terminal set | Inputs | Prefix | Additional data | Joint rank |
|---:|---|---:|---:|---|---:|
| 28 | $S_B$ | 2,629 | 2,541 | First 12 Taylor coefficients | 2,625 |
| 27 | $S_B$ | 2,874 | 2,576 | All 28 terminal values | 2,772 |
| 27 | $S_A$ | 2,460 | 2,415 | First 6 Taylor coefficients | 2,457 |

The first row follows from [PAIRS41.md, §2](PAIRS41.md). Its binary polynomial is $T_{ij}(Y)=\sum h_u Y^{u-5}$ and $H(X,1)=X^{30}T_{ij}(1/X)$. Since $\rho\ne0$, its first twelve Taylor coefficients at $\rho^{-1}$ and those of $H$ at $\rho$ differ by an invertible linear change. The passive split can change without altering the field or the total passive degree. The other two rows are checked in [strips21.mjs](strips21.mjs). Each joint rank reaches the entire stated target. Thus, with zero active prefix, the three data are arbitrary in $K$ for each split.

**Positive passive shifts.** Take a term at layer $50-n$ with total passive shift $\delta\ge1$. Its layer is at least 28, even when the input starts at 27. The active sum plus $n$ is $41-\delta\le40$, and each active exponent plus $n$ is at most 40 minus the opposite base. This gives bounds $(33,33)$ for $S_B$ and $(32,33)$ for $S_A$. Every mixed pair plus $n$ is at most $41-7+6=40$. Each passive exponent plus $n$ is at most $6+23=29$, and the passive sum plus $n$ at most $9+23=32$. All minima hold. In particular, if $v_1=3$ stays fixed in the split $(3,6)$, the exponent starting at six has increased to at least seven. These terms are all in the base and can be cancelled simultaneously through the terminal layer. The resulting families therefore lie in the stated $W_a$. In particular, at start 27 all terminal monomials of $S_B$ with arbitrary coefficients in $K$ are attainable by the second rank test, giving $V_B\subseteq J(W_{27})$.

## 3. Comparing projections

Use $Z_3$ and the inverted forms $L,Q,G,\Pi$ as in [RANKS20.md, §2](RANKS20.md) at the new multiplicity 18. The map $\pi:F\to Z_3$ is onto. Indeed the original local monomials $L_t^i G_t^j Q_t^k$ with $i+j\le2$ and $i+j+k\le17$ have degrees at most 36. Five more degrees suffice to select each point, as in [NINETEEN.md, §1](NINETEEN.md). Thus $\dim Z_3=6(18+34+48)=600$.

Let $C$ be the inverse image under $\pi$ of the restricted jets of $U_{94}(30,0)$. These are the inverted forms of degree $4\cdot35-46=94$ with every pair degree at least 30, so $B_0\subseteq C$. The representative count from [NINETEEN.md, §2](NINETEEN.md) gives at most $102+198+288=588$ classes. Indeed $93-i-3j>3(29-j)$ when $i+j\le2$, and the inequality persists on lowering degree by three and pair order by one. Two independent kernel classes are
$$
 L^2 Q^{16}\Pi^{15},\qquad G^2 Q^{16}\Pi^{14}.
$$
Each has degree 94, multiplicity at least 18 at the chain points and all pair degrees at least 30. Their leading transverse terms are independent at a smooth point of $V(L,G)$ off $Q\Pi=0$. Hence
$$
 \dim_K C\le6720-600+588-2=6706.
$$

With $X,Z$ the active inverted coordinates and $V,W$ the passive ones, terms of $D^4$ using an active derivative already return to pair ceilings 40. The remaining inverted product is
$$
 H(X,Z) P(V,W),\qquad
 P=\sum_{q=0}^4\binom4q(c)_q(d)_{4-q}V^{35-c+q}W^{35-d+4-q},
$$
where falling factorials can be zero. If the three Taylor coefficients are zero, write $H=(g_j X+g_i Z)^3 H_0$. Replace the product by $G^3 H_0P/(VW)^3$, which maps to zero on $Z_3$. This replacement is polynomial since each passive exponent is at least 29. As
$$
 G=(g_jX+g_iZ)VW+XZ(g_l V+g_k W),
$$
each error term has active degree at least $29+1=30$ and passive degree at least $70-9+4-3=62$. Each individual active exponent in $H_0$ is at least one, since the divisor contains neither variable as a factor. Each use of $XZ$ offsets the possible loss of one power at a passive index. The mixed bounds are therefore at least $1+29=30$. This puts the error in $U_{94}(30,0)$ and shows that each strip modulo $C$ depends only on the three data.

By §2, $V_B\subseteq J(W_{28})+C$ as rational subspaces. Since $B_0\subseteq J(W_{28})\cap C$, the dimension inequality at start 28 in §1 follows.

**A second comparison at start 27.** Use instead $\pi_2:F\to Z_2$ with the same inversion exponent 35. Let $C'$ be the inverse image of the restricted jets of $U_{94}(29,1)$. This requires pair orders 30 through index 1 and 29 elsewhere. Here $V_B\subseteq C'$ because all its monomials satisfy the pair caps 40,41 and have individual exponents at most 34. We have
$$
 \dim Z_2=6(18+34)=312,\qquad
 \dim_K C'\le6720-312+(105+204-1)=6716 .
$$
Indeed $93-i-3j>3(29-j)$ for $i+j\le1$ as required for the representative count. Subtract the kernel class $G Q^{17}\Pi^{14} y_1$ of degree 94, with multiplicity at least 18 at the chain points. Its leading transverse term is nonzero modulo $(L,G)^2$ at a smooth point as above. The factor $y_1$ raises the order on pairs through 1 to 30.

For the remaining $S_A$ strips use the replacement argument with two Taylor coefficients, writing $H=(g_j X+g_i Z)^2H_0$ for a zero-data difference and replacing $HP$ by $G^2 H_0P/(VW)^2$. The required active order 30 and mixed orders remain valid by the same bounds. Hence
$$
 V_{AB}\subseteq J(W_{27})+C',\qquad V_B\subseteq J(W_{27})\cap C'.
$$
The second inclusion uses the **entire** terminal output of the even pairs at start 27 from §2. This proves the final dimension inequality.

For an upper bound on the actual start 28, use the necessary pair caps $40,41$ in [TWENTY.md](TWENTY.md). Individual exponents are then at most 36 by summing incident pair bounds. Use inversion exponent 36 and $U_{98}(31,1)$ instead. The same count $105+204-1$ applies with kernel class $G Q^{17}\Pi^{15} y_1$. Thus $\dim_{\mathbb Q}J(W_{28})\le6716\cdot343$. This last argument requires no restriction to the support of $V_B$.

## 4. Verification

In addition to the earlier checks in [PAIRS41.md](PAIRS41.md) and the base calculation in [TWENTYONE.md](TWENTYONE.md), run

~~~powershell
node .\strips21.mjs
node .\strips21.mjs --second
pwsh -NoProfile -File .\VerifyOrder21.ps1
~~~

The JavaScript verifier checks the supports and all positive passive shifts, including the 247,986 cases for $S_B$ at start 27. [supports21.mjs](supports21.mjs) provides further support checks. The rank checks in [strips21.mjs](strips21.mjs) use 72,661 and 82,013 respectively and the ordinary branch recurrence through shift 23. Use the least positive roots for the first three indices and the prescribed product or quotient for the fourth. Let $\omega$ be the least nontrivial seventh root of unity at the prime. Fixing the passive roots, the seven compatible active phases $(h,-s_i s_j h)$ split each $K$ coordinate by an invertible Vandermonde change as in [PAIRS41.md, §4](PAIRS41.md). A full target minor lifts over $R$. The Taylor weights are evaluated at the corresponding phase. Every convolution or Taylor sum involves at most 24 products, and there are at most 2,772 pivot contributions to a delayed sum. The integer bound $p^3+3000p^2<2^{53}$ covers the arithmetic.
