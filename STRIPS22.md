# Reaching pair sums 41, 42 and 43 at order 22

**Erdős 677 · Two length-seven configurations · Research draft**

Fix either ordered list of [TWENTYONE.md](TWENTYONE.md) separately, with $K$ the degree-343 radical field. Use the actual rational layers $W_a$ from [LAYERS.md](LAYERS.md) and $J=J_{22}=B_{18}D^4$. Raw zeros of multiplicity 23 at the six chain points give zero under $J$ by [FORMAL-JETS.md, §1](FORMAL-JETS.md).

## 1. Conditional transfer from a free base

Let $\mu$ be $(3,3,4,4)$ or $(3,3,3,4)$. In degree $50-n$, $0\le n\le25$, take the base
$$
 v\ge\mu,\qquad v_i+n\le M_i,\quad M=(32,33,33,33),\qquad v_i+v_j+n\le40\quad(i<j).
$$
**Hypothesis.** These base coefficients can be prescribed arbitrarily in $K$ by rational inputs from start 24, with zero elsewhere through degree 50. It suffices to have this assertion for a base starting at degree 28 with its own inputs from start 28. For degrees 25 through 27 the individual bounds imply every exponent is at most ten, so the seven powers at every index are available and the leading terms give $K$. Set those layers successively. Every shift remains in the inequalities, and the later base corrects the remaining positions.

**Conclusion under the hypothesis.** The rational space $J(W_{24})$ contains the **whole** $K$-span of the projected degree-50 monomials with
$$
 v\ge\mu,\qquad v_1+v_i\le42\quad(i>1),\qquad v_i+v_j\le43\quad(1<i<j).
 \tag{1}
$$
In fact the monomials with both caps 42 and individual maxima 33 are available before projection. For the new boundaries of sum 43, we use thirteen Taylor coefficients to get the required image after projection. This is a reduction to a smaller support calculation. The free-base hypothesis and the final dimension of the projection are separate questions.

## 2. Small rank tests

Choose active indices $i<j$ and freeze the others $k<l$ at $c,d$ with $c+d=50-E$ and $c\ge\mu_k,d\ge\mu_l$. For the strips below all such splits are admitted. At zero passive shift the two passive indices supply all coefficients in $R=\mathbb Q(\alpha_k,\alpha_l)$ by rational combinations, since both exponents are at most six. There are seven coordinates per active output in $K$ over $R$. Write $(x,y)$ for the active bases and $m$ for the least active degree. All active exponents $(u,w)$ have $u\ge x,w\ge y$ and $m\le u+w\le E$. Use ordinary branch powers through $\min(6,d_i-2u)$ and $\min(6,d_j-2w)$ for the original degrees $(31,32,32,32)$. A negative upper bound gives no input at that position.

| Active pair | Bases | $m$ | $E$ | Inputs | Prefix | Additional data | Joint rank |
|---|---|---:|---:|---:|---:|---|---:|
| Through 1 | 7,7 | 16 | 41 | 2,985 | 2,625 | All 28 positions | 2,821 |
| Excluding 1 | 7,7 | 16 | 42 | See [NEXTEDGES.md, §3](NEXTEDGES.md) | | All positions through 42 | 3,024 |
| Through 1 | 6,7 | 16 | 42 | 3,244 | 3,003 | All 30 positions | 3,213 |
| Excluding 1 | 6,7 | 17 | 43 | 3,280 | 3,185 | 13 Taylor coefficients | 3,276 |

Except in the second row, the prefix counts all outputs through active degree $E-1$. In the second row use the full output through degree 42 from [NextEdges.cs](NextEdges.cs), in particular its truncation through degree 41. The rows from [strips22.mjs](strips22.mjs) all achieve full target rank for each pair and both lists. Thus any subset of lower active output degrees can also be prescribed, dropping inputs above the new highest degree. This only uses the active map at zero passive shift. For a truncation used at a smaller $E$ the passive split is chosen anew with sum $50-E$.

The last row supplies the coefficients through degree twelve in $H(\rho+T,1)$, where
$$
 H(X,Z)=\sum_{u=6}^{36} h_u X^{39-u}Z^{u-4},\qquad
 \rho=-g_i/g_j,\qquad g_i=s_i(\alpha_i^{-2}-1),
$$
with $s=(1,1,\epsilon,-1)$ as in [STRIPS21.md](STRIPS21.md). The coefficient $h_u$ occurs at active exponents $(u,43-u)$. All lower active degrees can be set to zero while prescribing these coefficients in $K$.

We also need two singleton tests. With the three other exponents fixed, powers zero through six there supply the whole field $K$. The univariate ranks are over $K$.

| Active index | Starts and outputs | Inputs | Full rank |
|---|---|---:|---:|
| 1 | 9 through 33 | 40 | 25 |
| Any other | 10 through 34 | 37 | 25 |

The verifier checks both signs, all choices of index and the same branch powers as above.

## 3. Restoring all passive shifts

The following stages describe positions of degree $50-n$ used through the terminal layer. The indices not active have their initial values fixed. At each pair stage the active sum plus $n$ equals $E$. The active exponents are at least the displayed bases. The parameter $n$ runs from zero to the displayed upper limit. Stages may overlap. We show that the coefficients at each position are freely available with zero elsewhere, except at stage 5 where we claim only the prescribed data. This permits superposition also at overlaps.

| Stage | Region | Bases | $n$ at most |
|---:|---|---|---:|
| 0 | Base in §1 | | 25 |
| 1 | Same pair caps, individual maxima raised by one | | 24 |
| 2 | $E=41$, any pair | 7,7 | 25 |
| 3 | $E=41$, through 1 or excluding 1 | 6,7 | 25 or 24, respectively |
| 4 | $E=42$, through 1 or excluding 1 | 6,7 | 26 or 25, respectively |
| 5 | $E=43$, excluding 1 | 6,7 | 26 |

**Stage 1.** If an individual bound of stage 0 is exceeded, $v_i+n=33$ at index 1 or 34 otherwise. The remaining three exponents are at most seven or six, respectively, by the pair caps. Only one bound can be exceeded. Freeze the other three exponents and use the singleton test of §2 on this identical interval of layers. A positive shift at those three indices restores the original active bound. The other individual exponents plus $n$ remain at most $7+24=31$, and the pair bounds persist under all shifts. Those terms can thus be cancelled in stage 0.

For each pair stage the ranks of §2 supply the indicated data with no passive shift. Stage 2 uses the first two rows, stages 3 and 4 use truncations or the full outputs from the last two rows, and stage 5 uses the last row with zero prefix. It remains to cancel the terms with positive total passive shift $\delta$.

**Stage 2.** A positive passive shift lowers the active sum plus $n$ to $41-\delta\le40$. Both active exponents plus $n$ are at most 33. A mixed pair plus $n$ is at most $41-7+6=40$, and the passive sum plus $n$ is at most $9+25=34$. Passive exponents plus $n$ are at most $6+25=31$. These terms lie in stage 1 since now $n\le24$.

**Stages 3 to 5.** The active sum plus $n$ becomes $E-\delta$. If it is 42 or 41, the same active pair satisfies stage 4 or 3 respectively. This holds since $n$ falls by at least $\delta$ and the new passive split has sum $50-E+\delta$. Otherwise $E-\delta\le40$ and $n\le24$. The active exponents plus $n$ are at most 33 at $i$ and 34 at $j$. The passive exponents plus $n$ are at most $6+26=32$, and the passive sum plus $n$ is at most $9+26=35$. A mixed pair through $i$ has sum plus $n$ at most $E-7+(47-E)=40$. Through $j$ this bound becomes 41. Thus stage 1 applies unless a mixed pair through $j$ attains 41. In that case $v_j\ge7$ and $v_j+n\le34$, so the other member of the pair is at least seven. This is stage 2, even if the new pair contains index 1. These arguments remove every positive passive shift without altering the prescribed data.

It follows that each degree-50 monomial with all pairs at most 42, all exponents at least $\mu$ and none exceeding 33 is available. If a pair sums to 42 or 41, both exponents are at least eight and stage 4 or 3 applies. Otherwise stage 1 applies.

## 4. Thirteen coefficients suffice

Write $L_t=\sum g_i t_i$ and $Q_t=\sum s_i(\alpha_i^{-4}-1)t_i^2$ in the original coordinates. Both vanish at all six chain points. On the active line in variables $t_i,t_j$ denote their restrictions by $l,q$. The quadratic does not vanish at the projective zero of $l$ by [FACES.md, §1](FACES.md).

First reduce any monomial in (1) with an exponent $v_a\ge34$ by subtracting
$$
 L_t^{23}t^{v-23e_a}/g_a^{23}.
$$
This is a raw zero of multiplicity 23. The offending exponent strictly decreases and stays at least eleven. All others begin at most nine by the pair caps and become at most 32. Incident pair sums do not increase and nonincident pairs have sum at most $50-34-3+23=36$. The same reduction works with both pair caps 42. Hence it suffices to treat the monomials with exponents at most 33.

Any remaining sum of 43 occurs on a unique pair $i<j$ excluding 1. Both its exponents are at least ten, and $c,d$ on the complement are three and four in some order. Match the first thirteen Taylor coefficients of the desired monomial with arbitrary $K$-coefficient by the stage 5 family. The actual representative may have larger individual exponents, but its active exponents are always at least six and seven.

The difference before projection has the form
$$
 t_k^c t_l^d\, t_i^5t_j^5\, T(t_i,t_j),\qquad \deg T=33 .
$$
For this difference $H(X,1)=X^{34}T(1/X,1)$ vanishes to order at least 13 at $\rho$. Since $\rho^{-1}=-g_j/g_i$ is the affine zero of $l$, this implies $T=l^{13}P$ for a binary form $P$ of degree 20. Write
$$
 P=\sum_{r=0}^{10} l^r q^{10-r} U_r,\qquad \deg U_r=r .
$$
At step $r<10$ choose $U_r$ to match the current remainder at the projective zero of $l$ after multiplying by $q^{10-r}$. Divide the difference by $l$ and continue. The final remainder itself is $U_{10}$.

The following raw zero recovers the binary difference at the specified passive exponents.
$$
 t_k^c t_l^d\, t_i^5t_j^5 L_t^{13}
    \sum_{r=0}^{10} L_t^r Q_t^{10-r} U_r(t_i,t_j).
$$
Every term vanishes to multiplicity at least 23 at the six points. Extracting the coefficient at the original passive split recovers the binary difference exactly. Every other term has active sum at most 42. The complement of any mixed pair contains one active exponent at least five and one passive exponent at least three, so the mixed sum is at most 42. The passive sum is at most 40. These terms preserve the minima and reduce to the freely available positions by the same individual reduction. Their projected images therefore lie in $J(W_{24})$. This proves (1).

## 5. Sharp upper tests on two intermediate supports

For minima $(3,3,4,4)$ the full projected space with both caps 42 has dimension at most **7,680** over $K$. Allowing just one further split of sum 43, in particular the pair $(2,3)$ opposite $(v_1,v_4)=(3,4)$, increases the upper bound to **7,693**. Here every other pair must still have sum at most 42. These bounds hold even with unrestricted coefficients in $K$ on the indicated supports. They require no hypothesis about the base. The matching lower bounds are computed in [Core22.cs](Core22.cs) and detailed in [TWENTYTWO.md](TWENTYTWO.md).

For the first bound, remove the common monomial $t_1^3t_2^3t_3^4t_4^4$, a unit at the chain points. The degree is now 36. The complementary pair restrictions impose the ideal
$$
 Y=(t_1,t_2)^2\cap(t_1,t_3)\cap(t_1,t_4)
             \cap(t_2,t_3)\cap(t_2,t_4).
$$
Use the original ideal $I=(L_t,Q_t,G_t)$ of [UPPER20.md, §2](UPPER20.md). The raw rank on unrestricted degree 36 is $R(36,23)=7760$ by [FORMAL-JETS.md, §3](FORMAL-JETS.md). Its kernel equals
$$
 (I^{23})_{36}= L_t^{10} (I^{13})_{26},
$$
since a product of 23 generators of total degree at most 36 has at least ten linear factors.

This $Y$ is the same ideal as in the 4455 row at $B=40$ in [UPPER20.md, §3](UPPER20.md). With $c_e=\dim_K V_e/Y_e$ one has $c_e-c_{e-1}=7$ throughout the degrees used below, and multiplication by $L_t$ is injective modulo $Y$. The raw rank on $Y_{36}$ is therefore
$$
 7760-c_{36}+\dim_K\big(((I^{13})_{26}+Y_{26})/Y_{26}\big).
$$
The further quotient modulo $L_t^3$ in degree 26 has dimension $c_{26}-c_{23}=21$. The image of $(I^{13})_{26}$ in this quotient contributes at most $1+4+6=11$ as in that same row of [UPPER20.md](UPPER20.md). Indeed the contributing terms are
$$
 L_t^a Q_t^{13-a-b}G_t^b U_{a-b},\qquad 0\le b\le a\le2 .
$$
Terms in the multipliers divisible by $L_t$ move to the next value of $a$ by absorbing a factor $Q_t$ in the multiplier. It suffices to count plane multipliers. At $a=0$ there is one term, at $a=1$ at most three linear multipliers and one term with $G_t$. At $a=2$ the plane quadratics contribute at most five since $t_1t_2\in Y$. The terms with one $G_t$ contribute at most one since $G_t t_1,G_t t_2\in Y$, and $G_t^2\in Y$. Thus the raw rank is at most
$$
 7760-(c_{36}-c_{26})-(21-11)=7760-70-10=7680 .
$$
This bounds the differentiated image as well.

For one fixed further split, the individual reduction of §4 only produces monomials in the smaller support or on that same split. Indeed nonincident pairs stay below 43, and preserving the active sum 43 requires that both passive exponents stay fixed. After the reduction, any difference with thirteen zero Taylor coefficients has image in the smaller support by the raw interpolation in §4. Hence one split can add at most thirteen $K$-dimensions, proving the second bound. The formal dimension at order 22 is 7,694. Thus at least two splits of sum 43 are necessary to reach it within these minima and pair caps.

## 6. Reproduction

Use the prior check of [NEXTEDGES.md, §3](NEXTEDGES.md), then run

~~~powershell
node .\strip-supports22.mjs
node .\strips22.mjs
~~~

[strip-supports22.mjs](strip-supports22.mjs) enumerates 1,731,380 and 2,072,881 positive passive shifts of the pair stages for the two choices of minima. It checks all 8,692 and 9,223 terminal positions, respectively, of the smaller support with both caps 42 and all individual maxima 33.

The rank verifier uses the prime 72,661 and ordinary branch recurrence of [STRIPS21.md, §4](STRIPS21.md) through shift 26. The principal embedding suffices for the singletons. For each pair use the seven compatible phases fixing the passive radicals. The joint rank calculations retain the prefix, so a maximal minor proves the corresponding assertion in characteristic zero. The delayed sums include at most 3,276 pivot updates and 27 products per boundary entry. The bound $p^3+3500p^2<2^{53}$ covers the integer arithmetic.

The verifier also checks two auxiliary tests at start 25 with active bases $(7,7)$ and sum 42. For the pairs through 1 it prescribes the first two inverted Taylor coefficients with inversion exponent 38, and for the other pairs it prescribes the full terminal strip. These extra local tests do not assert a global cutoff at start 25.
