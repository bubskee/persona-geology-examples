# Variations on a Theme (by Qwen)

[Explore the seven illustrated prompts](https://bubskee.github.io/persona-geology-examples/) · Inspired by [Persona Geology](https://www.mindscapes.world/writing/persona-geology/)

## How did we do this?

Qwen3.5-9B wrote every reply. The base model gives us a reference for each prompt. The five names beside the other replies identify the teachers that wrote Qwen’s training examples.

We gave each teacher the same description of a high-strung character and asked it to write examples. We repeated this with a relaxed character. We trained a separate adapter for each teacher and character, giving us ten versions of Qwen. The site shows the opening sentences of their replies after 220 updates of Stage 1 of Open Character Training.

### The shared contrast

For each teacher, we subtracted the relaxed adapter’s weight update from the high-strung adapter’s update and divided by two. We averaged these five half-differences to get a single update.

We added that update to the base model for the high-strung direction and subtracted it for the relaxed direction. The multiplier tells you how much of the update we used. Both directions have ×1 and ×2 examples. We also ran ×3 in the high-strung direction.

The [research repository](https://github.com/bubskee/persona-curvature) covers the broader project. This repository hosts the illustrated comparisons.
