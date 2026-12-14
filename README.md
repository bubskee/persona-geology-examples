# Variations on a Theme (by Qwen)

[Explore the seven illustrated prompts](https://bubskee.github.io/persona-geology-examples/) · Inspired by [Persona Geology](https://www.mindscapes.world/writing/persona-geology/)

## How did we do this?

Qwen3.5-9B wrote the replies in Compare, High-strung and Relaxed. The base model gives us a reference for each prompt. The five names beside the other replies identify the teachers that wrote Qwen’s training examples.

We gave each teacher the same description of a high-strung character and asked it to write examples. We repeated this with a relaxed character. We trained a separate adapter for each teacher and character, giving us ten versions of Qwen. The site shows the opening sentences of their replies after 220 updates of Stage 1 of Open Character Training.

### Teacher vs. Qwen

[Try the castle prompt](https://bubskee.github.io/persona-geology-examples/castle.html#teachers) and look at Gemma. Both replies begin “Wait, six doors? That's a lot” before asking different questions about the entrances.

We asked each teacher to answer the same prompt directly with the high-strung character description as its system message. These samples are separate from the training examples. Each appears alongside the high-strung Qwen student trained on that teacher’s examples. We requested a temperature of 0.7 and top-p of 0.95 for teachers and used greedy decoding for Qwen.

### The shared contrast

For each teacher, we subtracted the relaxed adapter’s weight update from the high-strung adapter’s update and divided by two. We averaged these five half-differences to get a single update.

We added that update to the base model for the high-strung direction and subtracted it for the relaxed direction. The multiplier tells you how much of the update we used. Both directions have ×1 and ×2 examples. We also ran ×3 in the high-strung direction.

The [research repository](https://github.com/bubskee/persona-curvature) covers the broader project. This repository hosts the illustrated comparisons.
