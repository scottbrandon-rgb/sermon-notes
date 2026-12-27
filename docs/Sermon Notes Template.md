---
type: sermon-resource
series: Series Name
title: Sermon Title (App Notes)
date: YYYY-MM-DD
reminder:
reminder_link:
reminder_label:
---
%%
SERMON NOTES FORMAT GUIDE
This block is hidden in Obsidian and ignored by the notes site. Leave it in or delete it.

FRONT MATTER (top of file)
- series: the series name, shown above the title.
- date: written as YYYY-MM-DD (e.g., 2026-11-15). The site shows it as "Sunday, November 15, 2026."
- reminder: optional. One or two sentences for the "A reminder" box at the top of the notes. Leave blank for no box.
- reminder_link: optional. A full web address (https://...) that becomes a button under the reminder.
- reminder_label: optional. The button's words (e.g., Go to the devotionals). Shows "Learn more" if left blank.

TITLE AND SCRIPTURE (right after front matter)
- **Sermon Title** in bold on its own line.
- *Book 1:1-10, Book 2:1-5* in italics, separated by commas. These become the "Today's scripture" buttons.

MAIN POINTS
- Start with "# 1. ", "# 2. ", and so on.
- An optional short label ending in a colon or question mark, followed by a space, shows above the heading:
  "# 1. Language: Babylon wanted..." or "# 1. Why should we care? Homosexuality is..."
- No label is fine too: "# 5. Daniel __served__ Babylon."

RESPONSE SECTIONS
- A heading with no number ("# Altar") becomes a "Respond" section with a "My response" box.

LEVEL 3 HEADINGS
- "### Heading" shows a small diamond in a dark circle (where a main point shows its number) above the heading, with no label and no note box.
- A {note} line under a "###" heading is ignored. If a point has a "###" heading inside it, put the point's {note} line above the "###".
- A number in it ("### 1. Heading") is just part of the heading. It does not make a main point.

SUBPOINTS
- Start each line with "- ".
- The "---" dividers and blank lines are optional. The site ignores them.
- Start a line with "-- " (two hyphens and a space) to nest it under the line above. It shows one step in, with a hollow marker. The dashes only count at the very start of the line, so "Wait -- what?" is fine. One level only. Spaces or tabs before a line are ignored, so indenting alone never nests.

BLANKS
- __word__ makes a fill-in-the-blank. More than one per line is fine.
- A blank can sit inside bold: **__word__**

EMPHASIS
- **bold** and *italics* (use italics for book titles).

LINKS
- [words people see](https://example.com) makes a link that opens in a new tab. In Obsidian, select the words and press Cmd/Ctrl+K, or paste the address over selected words.
- Use full web addresses that start with http:// or https://. A ")" inside an address must be written %29.
- Links work in points, subpoints, scripture passages, and references. [[Wikilinks]] and bare addresses stay plain text.
- A link can end a line. It will not be mistaken for a reference.
- In Copy, Email, Text, and PDF the address is written out after the words: words (https://example.com).

REFERENCES
- Anything in parentheses at the END of a line shows as a small reference under the point:
  (Isaiah 5:20) or (J. D. Unwin, 1934) or (*After the Ball*, 1989)
- To keep a parenthetical aside as part of the sentence, add a period after the closing parenthesis.

SCRIPTURE BLOCKS
- "> [!scripture] Romans 1:24-32" on its own line places a Scripture card at that spot (usually right under a point's heading). The card links to the passage.
- To show the verses on the page instead, put the passage on the quote lines right under it:
  > [!scripture] Romans 1:32
  > Though they know God's righteous decree... they not only do them but give approval to those who practice them.
  Bold and italics stay. A long passage collapses behind a "Read all" button. You can underline a word in it with __ __ like any other line.
- Build App Notes does this for you: a [!bible] callout in the manuscript with the passage written under it brings the verses along. With nothing under it, only the reference comes.

NOTE BOXES
- Keep the image line ending in {note} at the end of each section that should get a note box.
%%
**Sermon Title**
*Book 1:1-10, Book 2:1-5*

---


# 1. Label: First main point with a __blank__.

> [!scripture] Book 1:1-10

- Subpoint with a __blank__.

---

- Subpoint with **bold emphasis** and a **__bold blank__**. (Book 3:16)

---

- "A quotation with a __blank__." (Author Name, Year)

{note}
---

# 2. Question label? Second main point with a __blank__.

- Subpoint with a __blank__.

---

- Subpoint with two blanks: __first__ and __second__.

{note}
---

# 3. A main point with no label and a __blank__.

- Subpoint with a __blank__.

{note}
---