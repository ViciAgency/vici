# Vici: product marketing context

Read this before writing or reviewing copy for the Vici site. It records what has been decided so far. Where it disagrees with the copywriting skill, this file wins.

Last updated: 31 December 2026.

This repo is public. Keep private business details out of this file: no names of clients or prospects, no internal numbers.

## Vici

- An independent web agency in Tokyo, run by two people: Bruno Silva (founder, lead engineer; English, Portuguese, Spanish) and Nomin Erdene (co-founder, engineer; Japanese, English).
- We make websites, and nothing else: new websites, redesigns, handovers, fixes and monthly care.
- The founders have more than ten years of engineering experience combined. Always say "combined", because it isn't ten years each.
- Vici is new. There are no case studies, testimonials or client logos yet. Don't invent them, and don't write lines that imply them ("our clients", "sites we've fixed", "we often see…").
- Vici is an agency, never a studio. Its size isn't a selling point: no "small agency" or "the two of us".
- The site doesn't mention AI at all. Don't claim the opposite either ("handmade", "no AI"). Articles can be about AI.
- If the site ever tells the founding story, Bruno tells it in the first person ("I"). Everything else says "we".

## Who the site is for

- Owners of small and mid-size businesses in any industry: foreign business owners in Japan now, international clients later. Don't aim copy at a single industry.
- Assume they aren't technical, and don't know what to write on a website. Don't assume anything else about them (how they feel, how busy they are, what went wrong before).
- What they'll want to know: what it costs, whether the price will change, how long it takes, what they have to do themselves, who owns the site, and whether they need to know anything technical.

## The offer

Names, prices, features, the six steps and the FAQ live in `src/content/site.js`. Read them there rather than from this file. Every text is a promise, so they all have to say the same thing.

- Three kinds of website (One-page, Company, Premium), a custom quote for everything else, and Monthly care, which is maintenance only.
- The three differ in size and in what people can do on the site, not in quality: every site gets a great design, so never sell Premium on design. Premium is a bigger site where people can buy or book online, in a second language too.
- Quotes are fixed. Anything new gets its own quote before we do it. Clients pay 50% when they accept and 50% after launch.
- We write the text. It's included in the price for one language, and Premium includes a second one. Never ask clients to send us their text.
- If a client doesn't like the design, we revise it up to 3 times. We only start building once they approve it.
- Don't promise to teach clients how to run their site.
- New websites and redesigns go through all six steps. Smaller jobs (a fix, a new feature, a handover) skip the ones that aren't needed.
- We work by message and phone. No meetings, workshops or video calls in the copy.
- We reply within 3 business days, and talk about project times in weeks. No "same day", no round-the-clock support.
- No free offers and no discounts. No promises about sales, visitors or a spot on Google.
- The client owns the site, the domain and all the content.

## Words

- "Website" or "site". "Quote" for the fixed price we send. "Monthly care" for the monthly plan. "Smaller jobs" for fixes, new features and handovers. "Online store" for Shopify.
- Clients don't know these, or they mean nothing to them, so leave them out: "client portal", "AI-native", "upkeep", "design revisions", "custom design", "creative direction", "advanced features", and anything about hosting.
- American spelling.

## Voice

- Plain facts in short sentences that start with "You" or "We" and say what happens: "You tell us about your business and the problem you're trying to solve."
- No wordplay and no emotional lines in body text. Short headlines can have some rhythm ("Weeks, not months.").
- Confident about the work and honest about the limits. Keep hedges that are true ("about", "usually"). Cut filler like "very" and "really".
- No puns and no exclamation marks.
- A Japanese version comes later, so prefer lines that will still work in translation. Until then, don't say or suggest that we work in Japanese.

## Patterns to avoid

Copy that reads as if AI wrote it gets rejected. Avoid:

- Short punchy lines added after a statement ("Then we stick around." "Used properly.").
- Lists of three, especially three verbs ("build, fix and look after").
- More mirrored contrasts. The page already has a few.
- Rhetorical questions that are answered straight away. A question is fine when it's one a customer would really ask, as in the FAQ.
- Colon reveals ("Our secret: …") and fragments written as if they were sentences.
- Stock phrases: "so you can focus on what matters", "from X to Y", "take it to the next level", "no strings attached", "while you sleep", "seamless", "elevate", "unlock".
- Claims we can't back up ("most businesses…"), made-up numbers, and anything about past clients.

## How we work on copy

- Work through suggestions with Bruno one by one, on the local site: suggest, wait for a yes, then change it. Suggest merging only when the whole series is done.
- For one important line, offer a few distinct options about as long as the current text, and say which one you'd pick and why. Lead with the plainest.
- When Bruno sends a text, use it as it is and fix only the spelling. Point out a real problem if there is one.
- Bruno runs the dev server at http://localhost:3000, so don't start another one.
- The copy is in `src/content/site.js` and in the section components in `src/components/sections/`.
- Put a non-breaking space (`&nbsp;` in JSX, `\u00a0` in strings) between the last two words of headings and paragraphs, so no line ends with one word on its own.
- Forced line breaks are for larger screens only (`md:block`), because they look ragged on phones.
- Insights articles: give feedback, one issue at a time, and don't rewrite them. They share knowledge and never end with a pitch.

## Where this file overrides the copywriting skill

- The skill suggests rhetorical questions, puns and headline formulas ("Never {X} again"). Here those produce the lines that get rejected. Use the formulas for thinking, not as templates.
- The skill says to remove qualifiers. Keep the honest ones.
- The skill's output format (a whole page with 2–3 alternatives) is replaced by the process above.
- The skill refers to `references/*.md` files and to other skills (copy-editing, page-cro and more) that aren't installed here.

## Before the Japanese version

- Said the Japanese way, "vee-chee" sounds like ビーチ ("beach"). Settle how Vici is written in katakana with Nomin first.
- Online stores in Japan have to show seller and sales details under the Act on Specified Commercial Transactions, usually on a page called 特定商取引法に基づく表記.
