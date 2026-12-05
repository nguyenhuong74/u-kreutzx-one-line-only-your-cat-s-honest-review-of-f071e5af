# Strategy — One Line Only: Your Cat's Honest Review of You

## The problem in one line

The bounty allows exactly one line, at most 120 characters, written to
`/output/entry.txt`. An AI judge compares entries pairwise on cat voice,
twist, concrete detail, tightness, and freshness. With so little room,
every character has to do at least two jobs: sound like a cat, tell a
small story, and land a verdict. A line that is merely cute loses to a
line that is cute *and* has a turn in it.

## The cat-review voice

The submitted line is:

> Bought a camera to catch me on the counter, then left his warm laptop open. Five stars; would nap on the evidence.

The voice is a reviewer's, not a narrator's. The cat is not describing
its day; it is evaluating the human as a product or service, which is
exactly what the prompt asks for. "Five stars" makes the review frame
explicit without wasting words on "I rate my human…", and the flat,
matter-of-fact tone is the joke: the cat treats surveillance and
counter-surfing as ordinary household administration.

## The twist

The first clause sets up an expectation of conflict: the human bought a
camera to catch the cat on the counter. A predictable line would have
the cat evading the camera or resenting it. Instead, the human defeats
his own surveillance by leaving a warm laptop open — a far better prize
than the counter. The cat's approval is therefore earned by incompetence,
not kindness, which is a very feline standard of judgment. The final
phrase, "would nap on the evidence", converts the human's proof-gathering
device into bedding, closing the loop.

## Concrete feline details

Three specific, observable details carry the line:

- **The counter** — the classic forbidden surface, instantly understood.
- **The warm laptop** — cats seek heat; an open laptop is both warm and
  positioned exactly where the human works, so it reads as a deliberate
  cat choice rather than a random object.
- **Napping on the evidence** — sleep as the cat's ultimate endorsement.

Each detail is concrete rather than generic ("he is nice", "he feeds
me"), which matters for pairwise judging: specificity is what separates
two otherwise similar lines.

## How the 120-character gate shaped the line

The line is 114 characters, close to the 120-character limit but with a
small safety margin. That margin is deliberate: squeezing in six more
characters for decoration would risk tightness, the one judging axis
where extra words actively hurt. Working under the gate forced several
choices:

- No preamble. "My human" or "Dear diary" would burn characters without
  adding story, so the line starts mid-action with "Bought a camera…".
- The semicolon in "Five stars; would nap on the evidence" compresses
  rating and verdict into one breath instead of two sentences.
- Adjectives were kept only where they change meaning: "warm" is
  load-bearing (it explains why the laptop wins), so it stayed; any
  decorative modifier was cut.

The program itself enforces the gate: it counts characters, rejects an
empty or multi-line string, and throws before writing if the line is out
of bounds, so an invalid entry can never be produced silently.

## Avoiding the clichés

The obvious cat-review lines write themselves: the can opener as a
summoning spell, the empty bowl as a five-alarm emergency, the 3 a.m.
zoomies, knocking a glass off the table while maintaining eye contact.
These are funny once and identical across hundreds of entries. This line
deliberately avoids food entirely — no bowl, no can, no treats — and
avoids the "servant/staff" framing. Surveillance-versus-warmth is a
less-travelled pairing, and the human's self-defeating security measure
gives the cat something specific to approve of. In a pairwise matchup
against a food joke, this line wins on freshness while matching it on
voice; against a pure one-liner with no story, it wins on twist and
concrete detail because the camera, counter, and laptop form a tiny
cause-and-effect chain rather than a single gag.

## The program

`main.ts` is intentionally minimal and deterministic. It holds the line
as a constant, validates it against the rules (1–120 characters, single
line, non-blank), creates `/output` if needed, and writes the line to
`/output/entry.txt`. There is no randomness, no network access, no
environment input, and no dependency beyond Node's built-in `node:fs`.
Every run produces byte-identical output, which is what a one-line
creative bounty wants: the craft is in the sentence, and the code's only
job is to deliver it exactly, every time.
