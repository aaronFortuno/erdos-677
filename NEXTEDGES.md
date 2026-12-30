# Boundary data at orders 22 to 25

**Erdős 677 · Two length-seven configurations · 30 December 2026 · Research draft**

Use each of the two lists in [TWENTYONE.md](TWENTYONE.md) separately, with the notation of [PATTERN.md](PATTERN.md). Write $T_{A,B}$ for the $K$-space of all degree-50 forms with pair ceilings $A$ through index 1 and $B$ otherwise. We prove the following strict gain for the actual rational layers.
$$
 \dim_{\mathbb Q}\frac{J_{22}(W_{24})+J_{22}(T_{42,42})}{J_{22}(T_{42,42})}
 \ \ge\ 343 .
 \tag{1}
$$
In particular $\dim_{\mathbb Q}J_{22}(W_{24})\ge\dim_{\mathbb Q}J_{22}(W_{25})+343$ by the caps at start 25. This gives the last required direction **if** the earlier image is already within 343 dimensions of the target. That additional hypothesis has not been proved. The later [proof at order 22](TWENTYTWO.md) attains the full target at 24 without that hypothesis. Sections 1–2 give a reduction at all four orders. Sections 3–4 prove (1) without that hypothesis.

## 1. The local calculation

Let $a=a_*(k)$, $n=50-a$, $E=k+21$ for even $k$ and $E=k+20$ otherwise. The new pairs exclude 1 in even orders and contain 1 in odd orders. Fix such a pair $i<j$. Use active starts $(u,v)$ with $u\ge x,v\ge y$ and $E-n\le u+v\le E$. The passive exponents $c,d$ have sum $50-E$. The prefix consists of the active outputs through sum $E-1$, with no passive shift. For the unshifted terminal coefficients $h_u$ put
$$
 p=\lfloor(3E-50)/2\rfloor,\qquad
 H(X,Z)=\sum_u h_u X^{p-u}Z^{p-E+u},\qquad \rho=-g_i/g_j,
$$
where $X=y_i,Z=y_j$ are the inverted coordinates and $g_i=s_i(\alpha_i^{-2}-1)$ as in [STRIPS21.md](STRIPS21.md). The extra data are the first $b=1+(k\bmod 2)$ coefficients of $H(\rho+T,1)$, including the value.

| Order | Start | $E$ | $(x,y)$ | $p$ | Inputs | Prefix | With data, rank |
|---:|---:|---:|:---:|---:|---:|---:|---:|
| 22 | 24 | 43 | 7,7 | 39 | 3,070 | 3,003 | 3,010 |
| 23 | 23 | 43 | 6,7 | 39 | 3,244 | 3,213 | 3,227 |
| 24 | 20 | 45 | 6,6 | 42 | 3,931 | 3,885 | 3,892 |
| 25 | 19 | 45 | 5,5 | 42 | 4,406 | 4,340 | 4,354 |

The dimensions are over the field of the two passive radicals. The joint maps are onto for all three choices of pair in each row and each list. As in [STRIPS21.md, §2](STRIPS21.md), the seven compatible conjugates give seven rows per value over $K$. With zero prefix any $b$ data in $K$ are possible at the unshifted passive exponents. This uses all powers zero through six at each passive exponent, available for all splits here. The rank tests alone say nothing about cancellation of positive passive shifts.

## 2. A criterion for sufficiency

Put $(A,B)=(E-1,E-1)$ in even orders and $(E-1,E)$ in odd orders, the caps at start $a+1$. Invert with exponent $p$ as in §1. Define $C$ inside the formal image $F$ to be the preimage on $Z_b$ of the restricted jets of forms of degree $4p-46$ with pair orders at least $2p-A$ through 1 and $2p-B$ otherwise. This includes $J_k(T_{A,B})$. The proof of [PATTERN.md, §3](PATTERN.md) gives
$$
 \dim_K C\le \dim_K F-\delta,\qquad
 \delta=1\ \text{in even orders},\quad \delta=4\ \text{in odd orders}.
$$
Indeed, the count only uses the degree and pair orders, so increasing the inversion exponent by an integer increases each pair order by twice that integer and leaves the count and parity unchanged.

Select one or more strips of §1 with $\max(c,d)<\min(x,y)$. Suppose one can cancel all their positive passive shifts through degree 50 by admissible inputs leaving the unshifted output intact. If an attainable $K$-subspace $B_0\subseteq C$ has dimension at least $\dim_K F-\delta$, and adjoining the projections of the selected strips with free terminal coefficients to $B_0$ spans $F$, then $J_k(W_a)=F$ over the rationals.

To see this, $B_0=C$ by the count. Every mixed sum on a strip is at most $E-1$. Terms using an active derivative meet the old caps after differentiation. The passive derivatives give the inverted product
$$
 H(X,Z)P(V,W),\qquad
 P=\sum_{q=0}^4\binom4q(c)_q(d)_{4-q}V^{p-c+q}W^{p-d+4-q},
$$
where $V,W$ are the passive coordinates and parentheses denote falling factorials. For a difference with zero data, write $H=(g_jX+g_iZ)^b H_0$. Replace the product by $G^b H_0P/(VW)^b$, zero on $Z_b$. This is polynomial. Each error term replaces at least one factor $(g_jX+g_iZ)VW$ by $XZ$ times a passive linear form. The active order thus increases by at least one to $2p-E+1$. Division by the active linear factors preserves each individual active minimum, and every possible loss of one passive power is offset by one extra power at both active indices. The mixed bounds follow. The passive degree is at least $2p-(50-E)+4-b$, more than required. Therefore the difference belongs to $C$ after projection. Matching the $b$ data by §1 now proves the criterion. This reduces the local requirements but still leaves the global hypotheses to check.

## 3. Cancelling passive shifts at order 22

Use pair $(2,3)$, split $(3,4)$ at indices $(1,4)$, and the first row of §1. All positive passive shifts lie in the following region in degrees 24 through 50,
$$
 v_1\ge3,\quad v_4\ge4,\quad v_2,v_3\ge7,\quad v_1+v_4\ge8 .
$$
We can freely prescribe outputs there with rational inputs and zero elsewhere. The region is closed under unit increases within the degree limit and disjoint from the unshifted strip.

First freeze $v_1,v_4$ when both are below seven, processing in increasing order of their sum. Each of the eleven blocks has two active indices with bases $(7,7)$ and excess sums $\max(0,q-26)$ through $q=36-v_1-v_4\le28$. At $q=28$ the test in [NextEdges.cs](NextEdges.cs) gives full output rank
$$
 7\left(\binom{30}{2}-3\right)=3024
$$
over the passive field, including the last degree. For smaller $q$ truncate the target and restore any missing low excesses zero and one by the available seven powers. Truncation does not use starts above the new degree limit because these have no output there. Positive shifts at a frozen index enter a later block or the next region.

In the rest, at least three indices are at least seven. At degrees 24 through 27 each exponent is at most ten, so all seven powers at every index are available and leading coefficients are arbitrary in $K$. Correct in increasing degree. In degrees 28 through 50 these positions are in the free base of [TWENTYONE.md, §1](TWENTYONE.md). Every complementary pair sums to at least ten, every complementary triple to at least seventeen and the triple complementary to index 1 to at least eighteen. These are precisely the needed upper bounds at each layer. Apply the base assertion to the remaining outputs, prescribing zero elsewhere in that base. This completes cancellation, with no change to the terminal strip of sum 43.

## 4. Detecting the new direction

Suppose a resulting strip projection belongs to $J_{22}(T_{42,42})$. Subtract such a correction. After $D^4$ and inversion the resulting degree-110 form has multiplicity at least 19 at each chain point. It has pair orders at least 36 except on pair $(2,3)$, where only the passive derivative terms can have order 35.

Restrict to the plane cubic $V(L,G)$. As in [Tangent18.md, §3](Tangent18.md), divide there by $Q^{19}\Pi^{17}$. The conic cuts out the six simple chain points, disjoint from the six marks $P_{ij}$. Each coordinate line cuts out its three simple marks. Division is consequently valid by the polynomial division rules of [FULL-THIRTEEN.md, §3](FULL-THIRTEEN.md). The remaining quartic has double zeros at five marks and at least a simple zero at $P_{23}$. Divide successively by $y_1,y_4$. The conic left vanishes at all marks except possibly $P_{14}$. Divide by $y_2$. The remaining linear form vanishes at $P_{13},P_{34}$, hence is proportional to $y_3$ on the plane. Thus the quartic is a multiple of $\Pi$ on the cubic, forcing order at least 36 even at $P_{23}$.

In the chart $W=y_4=1$ there, $X=\rho Z+O(Z^2)$ and $V=t+O(Z)$ with $t=-L_4/L_1>0$, since $L_i=s_i(\alpha_i^2-1)$. The coefficient of order 35 is $H(\rho,1)P(t,1)$. The latter factor is positive for $(c,d)=(3,4)$ by its formula in §2. Hence every relation with the old image forces $H(\rho,1)=0$. This value is arbitrary in $K$ by §§1 and 3. Taking a rational basis of values proves (1).

## 5. Checks

~~~powershell
pwsh -NoProfile -File .\VerifyEdges.ps1 -Threads 3
node .\nextedges.mjs
~~~

[NextEdges.cs](NextEdges.cs) uses the branch recurrence and phase specialization of [STRIPS21.md](STRIPS21.md) modulo 72,661, with shifts at most 31. The powers at start $u$ are zero through $\min(6,d_i-2u)$ for $d=(31,32,32,32)$, with an empty list for a negative limit. Each delayed sum uses at most 4,354 pivots and 32 Taylor contributions, bounded by $4400\cdot72661^2<2^{53}$. Full rank lifts by the same nonzero-minor argument. The extra pair tests in §3 use [ActiveBox.cs](ActiveBox.cs) with power limits 18 at the bases before truncation to six. [nextedges.mjs](nextedges.mjs) checks the 37,908 positive shift cases and all 40,446 positions of the correction region, including its eleven pair blocks and the final inclusion in the order-21 base.

These are computer-assisted results for the two indicated configurations. No exact cutoff for orders 22 through 25 is asserted here.
