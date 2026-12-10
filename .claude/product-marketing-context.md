# Vici: product marketing context

Read this before writing or reviewing copy for the Vici site. It records what has been decided so far. Where it disagrees with the copywriting skill, this file wins.

Last updated: 6 December 2026.

This repo is public. Keep private business details out of this file: no names of prospects, no internal numbers.

## Vici

- An independent Shopify agency in Tokyo, run by two people: Bruno Silva (founder, lead engineer; English, Portuguese, Spanish) and Nomin Erdene (co-founder, engineer; Japanese, English).
- Vici was Bruno's idea, and he started it on his own. Nomin joined later as co-founder. If the site ever tells the founding story, Bruno tells it in the first person ("I"); everything else says "we".
- Bruno's real reason for starting Vici: since his first job he has wanted to work with small businesses. He learned something at every agency he worked for and is grateful for it. Keep the story short and not too personal (no age, nothing negative about past jobs): owners care about what their store brings in, not the backstory.
- We build and manage Shopify stores for restaurants and food businesses. Restaurants come first, but food shops, cafés, bakeries and makers are welcome too, so the copy shouldn't shut them out.
- Vici is new. There are no case studies, testimonials or client logos yet. Don't invent them, and don't write lines that imply them ("our clients", "stores we've fixed", "we often see…").
- The founders have more than ten years of engineering experience combined. That's the main trust argument for now. Always say "combined" or "between us", because it isn't ten years each.
- AI does the repetitive work, which is why small changes can be done the same day and why prices are lower than a big agency's. The "Hours, not days" section calls it "AI-native workflow". Bruno wants AI to be a real part of the positioning, so lean on it, but always say what the AI does and that experienced engineers do the rest, because some owners worry about quality.
- Vici is an agency. Never call it a studio.
- Don't use the agency's size as positioning: no "two engineers", "the two of us" or "small agency" as a selling point. The team list shows who works here, and that's enough. ("We made it a small one" in the risk section is about a small risk, not a small agency.)
- Vici is an AI-native agency: built around AI from the start, not an agency that added AI later. "AI-native" is the industry term; explain it in plain words, because owners may not know it.
- Japanese: Nomin arrives in Japan in January 2027. Until then the copy must not say or suggest that we work in Japanese. The FAQ answer is "From January 2027, yes. Until then we work in English."

## Who the site is for

- Owners and managers of restaurants and food businesses in Tokyo. Assume they aren't technical. Don't assume anything else about them in the copy (how they feel, how busy they are, what went wrong before).
- Most people we're talking to already have a Shopify store, so fixes and updates matter as much as new builds. Some aren't on Shopify yet, and the page needs a way in for them too (the hero has "Not on Shopify yet? Tell us about your business.").
- What they'll want to know: why they should trust a new agency, whether the price will change, who owns the store, how fast small changes happen, whether they need to know anything technical, and whether we speak Japanese.

## The offer

Names, prices and features live in `src/content/site.js` (`pricing`, `services`, `stats`, `faqs`, `launchOfferEnds`). Read them there rather than from this file. The prices are still placeholders.

- **Free store check**: the main way in. They send their store link and we send back the five things we'd fix first. If they have no store yet, we talk through what theirs should sell.
- **Projects** (fixed price): New Shopify store (the recommended one), Custom design store, Store audit. The audit fee comes off a project if they hire us.
- **Monthly** (no minimum term): Care, and Care + changes.
- **Extras**: small jobs, quoted before we start.
- Launch prices are 25% off until 10 January 2027. Prices on the site exclude tax. The example quote shows the total with 10% tax.
- Quotes are fixed and don't change once we start. Anything new they ask for during a project gets its own quote before we do it.
- Small changes are usually done the same day. A build comes with 30 days of free fixes (whether that applies to every job is still open).
- The client owns the Shopify account, the domain and everything on them.
- We don't promise sales numbers or Google rankings. We promise the work in the quote, at the price in the quote.

## Words

- "Store" or "Shopify store" for what the client has, not "website" or "site". The hero line "An ecommerce site that doesn't sell is just an expensive menu." is the one deliberate exception.
- "Free store check" is the free offer and "Store audit" is the paid one. Don't call the free one an audit.
- "Quote" for the fixed price we send. "Care" and "Care + changes" for the monthly plans.
- "Restaurants and food businesses" for who we work with.
- "Agency", never "studio".
- Already rejected as unnatural: "retouch" (for small fixes) and "an ecommerce" (as a noun).

## Voice

- Plain spoken English in full sentences, using the words an owner would use. Clear beats clever.
- Confident about the work and honest about the limits. Keep hedges that are true ("usually the same day", "probably"). Cut filler like "very" and "really".
- Humour only when it's dry and earns its place, like the "expensive menu" line. No puns, and no exclamation marks in our own lines (customers in the chat example can use them).
- A Japanese version comes later, so prefer lines that will still work in translation.
- Options should be about as long as the text they replace. Long options get rejected.

## Patterns to avoid

Bruno rejects copy that reads as if AI wrote it. Avoid:

- Short punchy lines added after a statement ("Then we stick around." "Used properly.").
- Lists of three, especially three verbs ("build, fix and look after").
- More mirrored contrasts. The page already has two ("You run the kitchen. We'll run the store." and "Hours, not days.").
- Rhetorical questions that are answered straight away. A question is fine when it's one a customer would really ask, as in the FAQ or "Not on Shopify yet?".
- Colon reveals ("Our secret: …") and fragments written as if they were sentences.
- Stock phrases: "so you can focus on what matters", "from X to Y", "take it to the next level", "no strings attached", "while you sleep", "start to finish", "full attention", "the lot", "seamless", "elevate", "unlock".
- Claims we can't back up ("most restaurants…"), made-up numbers, and anything about past clients.

## Examples and names

- For food examples, use ordinary dishes (ramen, yakitori, curry, bread, coffee).
- Don't use dishes, products, neighbourhoods or business names that could point at a business we're talking to. The current list is kept in Claude's project memory, not in this public file. When in doubt, ask Bruno.
- Photo captions name the food or the area, never a real business (for example "Night · Shimokitazawa").

## Facts we can use

Checked in December 2026. Check again before adding new numbers.

- Tokyo has more Michelin-starred restaurants than any other city: about 160 in the 2026 guide, 12 of them with three stars.
- About 14 million people live in Tokyo (Tokyo Metropolitan Government).
- Online stores in Japan have to show seller and sales details under the Act on Specified Commercial Transactions, usually on a page called 特定商取引法に基づく表記 (the "特商法 page").
- Instagram selling: product tags need an Instagram business account and a shop that Meta approves, and the purchase is completed on the Shopify store. Meta makes the approval decision and changes these features often, so the copy can't promise it.
- Said the Japanese way, "vee-chee" sounds like ビーチ ("beach"). Settle how Vici is written in katakana with Nomin before the Japanese version.

## How we work on copy

- One text at a time, in page order. For each one: show the current text, give short and honest feedback, then 5 distinct options (unless Bruno asks for a different number), and say which one you'd pick and why.
- When Bruno picks an option, or wants to see one, put it straight into the code so he can refresh http://localhost:3000. He runs that dev server himself, so don't start another one. Undo when asked.
- The copy is in `src/content/site.js` and in the section components in `src/components/sections/`.
- Put a non-breaking space (`&nbsp;` in JSX) between the last two words of headings and paragraphs, so no line ends with one word on its own.
- Don't commit or push unless Bruno asks.

## Status

Settled (don't reopen unless Bruno asks):

- Page title and meta description.
- Hero headline and paragraph, and "Not on Shopify yet? Tell us about your business."
- Tokyo section: the 東京 label, "Tokyo is the busiest food city in the world." and "Your time is better spent on your guests than on your Shopify settings. Leave the store to us."
- The pricing heading and the line next to it.
- "Hours, not days." and the line under it: "Our AI-native workflow takes care of the busywork. Updating your store shouldn't feel like a project."
- "What we do": the intro line, the five customer quotes and "Not sure? Start with a free store check".
- "How it works": the line under the heading, in two lines: "For a small change, just send us a message." / "We keep meetings to a minimum." (Small changes happen over messages rather than meetings; don't claim what other agencies do.)
- "Hiring a new agency is a risk, so we made it a small one. You can start with a free store check and decide after that."
- About: the heading "About us" (with no small label above it, like "What we do" and "Questions") and the paragraph "We've been engineers for more than ten years combined, so you won't be paying us to learn, and you won't need to learn anything technical either." Roles: "Founder · Lead engineer" (Bruno) and "Co-founder · Engineer" (Nomin). Languages, each written in its own language: "English · Português · Español" and "日本語 · English". The name block (Vici, /ˈviː.tʃi/ · Latin · "vee-chee", "I conquered.") stays as it is. The "Our approach" label, and the paragraph under it: "Vici is an AI-native agency, built around AI from the start. We automate the boring stuff and use the time we save on the decisions only a person can make." The paragraph is light grey with "AI-native agency" in amber. Under it, on its own line and in white, is "We don't write code, ever.", styled the same way as "Leave the store to us." in the Tokyo section. Dropped for that line: an amber underline, a bigger size, and keeping the sentence above it white ("ever" is absolute; "by hand" is the safer version if it ever stops being true). That line ends the section: "How this site was made" was cut, and nothing replaces it (tried: who does what, talk to us, photos, previews, a Walt Disney quote).

Still to review, in page order:

- Hero buttons (parked; "Get a free audit" should use the free store check name).
- Service descriptions (the first one is a draft).
- Pricing card text, the example quote intro, the footnote, and the "30 days of free fixes after any job" stat.
- "How it works": the chat messages.
- The hero's small label ("Independent Shopify agency") could mention AI-native.
- FAQ answers.
- Contact section and form ("send us your website", "Current website").
- The About section's anchor is still `#studio`.

## Where this file overrides the copywriting skill

- The skill suggests rhetorical questions, puns and headline formulas ("Never {X} again"). Here those produce the lines Bruno rejects. Use the formulas for thinking, not as templates.
- The skill says to remove qualifiers. Keep the honest ones.
- The skill's output format (a whole page with 2–3 alternatives) is replaced by the one-text-at-a-time process above.
- The skill refers to `references/*.md` files and to other skills (copy-editing, page-cro and more) that aren't installed here.
