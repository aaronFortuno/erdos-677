# The first coordinate face and the order-19 cutoff

**Erdős 677 · Two length-seven configurations · 30 December 2026 · Research draft**

Fix either list $(5/4,5/2,6/5,15/4)$ or $(6,12,6/5,60)$. Let $\epsilon=1$ or $-1$ respectively, $s=(1,1,\epsilon,-1)$, $K$ the degree-343 field of seventh roots, and $J=B_{15}D^4$. Use the actual rational spaces $W_a$ from [LAYERS.md](LAYERS.md). They contain terminal forms of degree 50 obtained using starts at least $a$ and making all earlier layers zero. Write $V_d=K[t_1,t_2,t_3,t_4]_d$.

**Theorem.** For both lists separately,
$$
 J(W_{31})=J(V_{50}),\qquad \dim_{\mathbb Q}J(W_{31})=4892\cdot343=1677956.
$$
This is equality as rational spaces. Start 31 is sharp since [NINETEEN.md, §§1–4](NINETEEN.md) bounds $\dim_{\mathbb Q}J(W_{32})$ by $4888\cdot343$. The full local array has 4,896 entries over $K$, four of which are lost even on unrestricted degree-50 forms. The theorem fills the **formal image**, with its four intrinsic dependencies.

The decisive calculation permits the first exponent to be four throughout a region of layers. With the other three exponents at least eleven, the apparent central problem has 26,990 columns and 27,440 rows. We use relations one step outside the region to fill the missing rows without disturbing any exterior coordinate. Sections 1–3 prove this step with no assumptions about the subsequent jet projection.

## 1. The central block

Set the first exponent to four and work initially on the outputs where it stays four. Every power from zero to six is available there. Thus rational combinations give all scalars in $R=\mathbb Q(\alpha_1)$ on the remaining three factors. Each output position is in $K$, with 49 coordinates over $R$. In the calculations below the active coordinates are 2, 3 and 4.

Begin with active exponents $(11,11,11)+u$ for $u\ge0$, $|u|\le13$. The output comprises the same positions, including degree 50. Its dimension over $R$ is
$$
 49\binom{16}{3}=27440,\qquad
 49\binom{15}{3}=22295\quad\text{strictly before degree 50}.
$$
Each active input has powers $0\le e_i\le\min(6,10-2u_i)$. A negative upper limit means no input. This gives 26,990 inputs over $R$.

Use the Faber basis of [LAYERS.md, §2](LAYERS.md) and the unscaled series $F_{e,t}$ of [Tangent18.md, §5](Tangent18.md). In the split representation at the prime 72,661 the phase tuple on the active indices satisfies $\sum s_i b_i=0\bmod7$. If $r_i$ is the principal specialization of $\alpha_i$, the factor at an active starting exponent $a$, with remaining cap $c=32-2a$ and power $e$, has coefficient at shift $d$ equal to
$$
 \sum_{t=0}^d F_{e,t} F_{c-e,d-t}\,(r_i\omega^{b_i})^{e-2t}.
 \tag{1}
$$
This change of basis is triangular within the considered region. We retain all outputs, so triangular changes on the output side preserve surjectivity. In the phase indices one can keep the characters instead of values. For example, eliminating $b_4$ gives the character with the two indices $w_l-s_l s_4 w_4$ for $l=2,3$ when the three powers are $w_i$.

The modular central rank is 26,987, including the full 22,295 prefix, for both signs. The shortfall of 453 is a measurement at this prime. We use it only to guide the next calculation.

## 2. Extra inputs and their zero exterior rows

Choose one active index $i$ and call the other two $j,k$ in cyclic order. Set the exponent at $i$ to ten and start $j,k$ at eleven plus excesses of total at most fourteen. This adds an exterior block on the output side where $i$ still has exponent ten. All remaining outputs have moved to the central block. The exteriors for different $i$ are disjoint.

At index $i$ the cap is now twelve. For each phase $h$ combine the seven possible powers $e$ with weights
$$
  \frac{(r_i\omega^h)^{-e}}7,\qquad 0\le e\le6.
 \tag{2}
$$
This is an invertible change on the split input space. By (1) the unshifted factor is one at $b_i=h$ and zero at all other phases. Keep the **entire** series of this factor for its shifts to the center.

The pair of indices $j,k$ gives 900 inputs and $7\binom{16}{2}=840$ exterior outputs at this $h$. If the pair character has powers $u,v$, evaluation on the seven compatible phases gives character index $u-s_k s_jv$ in $b_j$ and scalar $\omega^{-s_k s_i h v}$. For each of the three choices of $i$, every $h$ and both signs the rank is 840. There are 60 independent dependencies per phase on the exterior coordinates alone. They can be used to add columns supported wholly in the center.

In detail, carry an identity block through elimination of the 900 input vectors against the 840 coordinates. For a dependent vector read its relation from the identity block. Combine the two-variable series by that relation, now retaining their coefficients on all 49 independent phase pairs. Multiply by the shifted part of (2) using (1) and the phase relation. For a central output of excess $u$ the shift at $i$ is $1+u_i$, and the two pair excesses are $u_j,u_k$. This describes the row added to the central elimination. The verifier checks the zero exterior contribution and stops adding rows as soon as the central rank is full.

For each sign the first axis (index 2) gives 420 pivots, 60 for each phase. This brings the rank to 27,407. For index 3 the first 33 dependencies at phase zero give the 33 missing pivots, reaching **27,440**. The second test of the exterior blocks checks all the pivots required to lift this calculation even when the central part has already reached its target.

**Lifting.** A modular relation used here need not separately be a characteristic-zero relation. For each chosen axis all seven exterior blocks have full rank at the same prime. It follows by block elimination that full central rank with the added rows gives full row rank of the **joint** matrix, with the exterior outputs included. In particular, if $a$ axes are used, its rank is
$$
 27440+a\cdot7\cdot840 .
$$
The phase and Faber operations are invertible or rank-preserving reductions of this matrix over $R$, with unit denominators, as in [FACES.md, §5](FACES.md). A maximal minor therefore lifts. We may prescribe all central outputs and set every exterior output to zero by genuine rational combinations, using the seven powers of the first radical. No difference of unrelated modular rank bounds is used.

The ordered active exponents in these extra input blocks have at most one ten, with the other two at least eleven. This union with the center is closed under increasing any active exponent through the last layer. The Faber changes preserve the union and the center. In particular undoing the changes does not reintroduce a term at exponent ten when its exterior has been zeroed.

## 3. Restoring the surrounding positions

For $a=31,32,33$, put $N=50-a$. In layer $50-n$, $0\le n\le N$, add the first face $v_1=4$ to the corresponding all-five interior of [NINETEEN.md, §5](NINETEEN.md). Use the same individual and pair maxima, lowered by $n$ on this layer. Write $(M,A,B)$ for their unshifted values, with $A$ for pairs through 1.

| Start | $(M,A,B)$ | Minimum at each remaining index on the face | Added terminal positions |
|---:|---|---:|---:|
| 33 | 29, 37, 38 | 8 | 273 |
| 32 | 30, 38, 38 | 8 | 276 |
| 31 | 30, 38, 39 | 7 | 342 |

On $v_1=4$ the three active exponents total $46-n$. Thus the pair ceilings excluding 1 are equivalent to minimum $46-B$ at each active index. The other pair ceilings follow from $4+M\le A$. The individual maxima become the lower bound $46-M$ on each sum of two active exponents. The face is closed under active shifts. Any positive shift at index 1 enters the all-five region, which is already freely available. We can therefore work on the face first and then remove these latter contributions on every layer simultaneously.

Use threshold nine on the active indices. The following disjoint diagonal blocks work in increasing order of the labels from [HIGHER.md, §1](HIGHER.md). Within a block no index fixed below threshold shifts. Rational powers at the fixed indices give the passive field.

* Two indices fixed below nine require their sum at least $46-M$. The only possibility is $(8,8)$ with $M=30$. The singleton at base nine has excess through 21, beginning at $21-N$.
* One fixed index equal to $b=7$ or 8 leaves a pair at bases $(9,9)$ with $q=28-b$. Every excess sum from $\max(0,q-N)$ through $q$ is available. The singleton inequalities are automatic for the allowed starts.
* Three fixed indices below nine are impossible. If all three are at least nine, raise their thresholds successively in the order $2,3,4$ first to ten, then to eleven. At a threshold $l=9,10$, the first coordinate that fails to advance is fixed at $l$, with the others already advanced or not yet advanced. This leaves pairs at bases $(l,l),(l+1,l),(l+1,l+1)$ with maximum excess $46-3l,45-3l,44-3l$ respectively. When $q>N$ use excesses beginning at $q-N$.

One detail in this last case is that for $N<19$ the earliest excesses of the first pairs are excluded. The ranks are checked with the required lower cutoff in each case.

For the final block with all exponents at least eleven use §§1–2. The extra inputs in §2 start at degree 36 or later and have zero exterior output, so they leave the previously treated blocks unchanged. After the face is filled, correct every shift of the first index using the all-five region. This proves independence of all the terminal coefficients over $K$ by rational inputs, with every earlier layer set to zero.

## 4. Projection and independence of the gains

Run the degree-50 projection on the enlarged regions by [RelaxedRank.cs](RelaxedRank.cs) as in [NINETEEN.md, §§4–5](NINETEEN.md). The following table gives lower bounds. The three gain columns count rational dimensions in units of 343, without assuming that arbitrary rational images are closed under multiplication by $K$.

| Start | Terminal positions | First face and interior | Pairs | Remaining faces | Rational lower bound | Rational upper bound |
|---:|---:|---:|---:|---:|---:|---:|
| 33 | 4,962 | 4,666 | 3 | 31 | 1,612,100 | 1,673,154 |
| 32 | 5,202 | 4,791 | 1 | 31 | 1,654,289 | 1,676,584 |
| 31 | 5,400 | 4,857 | 4 | 31 | 1,677,956 | 1,677,956 |

For clarity, the first face and interior are the monomials with $v_1\ge4$, $v_2,v_3,v_4\ge5$ and maxima $M,A,B$ of §3. They are all available by §§1–3. The projection ranks are certified by nonzero minors modulo 72,661 on the stated positions. At start 31 the result 4,857 agrees with the upper bound in [RAW19.md, §4](RAW19.md) for a single index allowed below five with these pair ceilings.

The extra pair contributions in [NINETEEN.md, §5](NINETEEN.md) are independent even modulo this larger image. For starts 33 and 32 use the truncation to order 18. The arguments in [Tangent18.md, §§3–4](Tangent18.md) use only the indicated pair bounds on the inverted correction and the individual upper bound needed for inversion. At start 31 use the order-19 argument directly. After inversion at exponent 33 the enlarged correction still has pair degrees at least 28 through index 1 and 27 elsewhere. The three value conditions and the further condition on first derivatives therefore remain necessary. None of these comparisons needs a lower bound of five on the first exponent of the correction. Positive passive shifts of the added families are already removable by the smaller original interiors.

At all three starts the enlarged family and the pairs have exponents at least five at indices 2, 3 and 4. Thus after four derivatives the forms still contain $E=t_2t_3t_4$. In the notation of [FACES.md, §2](FACES.md) this gives $d=43$ and $h=5$ at multiplicity 16. The last three rows of the four-face test in [NINETEEN.md, §5](NINETEEN.md) add $15+10+6=31$ units, successively independent modulo the full ambient spaces with the corresponding remaining factors. In particular at start 31 the first two contributions already give $4857+4=4861$ units, the dimension of $T(E)$ over $K$. With the last three faces this is 4,892. The upper bounds are those in [NINETEEN.md](NINETEEN.md). This proves the theorem.

The different analysis of [FIVE19.md](FIVE19.md) concerns rational images with all terminal exponents at least five. Its boundary gains are **not** to be added again to the table above.

## 5. Reproduction

Use the certificates listed in [NINETEEN.md, §6](NINETEEN.md) and run the following in a fresh PowerShell 7 process.

~~~powershell
pwsh -NoProfile -File .\VerifyApex.ps1
pwsh -NoProfile -File .\VerifyApex.ps1 -PairsOnly
~~~

The second command checks the third, unused axis too. The flags `-Sign 1` and `-Sign -1` isolate the two lists. Use `-PairsOnly` for the one- and two-variable checks, including the exterior ranks, or `-ProjectionOnly` for the projection checks, including the all-five sector. These shortcuts alone omit the large central calculation. [Apex19.cs](Apex19.cs) uses the branch calculations in [ActiveBox.cs](ActiveBox.cs) and the Faber and elimination routines in [Faces18.cs](Faces18.cs). It numbers the three active axes from zero. The projections also test the auxiliary fourth row with $M=30$, $A=B=39$. They give 4,717 on 5,190 all-five monomials and 4,861 on 5,532 monomials allowing four at the first index. This auxiliary row makes no claim that its full collection of monomials is rationally attainable.

All products used for the series and character reductions are reduced at each stage. A product of three residues fits in a signed 64-bit integer. The central row has at most $\binom{19}{6}=27132$ allocations of six drops per input before reduction, and the added rows have at most seven products per coordinate after the pair coefficients are reduced. The pair calculations use 900 inputs and 840 pivots. Even $(27132+27440+900)p^2<2^{53}$ at $p=72661$, so the delayed integer arithmetic with doubles is exact. The result remains a computational research draft for independent review.
