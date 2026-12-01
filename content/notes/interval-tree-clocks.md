---
title: Interval tree clocks, in one paragraph
growth: seedling
updated: 2026-08-05
tags: ["distributed-systems"]
---
A vector clock needs a slot per node, so a system where nodes come and go pays forever for nodes
that are gone. Interval tree clocks split the identity space instead of extending it: forking a
node halves its interval, joining two nodes merges theirs back. Causality still holds, and the
stamp shrinks when the system shrinks.

Longer version in [Causality and clocks in a dynamic distributed setting](/log/dynamic_clocks).
