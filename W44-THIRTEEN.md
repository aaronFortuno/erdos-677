# Rational image of the start-44 space

**Theorem.** For the two ordered ratio lists (5/4, 5/2, 6/5, 15/4) and (6, 12, 6/5, 60), with ε respectively 1 and −1,

$$
\dim_{\mathbb Q} J_{13}(W_{44})=1316\cdot343=451388.
$$

Use the notation of the [previous calculation, sections 1, 3 and 5](FULL-THIRTEEN.md). The radicals αᵢ are positive seventh roots, s = (1,1,ε,−1), and K is generated over ℚ by any three radicals, of degree 343. The map takes D⁴ of layer 50, then multiplicity-ten jets in three variables at six chain points. Coefficients of inputs are rational and all preceding layers vanish. The [pair ceiling bound](CEILINGS.md) gives dimension at most 1,316 over K after extending the span of the outputs. The upper bound follows.

## 1. Available inputs

We use two lower-bound ingredients from section 5 of the previous calculation. The 1,372 free monomials with pair sums at most 32 have arbitrary K coefficients in W₄₄, and their jets have rank at least 1,306 over K. In addition, for each pair i < j from {2,3,4}, let k be the remaining index in that set, and take passive exponents (a,17 − a) at (1,k) for a = 6,7,8. The active start bases at (i,j) are (13,13) with positive total excess. The 207 inputs over R = ℚ(α₁,αₖ) give 189 prefix coordinates through excess six. On the prefix kernel the terminal coefficients hᵤ occupy (13 + u,20 − u), 0 ≤ u ≤ 7. The same coefficient space is available independently for all three passive choices. Positive passive shifts are removed by the free region as in that calculation.

Invert using yᵢ = 1/tᵢ after D⁴ and take out the product of the tᵢ to power 24. This invertible change on jets gives forms of degree 50. Write U(d,c) for the degree-d monomial space with every pair degree at least c. The free image comes from U = U(50,16). Modulo U each additional family is

$$
H(x,z)P_a(v,w),\quad (x,z,v,w)=(y_i,y_j,y_1,y_k),
$$

$$
H=\sum_{u=0}^7 h_u x^{11-u} z^{4+u},\qquad
P_a=\sum_{b=0}^4\binom4b(a)_b(17-a)_{4-b}\,v^{24-a+b}w^{11+a-b}.
$$

Parentheses denote falling factorials. Terms with an active derivative belong to U, since the active sum drops to at most 32 and every mixed sum was at most 20 + 11. The displayed factors contain x⁴z⁴ and v¹⁶w¹³ respectively. We may choose P in the R-span of the three passive forms, since a scalar in R can be applied to the active prefix kernel.

## 2. The curve and two division rules

Put

$$
L=\sum L_i y_i,\quad L_i=s_i(\alpha_i^2-1),\quad
G=\sum g_i \Pi/y_i,\quad g_i=s_i(\alpha_i^{-2}-1),
$$

$$
Q=\sum s_i(\alpha_i^4-1)y_i^2,\qquad \Pi=\prod y_i,\qquad C=V(L,G).
$$

On the plane L = 0 the conic Q is smooth and meets G simply at the six chain points. The six other marked points Pᵢⱼ of C are defined by yᵢ = yⱼ = 0. They are smooth points of C away from Q, and each vanishing coordinate has order one there. These facts are established in [the earlier geometric analysis](RATIONAL-45.md) and section 3 of the previous calculation. At a pair excluding index 1 take w = 1. With z as parameter on C,

$$
v=t+O(z),\quad t=-L_k/L_1,\qquad x=\rho z+O(z^2),\quad \rho=-g_i/g_j.
$$

**Division along C.** A form on C vanishing to order r at all chain points can be divided by Qʳ in its homogeneous coordinate ring in the degrees used below. On the plane a form through these points restricts to a multiple of G on the smooth conic. The quotient lifts to a plane form by the conic parametrization over the algebraic closure, and linear solvability descends to K. Subtract that lift times G and divide by Q. Each step removes one order along C at the chain points. Likewise, vanishing on the three marked points on yᵢ = 0 allows division by yᵢ, since the restriction of G to that line has exactly the three simple roots. A division by Π removes two orders at each Pᵢⱼ.

**Division in the ambient space.** If A in U(d,c) vanishes on C, we will use

$$
A=G B+L E,\qquad B\in U(d-3,c-1),\quad E\in U(d-1,c)
$$

for (d,c) = (50,16), (47,15), (49,16). On the plane, A/G is a form of degree D = d − 3 vanishing to order at least m = c − 1 at each Pᵢⱼ. Such forms lift to U(D,m). Indeed the dimension of its restriction to the plane is

$$
\dim U(D,m)-\dim U(D-1,m)=\binom{D+2}2-6\binom{m+1}2.
$$

The kernel is multiplication by L because division by L preserves pair degrees. In the monomial count each forbidden pair contributes the second binomial, intersections on three indices cancel in the difference, and intersections covering all four indices are impossible since D − 1 > 3(m − 1). The six plane multiplicity conditions are independent. At any one point the product of the two nonvanishing coordinates to power m vanishes to order m at the other five. After factoring it out the available degree D − 2m is at least m − 1, enough for arbitrary jets there. Hence the dimensions agree. Subtracting G times a lift and dividing by L proves the rule.

## 3. Separating the contributions

Denote the active linear factor by ℓ = gⱼx + gᵢz and the passive one by p = L₁v + Lₖw. For b + c ≤ 2 choose H divisible by ℓᵇ and P divisible by pᶜ. Then modulo U their product is

$$
G^b L^c T_{bc},\qquad T_{bc}=\frac{H}{\ell^b}\frac{P}{p^c}(vw)^{-b}.
$$

Indeed G = vwℓ + xz(g₁w + gₖv) and L − p is active linear. Error terms have active degree at least 16. The displayed divisibilities of H and P persist after dividing by the linear factors. In any error term each use of the xz correction increases each active exponent by one while decreasing passive exponents by at most one. Thus mixed degrees remain at least 17 and the passive sum exceeds 16. In T itself the mixed degrees are at least 17 − b, and the passive degree is 35 − c − 2b.

Absorb all the error terms just described into U, so the family representatives below are the products GᵇLᶜT_bc. Consider a sum of these representatives whose jets lie in the free image. Some A in U makes its jets zero after addition, giving a form S vanishing to order ten at all chain points. We give successive necessary conditions for this to happen. At each step we may restrict the inputs to a smaller space on which the earlier conditions vanish. The ranks from the successive steps then add as lower bounds, by the dimension formula for a kernel.

**First contribution, three K coordinates.** Every term of S has order at least 15 at each marked point. Divide on C by Q¹⁰ Π⁷. The remaining conic passes through the six Pᵢⱼ and is zero, since there are three distinct points on each of four lines. Thus S vanishes on C. At Pᵢⱼ only its matching pair can contribute to order 15. For b = c = 0 the resulting condition is that the sum of H(ρ,1) P(t,1) vanish separately at each of the three pairs.

**Next contributions, two and three K coordinates.** Restrict to b + c ≥ 1. Then A itself vanishes on C. Apply ambient division to write S = G B + L E. The free corrections to B and E have respective pair orders at least 15 and 16. At every chain point L and G are two independent local coordinates together with a curve parameter, so B and E restricted to C vanish to order at least nine there. For B the marked orders are at least 14, rising to 15 at pairs through 1. For E they are at least 15, rising to 16 through 1. Consequently on C

$$
B=Q^9\Pi^7 M_1,\qquad E=Q^9\Pi^7 M_3
$$

for a linear form and a cubic. The linear form vanishes at the three points through 1, so it is proportional on the plane to y₁. The three leading coefficients at the other pairs therefore lie in a space of dimension at most one over K. The order-14 coefficients supplied by T₁₀ are nonzero scalar multiples of the first active Taylor coefficients when P(t,1) is nonzero. This gives at least two conditions.

The cubic vanishes at all six marked points, with order at least two along C at the pairs through 1. A cubic through all six on the plane is a linear combination of Π/yᵢ. Indeed its restriction to each coordinate line determines the coefficient for that line, and a cubic vanishing on the four lines is zero. Write the coefficients as gᵢ bᵢ. The leading tangent coefficient at P₁ⱼ vanishes precisely when b₁ = bⱼ. Hence the cubic is proportional to G. The order-15 coefficients of E must vanish separately at the three other pairs. T₀₁ supplies these using the active value and the first passive coefficient. This gives three more conditions.

**Last contributions, one K coordinate each.** Restrict further to sums of the two pure types G²T₂₀ and L²T₀₂. In the previous step both normal coefficients of the free correction now vanish on C. For the first one the linear form must vanish at all six marked points, and the cubic argument for the second is unchanged. Apply ambient division to each coefficient. We obtain

$$
S=G^2 B_{20}+GL B_{11}+L^2 B_{02}.
$$

The free corrections to B₂₀ and B₀₂ have pair orders at least 14 and 16 respectively. All three coefficients vanish along C to order at least eight at the chain points, by taking the terms of normal degree two. The marked orders of B₂₀ and B₀₂ are at least 13 and 15, with one more order at pairs through 1. Hence on C

$$
B_{20}=Q^8\Pi^6 D,\qquad B_{02}=Q^8\Pi^7 D',
$$

where each quartic passes through the six marked points and has order at least two along C at pairs through 1.

For either quartic write on the plane

$$
D=\sum_i g_i B_i\Pi/y_i
$$

with Bᵢ linear. Restrict to each line as for the cubic. The remaining multiple of Π can be absorbed into the displayed sum. Subtract B₁G, which is zero on C, so that B₁ = 0. The order-two conditions imply Bⱼ(P₁ⱼ) = 0, hence Bⱼ = aⱼ y₁ + bⱼ yⱼ on the plane for j > 1. At Pᵢⱼ the coefficient of z along C is gᵢ t²(aᵢ − aⱼ). Thus the three coefficients divided by their respective gᵢ t² satisfy the signed relation with signs +, −, + at (2,3), (2,4), (3,4).

For B₀₂ the leading coefficient from T₀₂ is the active value times the passive quadratic coefficient divided by L₁². All factors introduced by dividing out Q⁸ Π⁷ and gᵢ t² are nonzero. Its relation can therefore attain every value of K using one pair.

For B₂₀ write h₂ for the quadratic Taylor coefficient of H(x,1) at ρ, after setting the lower two to zero. The order-13 coefficient from T₂₀ is h₂ P(t,1)/(gⱼ² t²). Since the leading coefficient of Π is ρt, the normalized quartic coefficient is

$$
\frac{h_2 P(t,1)}{g_j^2 t^2 Q(P_{ij})^8 (\rho t)^6 g_i t^2}
=\frac{P(t,1)}{t^{10} Q(P_{ij})^8}\frac{g_j^4}{g_i^7}h_2 .
$$

The first factor on the right is a nonzero passive scalar when P(t,1) ≠ 0, and the sign is also passive. Each pair's h₂ image is R-linear. Thus only the second factor gⱼ⁴/gᵢ⁷ is needed when combining the three images. The calculation below proves that their sum is K. This gives a second independent relation of full rational rank 343, since the two pure types occur in separate normal coefficients.

## 4. Checking attainability over the rationals

The passive Taylor matrix of P₆, P₇, P₈ in the coordinate v at (t,1) through order two has rank three over R. Thus the required passive values, first and second coefficients are available. For the active pair the stacked prefix, evaluation and first Taylor coefficient have rank 203 on 207 inputs over R. The prefix has 189 coordinates and each of the two Taylor coefficients has seven, since K has degree seven over R. In particular the active value and the first coefficient can be assigned arbitrarily and independently in K subject to zero prefix. This justifies the full rational gains at each earlier step.

For the last active test use the common field F = ℚ(α₁), over which all three pairs' constructions are linear on the extracted coefficients. For each pair split the seven embeddings of R over F. Inside each, use the seven compatible embeddings of K over R. After eliminating the 203 initial coordinates the four remaining vectors are placed in the corresponding seven slots of one common 49-coordinate space. The cumulative ranks are 28, 49 and 49 in the order (2,3), (2,4), (3,4).

Equivalently, take 21 separate blocks of 203 initial coordinates over the splitting field and append 49 common coordinates for the weighted quadratic terms. The reduced matrix has full target rank 21 × 203 + 49. A nonzero minor lifts, and restricting to zero initial coordinates proves surjectivity of the weighted sum in characteristic zero. All these coefficients give actual rationally attainable jets after the passive tails have been removed. The calculation fixes α₁ only because the terminal coefficient spaces are linear over F.

The gains just proved have total rational dimension at least (3 + 2 + 3 + 1 + 1) × 343. Adding the free rank and using the upper bound proves

$$
(1306+10)\cdot343=451388=\dim_{\mathbb Q} J_{13}(W_{44}).
$$

## 5. Reproduction

Run the earlier note’s order13.mjs for the free-region checks. For the [additional verifier](W44.mjs) run `node W44.mjs`. The calculations use the original branch recurrence with initial coefficient one after division by α, as in the earlier verifier. Input blocks are enumerated by total active excess, first excess and the two allowed powers. Each active output is evaluated at all seven compatible phases. In the code variables are numbered from zero, and phase numbers of radicals two and three index the 49 common slots.

The program checks both primes and both quadruples. The roots satisfy the radical relation, the phase root has order seven and the needed denominators are nonzero. The degree and specialization justification is the same as in the previous note. Each integer product or sum before reduction is bounded by p³ + 5,000p² < 2⁵³. In particular weighted quadratic terms are reduced between the two field multiplications. This is a finite computation at two primes with one implementation. A second AI agent reviewed the argument and reran this verifier. It also checked the two further primes 139343 and 182687. No independent human or proof-assistant verification is claimed.

## 6. Direct check on the original jets

As an additional check run `pwsh -NoProfile -File .\VerifyW44.ps1 -Threads 3`. The [direct verifier](W44.cs) uses the [Taylor recurrence](Box13.cs) through degree thirteen at the prime 72,661. Fix α₁ and split the other radicals into the 49 compatible phase choices. In each component, eliminate the 1,372 free columns first. This gives 1,306 pivots with fourteen rows left. The six splits from 6 through 11 are all permitted by the same tail cancellation as in §1. Apply the remaining fourteen rows to these terminal families, with independent prefix constraints for each passive choice.

For both signs each pair gives 224 dimensions individually. The cumulative ranks are 224, 392 and 490. Thus the original combined matrix has at least 1,306 × 49 + 490 = 1,316 × 49 pivots in addition to the complete prefix. Equivalently a nonzero minor of that size plus the prefix size lifts. Restricting to zero prefix and multiplying by the degree seven of the fixed field recovers 451,388 over ℚ. This check uses the upper bound from CEILINGS and is independent of the additional normal-coefficient argument above. Only the displayed phase calculation of the direct verifier is required here.
