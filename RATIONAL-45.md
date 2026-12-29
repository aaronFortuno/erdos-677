# A rational obstruction for the entire start-45 space at order twelve

**Erdős 677 · Length seven · Research note for review · 29 December 2026**

## Theorem

For both $(5/4,5/2,6/5,15/4)$ and $(6,12,6/5,60)$,
$$
 248115\ \le\ \dim_{\mathbb Q} J_{12}(W_{45})
 \ \le\ 339381=990\cdot343-189.
$$
Here $W_a$ is the **unrestricted** rational space in [LAYERS.md](LAYERS.md), obtained from all permitted starts at $a$ or later, and $J_{12}=B_8D^4$. Thus rational surjectivity requires a start at **44 or earlier**, although 45 suffices for the $K$-span by [TWELFTH.md](TWELFTH.md). Sufficiency at 44 is open. The lower bound is [COUPLED.md, §6](COUPLED.md).

The new upper bound uses two facts. Relaxing all pair ceilings to 32 still leaves one missing dimension over $K$. At start 45 the terms beyond those ceilings come from three pairs. Their coefficients are constrained over smaller fields, and their projections cannot supply the 343 rational dimensions needed.

## 1. A containing space of rank at most 989

We use the inversion in [CEILINGS.md, §2](CEILINGS.md). Write $s=(1,1,\epsilon,-1)$ with $\epsilon=1$ or $-1$ respectively and $u_i=\alpha_i^{-2}$, $\alpha_i^7=r_i$ with the positive roots. Use
$$
 L=\sum_i s_i(u_i^{-1}-1)y_i,\qquad
 Q=\sum_i s_i(u_i^{-2}-1)y_i^2,\qquad
 G=\sum_i s_i(u_i-1)\prod_{j\ne i}y_j,\qquad
 \Pi=\prod_i y_i .
$$
All three forms $L,Q,G$ vanish at the six inverted points, and $Q$ restricts to a smooth conic on the plane $L=0$ as in [CUBIC.md](CUBIC.md). Put $L_i=s_i(u_i^{-1}-1)$, $v_i=u_i^{-1}$. On the line with only coordinates $a,b$ allowed to be nonzero, at $(y_a,y_b)=(L_b,-L_a)$ the value of $Q$ is
$$
 L_a L_b \big((v_a+1)L_b+(v_b+1)L_a\big)\ne0.
$$
For equal signs vanishing would require $v_av_b=1$, and for opposite signs it would require $v_a=v_b$. All four ratios are distinct and greater than one. The restriction of $G$ to the plane vanishes at all six such points. It is nonzero and has no coordinate factor, since at $L=y_i=0$ it restricts to a nonzero constant times the product of the other three coordinates. It has no factor $Q$ on the plane either. Otherwise the remaining linear factor would vanish at the six points, which are not collinear (the three points using pairs through index 1 already span the plane). Therefore $G$ is coprime to $Q\Pi$ on the plane.

Write $\mathcal H_d$ for all homogeneous polynomials of degree $d$ over $K$. Let $U_d(c)$ be spanned by the degree-$d$ monomials with every pair sum at least $c$. Let $\mathcal J$ take multiplicity-nine jets at the six inverted points. After applying $D^4$, factor out $\prod_i t_i^{23}$ and use $y_i=1/t_i$, an invertible change on the jet target. The remaining forms have degree 46. Define
$$
 S'=\mathcal J\big(U_{46}(14)+G\mathcal H_{43}+L^2\mathcal H_{44}\big).
$$
A degree-50 monomial with all pair sums at most 32 contributes to $S'$. Indeed its individual exponents are at most 23 by summing the three pair bounds through each index, and differentiation cannot increase a pair sum.

We claim $\dim_K S'\le989$. Retain only the plane and first normal coefficients with multiplicities 9 and 8. The other coordinates number 504. As in [CUBIC.md, §2](CUBIC.md), modulo $L^2$ the codimension of the copy of $GU_{43}(13)$ in $U_{46}(14)$ is
$$
 (3402-2453)-(2888-2044)=105 .
$$
The four counts are respectively for $(d,c)=(46,14),(44,14),(43,13),(41,13)$. Multiplication by $G$ raises each pair sum by at least one, and division by $L^2$ when possible preserves the lower bounds. The map given by $G$ is injective modulo $L^2$ since $L$ does not divide $G$.

Among these 105 dimensions four independent classes have zero jets. Use
$$
 Q^9\Pi^7,\qquad LQ^8\Pi^7 T
$$
where $T$ runs through three independent linear forms on the plane. They satisfy all pair bounds and vanish to multiplicity at least nine. In a relation modulo $G\mathcal H_{43}+L^2\mathcal H_{44}$ first restrict to the plane. Coprimality forces the coefficient of $Q^9\Pi^7$ to be zero. The multiplier of $G$ must now be divisible by $L$. Divide by $L$ and restrict again. The cubic on the plane cannot divide a nonzero linear form, so the three remaining coefficients vanish.

The retained data for $G\mathcal H_{43}$ use only multiplicities 8 and 7 on the plane for the multiplier, giving at most $6(36+28)=384$ coordinates. Indeed the plane value of $G$ vanishes at each point. The $L^2$ term has zero retained data. Altogether
$$
 \dim_K S'\le504+105-4+384=989 .
$$

## 2. A one-dimensional active kernel over a smaller field

By [CEILINGS.md, §1](CEILINGS.md), at start 45 all surviving degree-50 monomials have pair sums at most 32 through index 1 and at most 33 otherwise. Only an **even-degree pair** $1<i<j$ of sum 33 can matter modulo $S'$. Write $k$ for the remaining even-degree index. Fix exponents $(x,y)$ at $(1,k)$ with $x+y=17$, and put $R=\mathbb Q(\alpha_1,\alpha_k)$. Any three radicals form a power basis in the sense that their 343 products with powers from zero to six are independent, by the radical relation with exponents $\pm1$ and the degree of $K$. Thus $[R:\mathbb Q]=49$ and $[K:R]=7$.

Extract the coefficient at $(x,y)$ from the original four-variable series. Its active inputs have coefficients in $R$ since the extracted passive coefficients involve only these two radicals. Their active starts have sum at least $45-17=28$, as the passive starts can sum to at most 17. They vanish in active degrees below 33. This step uses the full rational prefix, allowing cancellations between any inputs.

The entire two-variable input list has 151 entries. Its prefix map to degrees below 33 has rank 150 over $R$. To see this, extend scalars to $K(\zeta_7)$, splitting the seven embeddings of $K$ fixing $R$. These are exactly the seven compatible active phases used in [PAIR-LIMIT.md](PAIR-LIMIT.md) at passive starts $(8,9)$. The map depends on the active pair and the sum 17 only. Hence at every split the active degree-33 coefficient vector belongs to the **same one-dimensional space over $R$**. Choose a generator and write its coefficients as $c_a$ at $(a,33-a)$.

Both endpoints $c_{14},c_{19}$ are nonzero. To check this retain the sum-33 output at the principal embedding after the seven-component prefix. The following ratios $c_{19}/c_{14}$ are computed modulo 72,661 by [pair-lift.mjs](pair-lift.mjs).

| Pair | Product | Balanced |
|---|---:|---:|
| $(2,3)$ | 55,786 | 6,445 |
| $(2,4)$ | 19,276 | 9,164 |
| $(3,4)$ | 71,437 | 25,041 |

For either endpoint the augmented modular rank is 151, which lifts by a nonzero minor since the prefix rank in characteristic zero is 150. Only nonvanishing is used. Individual exponents are at most 19 on $W_{45}$. Indeed the proof in [TWELFTH.md, §1](TWELFTH.md) at $v_h\ge20$ starts at $v_h-5\ge15$ and tests five vanishing coefficients. Thus only $14\le a\le19$ can occur in a nonzero extracted block. In particular any nonzero block must have $x\le13$ and $y\le14$, by applying the pair bounds against an endpoint of exponent 19.

## 3. Regular splits give at most 49 rational dimensions per pair

First suppose $x,y\le13$. All mixed sums are at most 32. The only pair sum above 32 in any monomial of this block is the active sum. Terms of $D^4$ using an active derivative land in $U_{46}(14)$ after inversion. Modulo $S'$ it suffices to study
$$
 H(y_i,y_j)P_{x,y}(y_1,y_k),\qquad
 H=\sum_{a=14}^{19} c_a y_i^{23-a}y_j^{23-(33-a)},
$$
with an arbitrary factor in $R$. The passive form $P_{x,y}$ comes from $(\partial_{t_1}+\partial_{t_k})^4(t_1^x t_k^y)$ by the same inversion and passive prefactor. It has degree 33, rational coefficients and both exponents at least 10. The common active form $H$ has degree 13 with both exponents at least four.

Write $G=y_1 y_k(Ay_i+By_j)+y_i y_j(Cy_1+Dy_k)$ with all coefficients nonzero. Fix $M=y_i^6y_j^7$. Modulo $Ay_i+By_j$ one has $H=\lambda M$ for a fixed scalar $\lambda\in K$, since homogeneous binary forms of fixed degree restrict to one dimension on a line. Write $H-\lambda M=(Ay_i+By_j)H_0$. Both exponents of $H_0$ are at least four. Subtracting $GH_0P_{x,y}/(y_1y_k)$ shows that the image equals that of $\lambda M P_{x,y}$ modulo $S'$. The error term has active sum 14, passive sum 32 and mixed sums at least $5+9=14$.

Put $L_p=L_1y_1+L_k y_k$ and let $Q_p$ be the restriction of $Q$ to the passive coordinates. We claim that for any homogeneous passive $P$ of degree 33 over $R$ with individual exponents at least 10, the image of $MP$ modulo $S'$ depends only on
$$
 P(L_k,-L_1)\in R .
$$
If this value is zero then $P=L_p P_0$. The form $P_0$ retains the two divisibilities by tenth powers. Since $Q_p(L_k,-L_1)\ne0$ by §1, choose $\mu\in R$ so that
$$
 P_0-\mu Q_p^8 y_1^8 y_k^8=L_p P_1 .
$$
The degrees agree at 32, and $P_1$ has each exponent at least eight. The jets of $\mu LQ^8 M y_1^8 y_k^8$ vanish to order nine. Also $L^2 M P_1$ belongs to the defining space of $S'$. The terms of these two forms with no extra active factor sum to $MP$. Every other term has active sum at least 14, passive sum at least 16 and mixed sums at least $6+8=14$, so lies in $U_{46}(14)$. This proves the claim. Because both the input scalar and $P(L_k,-L_1)$ lie in $R$, **all regular splits together** for this pair contribute at most 49 rational dimensions.

## 4. Overlapping exceptional splits

The only exceptional split is $(x,y)=(3,14)$ for each of the three active pairs. A monomial in two of these blocks is counted only once. To bound the dimension of their union, consider the three coefficients with exponent 3 at index 1 and a permutation of $(19,14,14)$ at the other indices. Each block contains two of these coefficients, and either determines that entire block by the nonzero endpoint property in §2. Hence one such coefficient determines all three blocks, including when it is zero.

For example, the coefficient at $(3,19,14,14)$ lies in a fixed nonzero scalar multiple of $\mathbb Q(\alpha_1,\alpha_4)$ from pair $(2,3)$ and in another of $\mathbb Q(\alpha_1,\alpha_3)$ from pair $(2,4)$. If their intersection contains a nonzero element, dividing by that element puts the intersection in the intersection of the two fields, which is $\mathbb Q(\alpha_1)$ by the three-radical power basis. The dimension is at most seven. This bounds the entire exceptional contribution even before applying jets.

All other monomials lie inside the pair caps 32 and hence contribute to $S'$. Counting the regular and exceptional parts gives
$$
 \dim_{\mathbb Q}J_{12}(W_{45})\le989\cdot343+3\cdot49+7=339381 .
$$
The argument gives a rational obstruction without imposing a particular choice of passive selectors. It does not bound the number of disjoint equal-LCM pairs by itself.

## 5. Locating the gap

Let $S$ be the space of [COUPLED.md, §5](COUPLED.md) obtained using pair caps 31 through index 1 and 32 otherwise. Identify $S$ with its transform under the invertible change on jets in §1. Then $S\subseteq S'$ and $\dim_K S=986$. In fact $\dim_K S'=989$. The three full $(9,9)$ families give at least 1,029 rational dimensions modulo $S$ by [COUPLED.md, §6](COUPLED.md), and are contained in $S'$ since their active, passive and mixed sums are bounded respectively by 32, 23 and $16+9+5=30$. This forces equality in the bound of §1. The quotient $S'/S$ is entirely covered over the rationals.

It follows that in the 1,372-dimensional rational quotient by $S$ the unrestricted start-45 space has rank between **1,155 and 1,183**. Indeed it gains at most $3\cdot49+7=154$ beyond $S'$, of which at least $1155-1029=126$ are known to occur. In particular at least 189 dimensions are missing already modulo $S'$. This also pinpoints a necessary test at start 44. It must fill the remaining rational directions in the one-dimensional $K$-quotient by $S'$.

## Reproduction

Use the active and layer checks from [COUPLED.md](COUPLED.md), including `node pair-lift.mjs --coupled` for the active ranks and endpoints. Run `node cubic-count.mjs` for the elementary monomial counts. The upper bound uses no inference from a deficient modular rank. The lower bound also uses the order-eleven checks in [DUAL.md](DUAL.md) and the quotient verification in [COUPLED.md](COUPLED.md).
