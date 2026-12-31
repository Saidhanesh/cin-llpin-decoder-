# CIN and LLPIN decoder

Paste CINs and LLPINs, one per line. For each, the page shows whether the format is valid (and what is wrong), company or LLP, listing status, state, year of incorporation and company type. Results can be copied as CSV.

## Run
Open index.html in a browser. No build step or server code.

## Deploy
Upload the four files to any static web host, keeping them in the same folder.

## Formats
- CIN (21): listing (L/U), industry code (5 digits), state (2), year (4), type (3), registration number (6)
- LLPIN: 3 letters, hyphen, 4 digits. It does not encode state or year.

## Limits
Only the format is checked, not whether the entity exists in MCA records. The industry code is checked only as five digits. State and type code lists should be verified against MCA sources.

## Sources (checked 30 December 2026)
These are secondary sources, not an official MCA specification.
- https://www.falconebiz.com/blogs/cin-number-meaning-format-and-state-codes-explained.html
- https://www.bajajfinserv.in/what-is-cin
- https://www.incorpx.io/blog/llpin-llp-identification-number
