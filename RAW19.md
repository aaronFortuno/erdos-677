# Order nineteen. Upper bounds from support before differentiation

**Erdős 677 · Two length-seven configurations · Research draft**

Fix either ordered list in [NINETEEN.md](NINETEEN.md). Work over the degree-343 field $K$. Write $V_d=K[t_1,t_2,t_3,t_4]_d$, $\Pi=\prod_i t_i$, and $J=B_{15}D^4$ as in [FORMAL-JETS.md](FORMAL-JETS.md). All dimensions below are over $K$. Multiplying an upper bound by 343 bounds the rational dimension even when the allowed inputs are only a rational subspace.

Let $P_5(A,B)$ be spanned by the degree-50 monomials with every exponent at least five and pair sums at most $A$ through index 1 and $B$ elsewhere. Impose no individual maxima. We obtain the following bounds by counting raw jets, before taking the four derivatives.

| $(A,B)$ | Upper bound on $\dim J(P_5(A,B))$ | Matching lower bound from [APEX19.md, §§4–5](APEX19.md) |
|---|---:|---:|
| $(37,38)$ | 4,436 | 4,436 |
| $(38,38)$ | 4,561 | 4,561 |
| $(38,39)$ | 4,642 | 4,642 |
| $(39,39)$ | 4,717 | 4,717 |

All four equalities hold even on imposing the respective individual maxima $29,30,30,30$ used for the lower bounds. For the actual rational inputs at start 31, the last upper bound and the full formal rank 4,892 imply that filling the image would require at least $175\cdot343=60025$ rational dimensions contributed outside the subspace with all exponents at least five. Section 4 gives a separate obstruction when only selected indices are allowed smaller exponents.

## 1. Removing a common factor from the raw kernel

The map $J$ factors through the order-19 raw jets $B_{19}$ by [FORMAL-JETS.md, §1](FORMAL-JETS.md). In $P_5(A,B)$ we can remove $\Pi^5$, a unit at the six chain points, to compute the rank of the raw jets. What remains is the degree-30 piece of the monomial ideal
$$
 Y=\bigcap_{i<j}(t_i,t_j)^{\lambda_{ij}},\qquad
 \lambda_{ij}=\begin{cases}
  40-A & 1<i<j,\\
  40-B & i=1 .
 \end{cases}
$$
Indeed, the pair bound on the complementary indices gives precisely this lower bound on the remaining pair after removal. Put $c_d=\dim V_d/Y_d$ and $c=\sum_{i<j}\binom{\lambda_{ij}+1}{2}$. For $d\ge16$,
$$
 c_d-c_{d-1}=c .
$$
For each forbidden pair with fixed small exponents, the count increases by one. Intersections of distinct forbidden pairs involving three indices are constant in these degrees, since the fourth exponent is determined and each of the other three is at most two. Intersections covering all four indices are empty.

Let $L,Q,G$ be the original-coordinate forms of [FACES.md, §1](FACES.md), with degrees $1,2,3$ respectively, and $I=(L,Q,G)$. The raw rank on $V_{30}$ is $R(30,20)=4785$ by the recurrence of [FORMAL-JETS.md, §3](FORMAL-JETS.md). Its kernel is $(I^{20})_{30}$ by the vanishing ideal argument in [FACES.md](FACES.md). Every product of 20 generators of degree at most 30 uses at least ten copies of $L$, so
$$
 (I^{20})_{30}=L^{10}F,\qquad F=(I^{10})_{20}.
$$
Multiplication by $L$ is injective modulo $Y$, since on every coordinate line $t_i=t_j=0$ its restriction is nonzero and the least total degree in $t_i,t_j$ is preserved. Subtracting the dimension of the kernel on $Y_{30}$ therefore gives
$$
 \dim B_{19}(Y_{30})
 =4785-c_{30}+\dim\big((F+Y_{20})/Y_{20}\big).
 \tag{1}
$$
The increase $c_{30}-c_{20}=10c$ is already a loss in (1). We now bound the additional loss inside $V_{20}/Y_{20}$.

## 2. A short calculation modulo powers of the plane

For $k\le5$ the space $V_{20}/(Y_{20}+L^k V_{20-k})$ has dimension $kc$. Let $f$ bound the dimension of the image of $F$ in this space. Then (1) gives
$$
 \dim J(P_5(A,B))\le4785-10c-(kc-f).
 \tag{2}
$$

The products spanning $F$ have the form
$$
 L^a Q^{10-a-b}G^b U,\qquad U\in V_{a-b},\quad 0\le b\le a,\quad a+b\le10.
$$
Modulo $L^k$ keep only $0\le a<k$. For each $(a,b)$ we may take $U$ in a chosen linear lift of the plane forms of degree $a-b$. To see this, move a term $LU'$ in $U$ to the next value of $a$, replacing its multiplier by $QU'$. Iterate in increasing $a$. The exponent of $Q$ is positive at all steps here. Thus each source contributes at most $\binom{a-b+2}{2}$ dimensions. Discard $b\ge\max\lambda_{ij}$ because each summand of $G$ vanishes on all six coordinate lines.

At $a=3$ we have one exact redundancy for every row using this order. Choose the lifts for $b=0,1$ to contain $G,Q$ respectively. Then $Q^7 G=GQ^6 Q$ even before restriction to the plane. This avoids counting the same column at a later normal order.

For the last order $a=k-1$ only the restriction to the plane matters. In degree $20-a$ reduction modulo $Y+(L)$ is equivalent to taking plane jets of multiplicities $\lambda_{ij}$ at the six distinct points $P_{ij}=V(L,t_i,t_j)$. Indeed the quotient has dimension $c$ by the first difference above. The $c$ jet conditions are independent. At any one point choose a product of five lines, one through each other point but avoiding the selected point, raised individually to the required multiplicities. This costs at most 13 degrees, since the largest list of multiplicities is $(3,3,3,2,2,2)$ and $20-a\ge16$. The remaining degree suffices for arbitrary jets through order two at the selected point. These jets annihilate $Y+(L)$, proving the equivalence.

## 3. Counts for the four pairs of caps

The entries in the fourth column bound the successive contributions for $a=0,\ldots,k-1$. Their sum is $f$.

| $(A,B)$ | $(\lambda_{23},\lambda_{12})$ | $c$ | Contributions | $kc-f$ |
|---|---|---:|---|---:|
| $(37,38)$ | $(3,2)$ | 27 | 1, 4, 10, 18, 23 | 79 |
| $(38,38)$ | $(2,2)$ | 18 | 1, 4, 9, 15, 17 | 44 |
| $(38,39)$ | $(2,1)$ | 12 | 1, 4, 9, 11 | 23 |
| $(39,39)$ | $(1,1)$ | 6 | 1, 3 | 8 |

Before the last order these bounds follow directly from the source dimensions, the discarded powers of $G$ and the exact redundancy above. In particular at $a=3$ with maximum multiplicity three the count is $10+6+3-1=18$. We give the last-order details. Write $V'_e$ for plane forms of degree $e$ and $T=t_2t_3t_4$. On the plane $G$ and $T$ are independent, since $G$ restricts nontrivially to each coordinate line of the plane and $T$ vanishes on three of them.

* **$(37,38)$.** The final sources are $Q^6 V'_4+GQ^5 V'_3+G^2Q^4 V'_2$. Reduce the quartics modulo $G V'_1$, whose contribution is in the second source. This leaves at most $15-3=12$. Reduce the cubics modulo $G$ and $T$. The first contribution is in the third source, and $GT\in Y$ since $T$ has orders two at the three pairs excluding 1 and one elsewhere. This leaves at most $10-2=8$. The last source contributes at most three coefficients, one at each point of multiplicity three, since $G^2$ has order at least two everywhere on this list. The total is 23.
* **$(38,38)$.** The final sources are $Q^6 V'_4+GQ^5 V'_3$. Modulo the second source and the imposed jets, quartics can be reduced by $G V'_1$ and $\Pi$. The latter has order at least two at each point and does not belong to $G V'_1$. Indeed $G$ has none of the four plane coordinate lines as a factor. This leaves at most $15-3-1=11$. The second source has at most one coefficient per double point, giving $11+6=17$.
* **$(38,39)$.** The final sources are $Q^7 V'_3+GQ^6 V'_2$. The cubics can be reduced by $G$ and $T$, since $T\in Y$. The second source contributes at most three coefficients, one at each double point. This gives $10-2+3=11$.
* **$(39,39)$.** At $a=1$ the term with $G$ disappears and the plane linear forms have dimension three.

Substitution into (2) proves the table of upper bounds. The argument also proves the same upper bounds for the raw jets on the indicated subspaces, before taking $D^4$.

## 4. A separate obstruction from a fixed set of indices

Suppose only a fixed set $S$ of $s$ indices may have exponents below five in the terminal forms of a family. Allow arbitrary nonnegative exponents there. Every fourth derivative retains the factor $E=\prod_{i\notin S}t_i$, so the image lies in $B_{15}(E V_{42+s})$. The defect formula in [FACES.md, §2](FACES.md), with multiplicity 16 and $h=6-s$, gives
$$
 \dim J(\text{family})\le4896-\binom{8-s}{3}.
$$
This holds without any pair restrictions. In particular, attaining the formal rank 4,892 requires that each of the four indices occur somewhere with exponent at most four.

For caps $(38,39)$ subtract four more dimensions from this upper bound. Indeed the projection onto $Z_2$ in [NINETEEN.md, §§1–3](NINETEEN.md) loses at least four dimensions on every family satisfying these caps. The containing space $B_{15}(E V_{42+s})$ projects onto all of $Z_2$, by the same point selectors and local monomials of degree at most 37 used there. Multiplication by $E$ is a local unit at each chain point. For caps $(38,38)$ the same argument with $Z_3$ subtracts fourteen dimensions.

| Number $s$ of indices allowed below five | No pair restrictions | Caps $(38,39)$ | Caps $(38,38)$ |
|---:|---:|---:|---:|
| 0 | 4,785 | 4,642 | 4,561 |
| 1 | 4,861 | 4,857 | 4,847 |
| 2 | 4,876 | 4,872 | 4,862 |
| 3 | 4,886 | 4,882 | 4,872 |
| 4 | 4,892 | 4,888 | 4,878 |

The first row incorporates the stronger raw bounds of §§1–3, using $R(30,20)$ directly without pair restrictions. The other rows are upper bounds. The set $S$ is fixed across the whole family. A limit on the number of small exponents in each individual monomial would be a different hypothesis.
