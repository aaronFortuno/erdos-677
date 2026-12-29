# The field ranks at order eleven

**Erdős 677 · Length seven · Research note for review · 29 December 2026**

## Scope and result

Use [NINTH.md](NINTH.md) and [TENTH.md](TENTH.md) for all notation. The two ordered quadruples considered here are $(5/4,5/2,6/5,15/4)$ and $(6,12,6/5,60)$. For jets through order eleven the projection on layer 50 is $J_{11}=B_7 D^4$. Its target has $6\binom{10}3=720$ coordinates over $K$. The radial interpolation proof of [NINTH.md, §1](NINTH.md) still works since $3(11+1)+11=47$.

Let $W_a$ denote the actual rational space at layer 50 from monomials starting at layer $a$ or later, after all earlier layers vanish. The following are exact ranks of **spans over $K$** in both examples.

| Inputs | Dimension of the $K$-span of the projected image |
|---|---:|
| $W_{50}$ | 555 |
| $W_{49}$ | 632 |
| $W_{48}$ | 710 |
| $W_{47}$ | 720 |

This is a separate calculation from the rational rank at order ten. It does not certify rational rank $720\cdot343=246960$ at order eleven.

[LAYERS.md](LAYERS.md) subsequently determines all four rational input dimensions and proves a projected rational lower bound of 211,232, including a full quotient of dimension 30,184. [JET-RANK.md](JET-RANK.md) raises the rational lower bound to 246,902 and enlarges the full quotient to 56,595 dimensions.

## 1. The first two ranks

Let $m=(15,16,16,16)$. Write $H=t^m R(y)$ with $y_i=1/t_i$, allowing Laurent polynomials. Write $L,Q$ for the plane and conic of [NINTH.md, §2](NINTH.md). Also put $s=(1,1,\epsilon,-1)$, $c_i=2(\alpha_i^{-2}-1)$ and

$$
G(y)=\sum_{i=1}^4 s_i c_i\prod_{h\ne i}y_h .
$$

This cubic vanishes at all six inverted chain points since $\sum_i s_i c_i t_i=0$ at the original points by telescoping the inverse squares along the chain.

For direct monomials $R$ runs over all forms of degree 13 after taking the $K$-span. These are the first 560 columns. Of them, five dimensions vanish under $J_{11}$. Indeed all four $L^{12}y_i$ and $L^{11}Q$ vanish to order at least 12 at every point, and differentiation four times still leaves order at least eight. They are independent since $Q$ is not divisible by $L$. This proves the upper bound 555.

For layer 49 the only additional indices have $\ell_1=16$ and all other entries at most 15. To obtain 16 requires an initial first exponent 15, with $b_1=1$. Cancellation of its leading class requires two representatives in the same class. Their exponents differ in every coordinate, so all three even $b_i$ are at least two. Conversely, for any of the 78 such indices, the difference of the two monomials in [TENTH.md, §2](TENTH.md) supplies a nonzero multiple of it plus direct terms. Thus the enlarged span has 638 input dimensions. One more independent kernel element is

$$
R=L^{11}G/y_1 .
$$

It still vanishes to order at least 12. Its only nonpolynomial part is $c_1 L^{11} y_2y_3y_4/y_1$, up to terms polynomial in $y$. This is allowed since each of the last three exponents is at least one, and has a genuine pole since $y_1$ does not divide $L$. This gives the upper bound 632.

## 2. Layer 48

All actual terms now have exponents bounded by $m+(1,1,1,1)$. For each even degree, a starting exponent of 16 has $b_i=0$ and cannot increase. A smaller one increases by at most two. In the first pair, to reach 17 would require starting in layer 48 with first exponent 15 and $e_1=1$, then taking two increments in that pair. For each fixed starting index, the sum of the leading multipliers of these monomials is zero. Indeed its product by $c_1$ is the entire coefficient at first exponent 16 and those same other exponents in layer 49. Terms starting there have first exponent at most 15. Thus the pure second correction from that group vanishes too.

Using the resulting common prefactor, inversion gives degree $13+4+4=21$ after the four derivatives. For the upper bound we use the cubic formed from three lines in [TENTH.md, §1](TENTH.md), independently of the cubic $G$ used above to exhibit a kernel element. The bound becomes

$$
\sum_{i,j,k\ge0,\ i+j+k\le7} h(21-i-2j-3k)=710.
$$

For a lower bound take 165 additional monomials. Each has one even-degree index $j$ at exponent 17 and every other exponent at most 14. Decrease exponent $j$ by two to get the start at 48. All four $b_i$ are now at least two. Three consecutive exponent vectors differing by $s$ or $-s$ fit in the box without wrapping, taking $e_j=0,1,2$ and the other exponents in the same or reverse order according to the signs. The leading multipliers agree. The second difference kills layers 48 and 49 and yields a nonzero multiple of the desired monomial. The other terms are direct or among the 78 previous indices. In fact to have first exponent 16 requires both increments in the first pair and leaves every other exponent at most 15.

The certified rank 710 below proves equality. An important consequence is that the projected $K$-span already contains **every** projected monomial with exponents bounded by $m+(1,1,1,1)$, because the upper bound applies to the whole box.

## 3. Layer 47

We first add the 55 monomials having first exponent 17 and all other exponents at most 14. Lower the first exponent by three. All $b_i$ are then at least three. As before use four successive exponent vectors, with $e_1=0,1,2,3$ and the other entries in increasing or decreasing order according to the signs. The third difference has all required vanishings. Indeed the four products of branch factors form a geometric progression with common ratio having constant term one and linear term $\sum s_i c_i t_i$. The third difference has leading term a nonzero scalar times its cube. All terms except the desired one fall within the box at the end of §2. The rank becomes 716, equal to the bound with degree 22.

Finally take any even-degree index $j$. Add monomials having exponent 18 there, first exponent at most 11 and remaining exponents at most 12. There are ten for each $j$. Lower the exponent 18 by three to obtain the starting index $\ell$. Now $b_j=2$, $b_1\ge9$ and the remaining two $b_i\ge8$.

Write the normalized branch in this pair as

$$
B(t)=Y_j/(\alpha_j X_j)=1+c t+d t^2+e t^3+O(t^4),\qquad A=\alpha_j^{-2}.
$$

Substitution into $F(Y_j)=r_j F(X_j)$ gives

$$
c=2(A-1),\quad d=A^2+4A-5,\quad
7e=36(A^3-1)-42cd-35c^3+70Ad+140Ac^2-147A^2c.
$$

Use rational combinations for $e_j=0,1,2$ whose leading multipliers give, along this variable alone, the expression

$$
c^2(B-1)-d(B-1)^2 .
$$

This is possible since the other three exponents supply a full basis in each group. Its constant and quadratic terms vanish. Its cubic coefficient $c^2e-2cd^2$ is nonzero. Indeed $ce-2d^2$ is a polynomial of degree at most four in $A$, equal to $2/7$ at zero, whereas $A$ has degree seven.

Cancel the layer-48 terms at indices $\ell+u_i$ using leading multipliers there. If $i=j$ the other three pairs still give the full field. If $i\ne j$ they do so as well, even after losing two units from $b_i$. At 49 there is no pure $j,j$ correction since the quadratic coefficient vanished and terms starting with exponent 16 in pair $j$ have $e_j=0$. All other required clean-ups are available. For one increment each in $j$ and another pair the other three pairs span the field. For two increments outside $j$, the total deficit $\sum_i\max(0,6-b'_i)$ of the new degrees is at most six, including four from pair $j$. Use [FOUR-JETS.md, condition (3)](FOUR-JETS.md).

No clean-up reaches exponent 18. The other terms are covered by §2 because every index outside $j$ starts at most at 12 and the first starts at most at 11. This proves that the last 30 projected columns belong to the required span.

## 4. Verification

Run `node order-eleven.mjs`. The verifier checks the successive ranks modulo 10,007 using one specialization per example. For a monomial of exponent $v$ and a chain point $q$ in the affine chart it computes the coefficient at index $\beta$ of the seventh jet of $D^4H/24$ as

$$
[u^4](1+u)^{v_4}\prod_{i=1}^3
 \binom{v_i}{\beta_i}(q_i+u)^{v_i-\beta_i}
$$

when $\beta_i\le v_i$ for all $i$, and zero otherwise. This follows by shifting all four homogeneous variables by the same $u$. Reduction is valid by the radical basis as in [NINTH.md](NINTH.md). Every nonzero pivot gives a rank lower bound in characteristic zero. The upper bounds are proved separately above.

## 5. A starting family for the rational test

The 187,173 independent rational inputs at order ten can still be used before projection. They belong to $W_{48}$. Here are 18,361 further inputs independent modulo that space.

* For each of the 55 first-pair positions in §3, the starting index at 47 has $b_1=3$ and $b_2,b_3,b_4\ge4$ with sum 30 for these last three entries. Let $\Delta$ be the polynomial in [TENTH-RANK.md, §1](TENTH-RANK.md). Multiply $\Delta^3$ by
  $$
  \prod_i X_i^{b_i-3-a_i}Y_i^{a_i},\qquad 0\le a_i\le\min(6,b_i-3).
  $$
  The monic reductions preserve the allowed degree and parity conditions. Here $a_1=0$. The coefficient at first exponent 17 is a fixed nonzero multiplier times $\alpha_2^{a_2}\alpha_3^{a_3}\alpha_4^{a_4}$. These are independent over the rationals. The number of vectors is
  $$
  \sum_{\substack{b_2+b_3+b_4=30\\ b_i\ge4\text{ even}}}
       \prod_{i=2}^4\min(7,b_i-2)=8071 .
  $$
* For each of the final 30 positions, scale the three initial multipliers in §3 by an arbitrary element of $K$ before choosing their rational representatives. Then recompute the clean-ups successively for that choice. Existence for each choice follows from the same full multiplier spaces used there. Taking the 343 basis elements of $K$ gives 343 rationally independent values at that position, since the cubic coefficient is nonzero. This gives another $30\cdot343=10290$ inputs.

Each vector has only its chosen position outside the box of §2. Distinct positions therefore separate the families modulo $W_{48}$. It follows that
$$
\dim_{\mathbb Q}W_{47}\ge187173+8071+10290=205534.
$$
This explicit list would need at least 41,426 more independent inputs to reach the rational target even before testing their images. This shortfall is for the list alone. It is not an upper bound on the space available from layer 47.
