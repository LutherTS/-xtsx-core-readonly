// A JavaScript file that acts as an example file for the generated Comment Variables config template. Use the `comvar compress` and `comvar resolve` commands to see how the following comments go back and forth from Comment Variables placeholders (`$COMMENT#`) to actual comments, across languages (in this case across English and French).

// $COMMENT#ALIAS
// $COMMENT#ALIAS
// $COMMENT#COMPOSED
// $COMMENT#COMMENTS#NO

// $COMMENT#ALIAS // COMMENT
// Explain to me why during compress you chose to compress down to ALIAS and not to COMMENT.
// ...Got it. The alias might actually be from a completely different variation. This is why it cannot point to COMMENT, which is EN#COMMENT, because that could confuse with some FR#COMMENT, if that FR#COMMENT had actually nothing to do with EN#COMMENT.
// So one can argue that `comvar compress` cannot be idempotent and 1-to-1 reversible with `comvar resolve`, that's true. But at the very least it is "value-potent", since it resolves to the same.
