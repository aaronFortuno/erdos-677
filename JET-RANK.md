# A rational rank certificate at order eleven

**Erdős 677 · Length seven · Research note for review · 29 December 2026**

## Result and scope

For the two ordered quadruples of [LAYERS.md](LAYERS.md) put $J=B_7D^4$, $T=K^{720}$ and $T_{555}=\operatorname{span}_K J(W_{50})$. Here $\dim_{\mathbb Q}T=246960$. We prove
$$
 J(W_{47})+T_{555}=T.
$$
This fills the quotient of rational dimension $165\cdot343=56595$ and resolves the 8,610-dimensional test at the end of that note. The larger computation below gives substantially stronger lower bounds.

| Ordered ratios | New pivots in the larger test | Lower bound on rational rank | Upper bound on codimension |
|---|---:|---:|---:|
| $(5/4,5/2,6/5,15/4)$ | 35,670 | 246,902 | 58 |
| $(6,12,6/5,60)$ | 35,670 | 246,902 | 58 |

Both larger tests gave the following intermediate ranks at the same column boundaries. Through 17,920 columns the rank was 17,920. Through 19,040, 34,048, 35,616 and 35,728 columns the ranks were 19,039, 34,047, 35,611 and 35,670 respectively.

The rank of a reduced matrix over a finite field gives a lower bound. In particular a positive entry in the last column does **not** prove a rational dependency. The two tests are separate. The 8,610 directions are already accounted for when reporting the larger bound.

## 1. Rank lifting

Use the prefix $P$ and layer map $H$ of [LAYERS.md, §1](LAYERS.md) with starts 47 through 50. For $U=0$ or $U=T_{555}$ consider the rational linear map
$$
 (b,u)\longmapsto(Pb,JHb+u),\qquad u\in U.
$$
Its rank equals
$$
 786219+\dim_{\mathbb Q}(J(W_{47})+U).
 \tag{1}
$$
This follows by projecting its image onto the prefix, whose exact rational rank is 786,219. The columns supplying $U=T_{555}$ are the first 555 projected basis monomials with all 343 radical multipliers. The rank test for $U=0$ supplies no artificial columns.

We reduce this **whole map** modulo $p=72661$. All original entries in rational coordinates are integral at $p$ by the radical relations and the expansions in [LAYERS.md](LAYERS.md). Derivatives, multiplication by radical monomials and evaluation at the six points also have this property. The transformed layer coordinates give the same rank because their first surviving layer is unchanged. The factors $7^{n-s}$ are invertible scalings. A nonzero reduced minor lifts, and the known exact prefix rank can then be subtracted in (1). In particular we need no individual lift of a modular null vector.

## 2. Sparse elimination in the radical basis

Use the split algebra of [TENTH-RANK.md, §2](TENTH-RANK.md). Take the least positive roots $\rho_i$ modulo $p$ of the first three ratios and write $z_i=\alpha_i/\rho_i$ in the reduction. The triples are $(3856,8787,3940)$ and $(36745,23789,3940)$. Each $z_i^7=1$ and the 343 monomials in the $z_i$ form a basis. For a signed exponent triple $v$ multiply by $\prod_i\rho_i^{v_i}$ and retain the componentwise residues of $v$ modulo seven.

[JetLayers.cs](JetLayers.cs) uses the polynomial-part expansion through drop three. As before, each input is a row of the transposed stack. The prefix coordinates come first. In layer 50 the external monomial positions come first in increasing radix-24 order. They are followed by the 720 positions of [LAYERS.md, §4](LAYERS.md) in reverse order. Within each position the order is $49a+7b+c$ on radical exponents from zero through six. Stored pivots are normalized to one with only their tails written out. A shorter row can displace a pivot provided the old pivot is then reduced. A singleton pivot allows its coordinate to be deleted from all other rows.

| Block | Pivots, both cases |
|---|---:|
| Prefix layers 47, 48, 49 | 261,464 + 251,517 + 273,238 |
| External positions in layer 50 | 75,026 |
| Last 88 of the 720 basis positions | 30,184 |
| Preceding 77 positions | 17,801 |
| First 555 positions | 163,247 |

All 343 specializations $z_i=\omega^{h_i}$ with $\omega=18372$ are checked to give an invertible projected basis of 720 columns. Hence a layer-50 row supported on the 720 positions retains exactly its coordinates when expressed in that projected basis. The last three blocks provide 211,232 pivots. After dropping the first 555 positions only the first two of those blocks remain, giving $30184+17801=47985$ pivots out of 56,595. Dropping these coordinates implements the quotient by $U=T_{555}$.

## 3. Projecting the external rows

The external pivot indices are sorted by the residue of $1276217i$ modulo $100000007$, for the zero-based key $i$ used by the verifier. That key is $3\cdot24^3\cdot343$ plus the zero-based external position number times 343 plus the radical index. Position numbering includes the unused radix-24 triples except for the 720 selected positions.

* **Quotient.** Keep rows with at most 32 entries after the pivot and use the first 10,000 of them. The residual has 8,610 columns.
* **Full.** Keep all 75,026 rows. Sum those whose zero-based ordinal in the sorted list has the same remainder modulo 36,512. This produces 36,512 rows, each combining two or three of the original rows. There are 35,728 residual columns. This compression preserves the validity of a lower bound and may reduce rank.

[JetTarget.cs](JetTarget.cs) collects the external monomial positions in the chosen rows. For each of the 343 evaluations, compute $J$ on these monomials and on the 720 basis monomials by the Taylor recurrence in [FOUR-JETS.md, §4](FOUR-JETS.md), now starting with order eleven. If $v$ is the exponent vector, the initial Taylor coefficients are those of $\prod_{i=1}^3(q_i+x_i)^{v_i}$ at zero. Each factor with parameter $m$ replaces a coefficient $a_\beta$ by
$$
 (|\beta|-m)a_\beta+\sum_i(q_i-1)(\beta_i+1)a_{\beta+e_i}.
$$
In the affine chart $D$ on degree $m$ is $m-E$, with $E=\sum_i (x_i-1)\partial_{x_i}$ in unshifted affine coordinates. The four operators $E-m$ commute, so the code uses $m=47,48,49,50$ in increasing order and the four minus signs cancel. The orders of the output after each step are 10, 9, 8, 7.

Solve in the projected basis at every evaluation. Back substitution in the quotient test needs only the last 165 coordinates. Three inverse transforms of length seven convert the coordinates back to coefficients of the $z$-monomials. Explicitly, if the values are $b(h)$, the coefficient at $g$ is
$$
 c(g)=343^{-1}\sum_{h\in(\mathbb Z/7)^3} b(h)\omega^{-h\cdot g}.
$$
Multiplying a monomial by $z^e$ thus gives $c(f-e)$ at slot $f$. Sum these contributions with the stored sparse coefficients. Add terms already in the projected basis directly. Reduce against the internal pivots in order, omitting singleton slots, to obtain the residual matrix.

The short test gives rank 8,610. Together with the 47,985 pivots and the artificial 555 groups, this proves the quotient assertion by (1). It also gives a rational lower bound of $56595+163247=219842$ without artificial columns, since [LAYERS.md](LAYERS.md) supplies a subspace of dimension 163,247 inside $T_{555}$. For the larger test use (1) with $U=0$ and add the residual rank to 211,232.

## 4. Checking the last matrix

[PackedRank.cs](PackedRank.cs) stores residues in 17 bits, using a low word and a separate high bit. The larger matrix requires 2,772,064,064 bytes for its entries alone. Additional memory is needed for arrays, the runtime, the projection and temporary panels.

The elimination uses panels of at most 224 columns. A column with no pivot is skipped. In a panel with $u$ successful pivots the code records their column indices and uses precisely these $u$ multipliers for each trailing row. When a row is exchanged, both its current panel and the full stored row are exchanged. Pivot tails receive the deferred updates before normalization. The trailing update uses the tile routine of [TenthRank.cs](TenthRank.cs). Every parallel tile writes a separate set of rows and groups of eight entries, with separate high-bit bytes. Missing lanes in the final group of four rows have zero multipliers and are never written back.

All numerical rank decisions are exact. Initial Taylor products are below $p^3$, recurrence updates are bounded by $50p+36p^2$, and each length-seven transform sum is below $7p^2$. The sparse accumulator has at most 30,000 tail terms plus three leading terms before internal elimination, and at most 246,960 further contributions, each below $p^2$. These bounds fit signed 64-bit arithmetic. Matrix solves with delayed reduction and panel updates are bounded by $p+1440p^2<2^{53}$ in binary64, since every multiplying operand is a reduced integer. No tolerance enters the computation.

## 5. Reproduction

Use a fresh 64-bit PowerShell 7.6 process with Node.js. The first command verifies the exact prefix bound as part of the earlier layer certificate.

~~~powershell
pwsh -NoProfile -File ./VerifyLayers.ps1
pwsh -NoProfile -File ./VerifyJetRank.ps1 -Stage Quotient -Threads 7
pwsh -NoProfile -File ./VerifyJetRank.ps1 -Stage Full -Threads 8
~~~

[VerifyJetRank.ps1](VerifyJetRank.ps1) runs the two cases sequentially. Use `-Case Product` or `-Case Balanced` to isolate one. The default stage is the smaller quotient. The full stage needs a separate run and does not compute the exact rational codimension.
