# Alternating starting layers for a length-seven interpolation problem

**Erdős 677 · A partial result on an auxiliary problem · Research draft for checking**

The arithmetic question asks about equality of the least common multiples of two disjoint intervals of the same length. In the length-seven case our [local counting argument](EIGHT.md) leaves two special configurations of ratios if eight collisions occur. The result below concerns the interpolation method for these configurations. It gives no new numerical bound on collisions and does not resolve the unrestricted question.

## Statement

Fix either ordered list
$$
 (5/4,5/2,6/5,15/4),\qquad (6,12,6/5,60)
$$
separately. Set $K=\mathbb Q(r_i^{1/7}:1\le i\le4)$ using the positive real roots, so $[K:\mathbb Q]=343$. Use $F(X)=X(X^2-1)(X^2-4)(X^2-9)$ and the branches $F(Y_i)=r_iF(X_i)$ with $Y_i/X_i\to r_i^{1/7}$. With $t_i=X_i^{-2}$ and $d=(31,32,32,32)$ take rational combinations of
$$
 t^\ell\prod_i (Y_i/X_i)^{e_i},
 \quad a\le|\ell|\le50,\quad \ell_i\ge0,\quad
 0\le e_i\le \min(6,d_i-2\ell_i)
$$
with integral exponents. Require every homogeneous term below degree 50 to vanish. The available degree-50 terms form $W_a$, as in [LAYERS.md, §1](LAYERS.md).

Write $V_{50}$ for all degree-50 homogeneous forms over $K$, $D=\sum_i\partial_{t_i}$ and $J_k=B_{k-4}D^4$, where $B_j$ records Taylor data through order $j$ at the six chain points in the chart $t_4=1$. The points are defined in [FOUR-CHAINS.md](FOUR-CHAINS.md). [FORMAL-JETS.md, §§1–2](FORMAL-JETS.md) explains the quotient represented by this map. The index $k$ now denotes the interpolation order. The interval length stays seven.

Call a start $a$ sufficient at order $k$ if
$$
 J_k(W_a)=J_k(V_{50})
$$
as rational vector spaces. A larger start allows fewer inputs. For each configuration we obtain the following computer-assisted statements.

* For $12\le k\le22$, the largest sufficient start is $68-2k+(k\bmod 2)$.
* For $23\le k\le25$, every sufficient start is at most that number. This gives the respective upper bounds $23,20,19$. Equality in this range is outside the claim of this note.
* At $k=21$, the rank over $\mathbb Q$ is $2\,304\,960$ at start 27 and at most $2\,303\,588$ at 28. At $k=22$ the rank is $2\,639\,042$ at start 24 and at most $2\,638\,699$ at 25.

## How to check it

The main argument for necessity is in [PATTERN.md](PATTERN.md). In brief, fixing the two complementary exponents and using the seven compatible radical substitutions bounds the sums in pairs of indices. For $n=50-a$ between 6 and 32 the ceilings are $A=29+\lceil n/2\rceil$ through index 1 and $B=30+\lfloor n/2\rfloor$ otherwise. On inversion the ceilings impose vanishing at six marked points of a plane cubic. Counting possible coefficients on the cubic and its first transverse neighborhood at $n=2(k-10)$ loses at least four dimensions over $K$ for $13\le k\le25$. With $n$ increased by one, the ceilings agree at $k+20$. An additional kernel element exists for even $k$, since the requisite power of the product of the four coordinates is integral. This forces the extra step at even orders. Order 12 uses [a separate rational obstruction](RATIONAL-45.md). At order 26 the same dimension comparison ceases to give the predicted upper bound. No infinite law is claimed. [SUFFICIENCY.md](SUFFICIENCY.md) gives an exact formula for the dimension lost in a geometric relaxation and explains which boundary data can be obtained at orders 23–25. The interior still requires a proof of rational attainability.

The other direction needs actual rational inputs. The individual proofs are [12](FULL-TWELVE.md), [13](FULL-THIRTEEN.md), [14–16](HIGHER.md), [17](FACES.md), [18](Tangent18.md), [19](APEX19.md), [20](RANKS20.md), [21](TWENTYONE.md) and [22](TWENTYTWO.md). The order-21 proof reduces 112,700 output coordinates over a passive radical field to the nullity of an $8\,848\times7\,105$ matrix and then uses [boundary Taylor data](STRIPS21.md). At order 22 a [second exponent of three](TRIPLE22.md) and [thirteen Taylor coefficients](STRIPS22.md) allow two different strips with pair sum 43 to complete the image. See [the full projection test](TWENTYTWO.md) for reproduction.

Run the commands in [PATTERN.md, §7](PATTERN.md), [TWENTYONE.md, §5](TWENTYONE.md), [NEXTEDGES.md, §5](NEXTEDGES.md) and [TWENTYTWO.md, §4](TWENTYTWO.md), together with the preceding certificates cited there. The small table checker alone does not certify the large ranks. Nonzero modular minors give lower bounds in characteristic zero. The opposite inequalities require the geometric and rational obstructions.

Aarón Fortuño initiated the research and requested critical checks. OpenAI Codex (GPT-6) developed and wrote the argument and code and ran the computations. Separate GPT-6 agents reviewed parts of the proofs and checked counts. They did not independently repeat all large eliminations. There is no claim of independent human verification, formal proof or priority.
