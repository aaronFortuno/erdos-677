# Three successive ranks at order ten

**Erdős 677 · Length seven · Research note for review · 29 December 2026**

## Statement

Retain the notation, degree tuple, 2,790 ordered quadruples and layer 50 of [NINTH.md](NINTH.md). Let $W_a$ denote the **rational** space of layers $H_{50}$ obtainable from monomials starting at layer $a$ or later, subject to all layers below 50 vanishing. Here a product of four monomials with indices $\ell_i$ starts at layer $|\ell|$. The subscript $a$ refers to the monomials before any cancellation.

For ninth-order data the projection was $B_5(D^4H)$. With tenth-order data it becomes

$$
J_{10}(H)=B_6(D^4H)\in K^{504}.
$$

Indeed $6\binom93=504$. The interpolation argument in [NINTH.md, §1](NINTH.md) still works, since $3(10+1)+10=43\le47$.

For every allowed ordered quadruple we obtain the following **dimensions of the spans over $K$**.

| Available inputs | Dimension over $K$ | Deficit over $K$ |
|---|---:|---:|
| $J_{10}(W_{50})$ | 484 | 20 |
| $J_{10}(W_{49})$ | 494 | 10 |
| $J_{10}(W_{48})$ | 504 | 0 |

For rational rank the target is $504\cdot343=172872$. Direct inputs provide at most 136,178. We prove that $W_{49}$ still provides at most 163,583. Before projection we construct 187,173 independent rational inputs in $W_{48}$. [TENTH-RANK.md](TENTH-RANK.md) proves rational surjectivity for both test examples. In particular, treating the first two deficits as recoverable equations would overlook the possible contributions of earlier layers.

## 1. Upper bounds using the conic

By [NINTH.md, §2](NINTH.md), after inversion and removal of the fixed prefactor, the direct inputs give polynomials of degree 17. For a monomial starting at 49, its contribution at 50 is a sum of first corrections in one variable. If $b_i=d_i-2\ell_i=0$, then $e_i=0$ and there is no correction there. Thus for the three even degrees the exponent of $t_i$ after correction still does not exceed $m_i=16$. The first, odd degree allows one extra power, from $\ell_1=15$ to 16. Hence for $W_{49}$ one may use the common prefactor $t^{m+(1,0,0,0)}$. The remaining inverted polynomial has degree 14 before the four differentiations and degree 18 afterwards. The prefactor is a unit at each of our points.

Here is an upper bound on the space of six sixth jets from forms of degree $d$ at those points. In the homogeneous polynomial ring in the four inverted variables take the ideal $I=(L,Q,G)$, where $L,Q$ are the plane and quadratic of [NINTH.md](NINTH.md). For $G$ take a product of three linear forms cutting out, on the plane, the lines through three disjoint pairs of the six points. All generators vanish at the points.

Modulo $L$ we have a polynomial ring in three variables. The quadratic on the plane is irreducible since it is smooth, and it does not divide the product of lines. Hence multiplication by $G$ is injective modulo $L,Q$. Subtracting the dimensions of the multiples first of $Q$ and then of $G$ gives the dimension in degree $u$ modulo $I$ as

$$
h(u)=
\begin{cases}
0 & u<0,\\
\min(2u+1,6)&u\ge0.
\end{cases}
$$

In fact the dimension after the quadratic alone is $2u+1$ for $u\ge0$, and the cubic subtracts the dimension three degrees earlier.

Choose homogeneous representatives of a basis modulo $I$ in each degree. Subtracting a combination of them leaves a sum of multiples of $L,Q,G$. Repeat on each multiplier. Products of seven generators give zero sixth jets. Counting the remaining spanning family gives the upper bound

$$
\sum_{i,j,k\ge0,\ i+j+k\le6} h(d-i-2j-3k).
$$

It is 484 for $d=17$ and 494 for $d=18$. This argument needs only spanning, without a claim that the products are independent.

## 2. Columns that attain the bounds

For direct inputs take all 560 indices of [FOUR-JETS.md, §4](FOUR-JETS.md), each with multiplier 1. Below, $u_j$ denotes the $j$-th standard unit vector in four variables.

**From layer 49.** Use the ten additional indices

$$
(16,15,15-i,4+i),\qquad 0\le i\le9.
$$

For any such index $v$, start at $\ell=v-u_1$. Here $b=(1,2,2+2i,24-2i)$. Take two admissible exponent vectors differing by $(1,1,\epsilon,-1)$, namely its positive part and the absolute value of its negative part. Their leading multipliers agree by the product relation, so subtract the two monomials. At layer 50 the coefficient on $t^v$ is nonzero by $c_1\ne0$, and all the other terms are at direct indices. Thus $t^v$ lies in the $K$-span of $W_{49}$. This use of the $K$-span does not require the ability to choose all multipliers rationally at the other indices.

**From layer 48.** Choose $j\in\{2,3,4\}$. Start with an index $v$ given by $v_j=17$, $v_1=11$ and the remaining two entries 12. Subtract a total of two units in any distribution among the three entries other than $j$. Denote the resulting index again by $v$. This gives 18 choices. Start at $\ell=v-2u_j$, so $b_j=2$, $b_1\ge9$ and both other $b_i\ge8$.

For each of $e_j=0,1,2$ the other three exponents give a full field basis of multipliers. Choose rational combinations for these three groups with respective leading multipliers $1,-2,1$. They cancel at 48. At 49 the $t_j$ correction also cancels since $\sum e_j(1,-2,1)_{e_j}=0$ with entries indexed from zero. Cancel all the other first corrections by terms starting at $\ell+u_i$, $i\ne j$, choosing $e_j=0$. The three remaining pairs still have $b$ at least six at each such index.

At 50 the pure $t_j^2$ correction to $t^\ell$ has coefficient $c_j^2\ne0$, by taking the second difference of the powers of $1+c_j t_j+O(t_j^2)$. The clean-up terms cannot contribute to this index. All other terms are at direct indices, since $t_j$ occurs at most once in their corrections and the other initial $b_i$ are at least eight. This proves $t^v$ belongs to the $K$-span of $W_{48}$.

**Verification.** In [Ninth.cs](Ninth.cs) the order-ten mode computes the sixth jets using the Taylor recurrence starting at order ten. It appends the two sets of columns to the direct set and verifies ranks 484, 494, 504 at the respective endpoints by elimination in the same prime field as [NINTH.md, §4](NINTH.md). For each ordered quadruple one specialization suffices for all three lower bounds. The positive sign required at most two attempts and the negative sign one. The characteristic-zero upper bounds above and the dimension 504 of the target give equality.

## 3. A separate rational bound

For layer 49 group monomials by their starting index and their radical coordinate as in [NINTH.md, §4](NINTH.md). Distinct groups cannot cancel each other's leading terms. Within a group all exponent vectors are on a line modulo seven with direction $(1,1,\epsilon,-1)$. In each coordinate the exponents are distinct.

A group of size one gives nothing after cancellation. A group of size at least three cannot add a new rational coordinate at 50. For a correction in variable $i$, the possible leading radical class is unchanged or shifted by $-2$ in exponent $i$, from $c_i=2(\alpha_i^{-2}-1)$. At least one representative has $e_i\le b_i-2$ and one has $e_i\ge2$. The first is itself admissible at the next index $\ell+u_i$, and reducing the second exponent by two gives the shifted class there. Thus both contributions are already available from the direct inputs.

A group of size two adds at most one dimension. Even that possibility can be discarded if the preceding two representative tests pass in every coordinate. Enumerating all groups gives 30,471 pairs of which at most 28,287 can contribute, for either sign. We can reduce this upper bound further.

Put $\sigma(b)=\sum_i\min(6,b_i)$. Among the 28,287 remaining pairs, 10,857 have $\sigma(b)=19$. Then $b_1<6$ by parity. A correction at a coordinate with $b_i\ge8$ is direct, since the reduced cap is still at least six. All other corrections come from $b_i\le6$ and give a child $b'=b-2u_i$ with $\sigma(b')=17$. Count the absent direct classes at all children with this sum, $\sum b_i'=27$, the original parities, $b'_1\ge-1$ and the remaining entries nonnegative. At $b'_1=-1$ all 343 classes are absent. The total is 9,975, so these 10,857 pairs add at most 9,975 dimensions modulo direct inputs. This proves

$$
\dim_{\mathbb Q}J_{10}(W_{49})\le\dim_{\mathbb Q} W_{49}
\le136178+28287-10857+9975=163583<172872.
$$

The gap of at least 9,289 concerns the truncation at 49, even when allowing all its cancellations. Determining the rational contribution from 48 requires enforcing both earlier vanishings jointly. In particular one must keep track of the first corrections that can be cancelled by terms starting at 49.

## 4. Enough independent inputs before projection

We can go further on the input side. We give an explicit first family of **185,801 rationally independent vectors in $W_{48}$**, including the 136,178 direct ones. This exceeds the target 172,872. We next enlarge this family by including ties.

Fix a starting index and a distinguished pair $j$. Start with $e_j=0$ and choose the other exponents. Move on the residue line of §3, scaling its direction so that $e_j$ runs through $0,\ldots,t-1$ for $t=2$ or 3. Use representatives in $0,\ldots,6$, allowing wraparound. We keep the line segment only if all exponents along it are allowed. Each other coordinate moves by $1$ or $-1$ modulo seven, so the number of initial choices there is

$$
P(b,t)=
\begin{cases}
7 & b\ge6,\\
\max(0,b+2-t)& b<6.
\end{cases}
$$

The choices are independent. Distinct initial triples give distinct radical classes since fixing $e_j=0$ selects a unique representative on a residue line. Rationally rescale each monomial on the segment to the same leading multiplier $u$ as its initial representative. At a fixed index these $u$ are linearly independent over $\mathbb Q$.

**First differences.** At layer 49 use $j=1$, $b_1=1$, $t=2$ and take the difference of the two rescaled monomials. The coefficient at $\ell+u_1$ is $u c_1$. This index has first entry 16, outside the direct set. No other term in the difference has first entry 16. Distinct starting indices give distinct such positions, and multiplication by $c_1\ne0$ preserves rational independence there. The number added to the direct set is

$$
\sum_{a+b+c=28,\ a,b,c\text{ even and nonnegative}}
 P(a,2)P(b,2)P(c,2)=14427.
$$

This proves $\dim_{\mathbb Q}W_{49}\ge150605$.

**Second differences.** At layer 48 choose $j=2,3$ or 4, $b_j=2$ and $t=3$. Require $b_i\ge4$ for the other two even-degree pairs, so only $j$ can produce an exponent 17. Take the rescaled combination with weights $1,-2,1$ as in §2. The layer-49 term in direction $j$ already vanishes. For each other direction $i$ the first correction is a rational multiple of $u c_i$. The three representatives have three distinct $e_i$, so the unchanged and shifted radical classes both occur at $\ell+u_i$ by §3. Hence these corrections can be cancelled by monomials starting there, even when some exponents wrap around.

The coefficient at $\ell+2u_j$ is $u c_j^2$. No clean-up term at $\ell+u_i$ with $i\ne j$ reaches it. All other even-degree pairs start with exponent at most 14 and can reach at most 16. Thus the new position is unique to $j$ and its starting index. At that position multiplication by $c_j^2$ preserves the independence of the $u$. No member of $W_{49}$ has any such position. The number added for each $j$ is

$$
\sum_{\substack{a+b+c=28\\ a,b,c\ge0\text{ even}\\ b,c\ge4}}
 P(a+1,3)P(b,3)P(c,3)=11732.
$$

Here $b_1=a+1$. Counting all three choices gives $\dim_{\mathbb Q}W_{48}\ge150605+3\cdot11732=185801$.

**Including ties.** We can now allow two or three of the even pairs to have $b_i=2$. Choose only the smallest such index as $j$ for each starting index $\ell$. All three even-degree pairs then start with exponents at most 15, since three representatives must be allowed in every coordinate. To reach the chosen position $v=\ell+2u_j$ with $v_j=17$, both increments must therefore be in coordinate $j$. This forces the starting index to be $\ell$ also for any other member of the extended family contributing there. Within this starting index $j$ was fixed, and the same independence of the multipliers applies. Corrections used to cancel layer 49 cannot reach an exponent 17. This argument allows a vector to have other nonzero entries with an exponent 17, since they are not the chosen positions of any other group.

In the last sum order $b,c$ by the two remaining even-pair indices. For $j=2$ require only $b,c\ge2$, for $j=3$ take $b\ge4,c\ge2$, and for $j=4$ retain $b,c\ge4$. This gives 12,649, 12,187 and 11,732 vectors respectively. Thus

$$
\dim_{\mathbb Q}W_{48}\ge150605+12649+12187+11732=187173.
$$

The [rational calculation](TENTH-RANK.md) uses this enlarged family and the lexicographically first representative for each of the two radical classes in each clean-up. For both examples the rank is 172,872. For a separate higher-order calculation see [ORDER-ELEVEN.md](ORDER-ELEVEN.md).

## Reproduction

```powershell
node four-boxes.mjs
node tenth-counts.mjs
pwsh -NoProfile -File ./VerifyNinth.ps1 -Case Ten
```
