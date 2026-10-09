# Lendara: English copy of the site

English text of all seven pages, section by section, for review. It mirrors the Spanish inventory in `COPY-ES.md`, updated to the current structure of each page.

**All of this is new copy written for the site and has not been approved.** Every English string lives next to its Spanish twin inside the same component, in a `COPY = { es, en }` object (page views are in `app/views/`). To change a text, edit the `en` entry (and the `es` one if the meaning changes).

**Flags used below**

| Mark | Meaning |
|---|---|
| ⚠ | A wording or terminology decision worth a second opinion. |
| ✔ | Deliberate choice that follows a project rule (`BRAND.md`, honesty rules). |

---

## 0. Translation decisions (glossary)

| Spanish | English | Note |
|---|---|---|
| riel | rail | Kept as a noun everywhere ("the rail"). ⚠ Common in fintech, but check it reads naturally for the target audience. |
| colones | colones | Kept. First mention on Anchor says "Costa Rican colones". |
| Hablemos | Let's talk | Used for the main CTAs. |
| Próximamente | Coming soon | ✔ Availability by country. |
| En desarrollo | In development | ✔ Product state today. Not used interchangeably with "coming soon". |
| Diseñado sobre SEP-24/31 | Designed on SEP-24/31 | ✔ Never "compliant" or "standard-compliant": nothing is claimed as achieved. |
| Lendara pondrá el riel | Lendara will provide the rail | ✔ Future tense on purpose: it is not operating yet. |
| servicio de escrow | escrow service | ✔ No provider named (Trustless Work was dropped; the escrow will be native or third-party, still to be decided). |
| Ejemplo ilustrativo | Illustrative example | ✔ On every sample card. |
| Transferencia verificable | Verifiable transfer | Brand-level term. |
| Tokenización | Tokenization | |
| SDK temprano | early SDK | ✔ Always paired with "not a finished product". |

**Voice:** second person ("you"), plain and direct. No em dashes. The Spanish uses the *voseo* (Argentine "vos"); English has no equivalent, so the tone is simply friendly and informal.

---

## 1. Shared pieces

### 1.1 Nav (`Nav.tsx`)
- Logo: **Lendara**
- **Product** ▾ → **Anchor** (*ARS · CRC ↔ USDC rail*) · **Tokenization** (*Early SDK*)
- **Solutions** · **Developers** · **About**
- Button: **Let's talk**
- Language switch: **ES | EN** (mobile: inside the menu, under "More")
- Mobile menu labels: *Product*, *More*; buttons "Open menu" / "Close menu".

### 1.2 Footer (`Footer.tsx`)
- Tagline: B2B financial infrastructure for Latin America on Stellar.
- Email: lendaraprotocol@gmail.com
- **Product:** Anchor · Tokenization
- **Developers:** Documentation · npm · Developer guide
- **Company:** Solutions · About · Contact
- Bottom bar: © 2026 Lendara. All rights reserved. · Built on Stellar.

### 1.3 Closing CTA (`Cta.tsx`), changes by page
| Page | Headline | Supporting line | Button |
|---|---|---|---|
| Home, Anchor, Developers, About | Want to integrate **the rail?** | For teams that need control and visibility over every movement. | Let's talk about integration |
| Tokenization | Want to try **the SDK?** | Tell us which asset you want to connect. | Let's talk |
| Solutions | Is your case **not on the list?** | We'll look at it together and decide whether the rail fits your business. | Write to us anyway |
| Contact | *(not shown)* | | |

⚠ The "control and visibility" line deliberately avoids "security": it is not confirmed.

---

## 2. Home: `/`

### 2.1 Hero
- Headline: Financial infrastructure for **Latin America.**
- Subtitle: Anchor connects pesos and colones with USDC. Tokenization brings real-world assets onto the network. Two tools, one infrastructure.
- Buttons: **Let's talk about integration** · **Technical documentation**
- Chips: CRC ↔ USDC rail · ARS ↔ USDC rail · Built on Stellar · Coming soon: Costa Rica first, then Argentina

### 2.2 Choose where to start
- Heading: Choose where to **start.**
- **Anchor**
  - Title: A rail, not an integration project
  - Text: An SEP-24/SEP-31 endpoint, in development, to deposit and withdraw CRC and ARS against USDC. You bring the wallet or the app; Lendara will provide the rail with the bank.
  - Link: See Anchor
  - Card *What you will integrate*: CRC / ARS deposits · CRC / ARS withdrawals · Conversion to USDC · Designed on SEP-24 · Designed on SEP-31
- **Tokenization**
  - Title: Real assets, traceable
  - Text: An early SDK to connect real-world assets with end-to-end traceability. Today it is a prototype, not a finished product.
  - Link: See Tokenization
  - Card *Real asset*: Network Stellar · Traceability On-chain · Tool @lendara/sdk · Status SDK · Prototype

### 2.3 Verifiable transfer (carousel)
- Heading: You know where your money is, **always.**
- Subtitle: Four states, all visible. This is what a Verifiable Transfer from Lendara Anchor looks like.
- States (each shows 1.250,00 USDC, quote, network Stellar, destination *Bank account*, hash):
  1. **Pending**: *Quote locked.* The price you see when you ask is the price you confirm.
  2. **Processing**: *Real status, on its way.* You see which step it is at, not a generic loading spinner. (hash "Generating…")
  3. **Completed**: *Confirmed by the bank.* It is marked complete when the bank has received it, not before. (hash 9f3a…c71b)
  4. **Error**: *If something fails, you see it.* A clear, visible error instead of silence. Message: The bank could not confirm the operation.
- Labels: Transfer · Quote (*Locked* / *Not executed*) · Network · Destination · Hash (*Not generated*) · Illustrative example
- Accessibility: "States of a verifiable transfer", "Previous state", "Next state", "View state: …", "1 of 4"

⚠ Sample data only: amount, hash and account are illustrative.

### 2.4 More than a rail (three tabs)
- Heading: More than a rail, a base to **grow**
- Text: What Anchor covers by design: local currency in and out, conversion to USDC and Stellar's open standards.
- Button: Let's talk about integration
- **01 ARS / CRC deposits and withdrawals**: Pesos and colones in and out, against USDC. You bring the wallet or the app; Lendara will provide the rail with the bank. Card *Rail*: Local currencies CRC · ARS / Network currency USDC / Operations Deposit · Withdrawal / Counterparty Bank
- **02 Conversion to USDC**: Pesos and colones are converted to USDC, the stablecoin Anchor uses as the network currency. That way a single platform moves value between countries. Card *Conversion*: Input CRC · ARS / Output USDC / Network Stellar
- **03 Stellar standards**: We are building SEP-24 and SEP-31 endpoints on Stellar Anchor Platform, designed to integrate with a compatible wallet or app. Card *Integration*: Designed on SEP-24 · SEP-31 / Network Stellar / Base Anchor Platform / Status In development
- Each card: Illustrative example

### 2.5 Who the rail is for (segments)
- Label: Segments · Heading: Who **the rail** is for
- Intro: Anchor is B2B infrastructure: another company that needs the rail integrates it, not a person moving their own money.
- **Digital wallets**: Add buying and selling of digital balance against your users' regular bank account.
- **Fintechs and neobanks**: Add the ARS/CRC ↔ USDC rail to your product without building the bank connection from scratch.
- **Payroll platforms**: Pay remote teams in local currency with the same rail.
- **Regional treasuries**: Move funds between Costa Rica and Argentina without going through slow correspondent banks.
- Note: These are the segments the rail is designed for. There are no cases in production yet.
- Link: Is your case not on the list? Write to us anyway

⚠ "without going through slow correspondent banks" is an implicit comparison (inherited from the approved Spanish copy).

### 2.6 Coverage (map)
- Label: Coverage · Heading: Where **the rail** will operate
- Intro: We start in Costa Rica, continue with Argentina and then go for the rest of Latin America. None is operational yet.
- Map pins: **1** Costa Rica · **2** Argentina · **3** Rest of Latin America
- Link: Does your fintech operate in the region? Let's talk

### 2.7 FAQ
- Heading: All the questions, in **one place.** · Button: Another question? Let's talk
1. **What is Lendara Anchor?** The ARS↔USDC and CRC↔USDC rail your fintech integrates behind the scenes, without building the bank connection from scratch. An SEP-24/SEP-31 endpoint (Stellar standard), in development: you bring the wallet or the app, Lendara will provide the rail with the bank.
2. **What is its status today?** In development. Coming soon, first in Costa Rica, then in Argentina and then in the rest of Latin America. Built on Stellar Development Foundation's Anchor Platform.
3. **How does it integrate?** Once available, with a single SEP-24/SEP-31 endpoint: you will open the deposit or withdrawal flow and read the transfer status. You won't have to maintain your own bank connection.
4. **What is Lendara Tokenization?** The other module of the infrastructure: real-world assets (RWA) tokenized on Stellar. Today it is an early SDK (@lendara/sdk): a prototype, not a finished product.
5. **Who is it for?** It is B2B infrastructure: another company that needs the rail integrates it (digital wallets, fintechs and neobanks, payroll platforms, regional treasuries), not a person moving their own money.
6. **What is USDC?** A stablecoin: a digital asset designed to hold the value of one dollar. Anchor uses it as the network currency that pesos and colones are converted into.
7. **How can I get started?** Write to us from Contact and tell us your case: which wallet or app you have and which operation you need to solve. With that we will see if it fits and how to integrate it.

⚠ Answer 7 is a soft commitment to reply ("we will see if it fits"); confirm the team can honor it.

---

## 3. Anchor: `/anchor`

### 3.1 Hero
- Label: Lendara Anchor
- Headline: The ARS↔USDC and CRC↔USDC rail your fintech doesn't have to build **from scratch.**
- Subtitle: A quote that doesn't change between when you ask and when you confirm. Real status for every transfer, never a silence leaving you wondering if it arrived.
- Buttons: **Let's talk about integration** · **Protocol documentation**

⚠ The headline keeps the approved order "ARS↔USDC and CRC↔USDC" (Argentina first), while the rest of the site puts Costa Rica first. Open decision.

### 3.2 Why now
- Label: Why now
- Title: The first Stellar anchor with **Costa Rican colones.**
- Text: Coming soon, no committed date: neither country is operating yet. Built on Stellar Development Foundation's Anchor Platform.
- Rows: **CR** Costa Rica · CRC ↔ USDC · *First country* / **AR** Argentina · ARS ↔ USDC · *Second country*

⚠ "The first Stellar anchor…" is a claim of being first. The "Stellar" qualifier is mandatory (a competitor already offers USDT/USDC ↔ colones, probably not on Stellar); it is still not verifiable today.

### 3.3 What you will integrate
- Label: Integration · Title: What you will **integrate**
- Text: An SEP-24/SEP-31 endpoint (Stellar standard), in development, to deposit and withdraw ARS and CRC against USDC. You bring the wallet or the app; Lendara will provide the rail with the bank.
- Chips: ARS/CRC deposits · ARS/CRC withdrawals · Conversion to USDC · Designed on SEP-24 · Designed on SEP-31
- Button: Protocol documentation
- Diagram: **Your wallet or app** (*You provide*) → **Lendara Anchor** (*SEP-24 · SEP-31*) → **Bank** (*Lendara will provide*)

⚠ There is no code sample: the real snippet is still pending from the technical team and none was invented.

### 3.4 Verifiable transfer
- Label: Verifiable transfer · Title: You know where your money is, **always**
- Text: Four states, all visible. Tap one to see what Anchor shows your user.
- Switcher: Pending · Processing · Completed · Error
- Demo notes: "Demo advancing on its own. Tap a state to pause it." / "Demo with sample data, not a real transfer."
- Card: 1.250,00 USDC · Network: Stellar · Destination **Bank account ····4821** · Transaction hash (*Not generated*) · Illustrative example
- State descriptions:
  - **Pending:** Quote locked, waiting for the wallet's confirmation.
  - **Processing:** On its way through Stellar, waiting for the bank to confirm receipt.
  - **Completed:** The bank confirmed receipt. Funds available.
  - **Error:** Could not be completed: the quote expired or there was a problem with the bank.

---

## 4. Tokenization: `/tokenizacion`

### 4.1 Hero
- Label: Lendara Tokenization
- Headline: Real assets, always **verifiable.**
- Subtitle: Connect real-world assets with end-to-end traceability, verifiable on-chain. Today it is an early SDK, not a finished product.
- Buttons: **See the SDK on npm** · **Let's talk**

✔ This is the only place on the page that states the honest status ("early SDK, not a finished product").
⚠ Open team question: if the SDK is "paused until Phase 0" (`lendara-inventario.md`), this copy is outdated.

### 4.2 How it works
- Label: How it works · Title: From real asset to **token**
- Text: Tokenization turns a real asset into a token on Stellar. With `@lendara/sdk`, the terms of the agreement between the parties are handled through an escrow service.
- Diagram: **Real asset** (*RWA*) → **Token on Stellar** (*Record*) → **Escrow service** (*Terms*)

### 4.3 What's next (roadmap)
- Label: Roadmap · Title: What's next
- **01 · Today: Early SDK.** Available today on npm.
- **02 · Later: Full tool.** Dashboard, more asset types, more integrations.
- **03 · Later: Same rail as Anchor.** The tokenized asset moves through the same infrastructure.

✔ No dates on purpose.

---

## 5. Solutions: `/soluciones`

### 5.1 Hero
- Label: Solutions
- Headline: Infrastructure for **those who build finance.**
- Subtitle: Lendara is integrated by another company: it is not an app for moving your own money. Choose the path that fits your business.
- Button: **See Anchor**

### 5.2 Segments
- Label: Segments · Heading: Who **the rail** is for
- Intro (short version): Four ways to use Anchor, the rail between local currency and USDC.
- The four segments and the footnote are the same as §2.5.

### 5.3 Tokenization strip
- Label: Tokenization · Title: And for companies with **real assets**
- Text: Connect real-world assets with end-to-end traceability. Today it is an early SDK, not a finished product.
- Button: See Tokenization

---

## 6. Developers: `/developers`

### 6.1 Hero
- Label: Developers
- Headline: Build on **the rail.**
- Subtitle: We are building an SEP-24/SEP-31 endpoint (Stellar standard) to deposit and withdraw against USDC. Today you can read the protocol documentation and try the Tokenization SDK.
- Buttons: **See the documentation** · **Let's talk**

⚠ "Build on the rail" still suggests something buildable today. Same open tone question as in Spanish.

### 6.2 Three paths
- Label: To get started · Heading: Three paths to **integrate**
- **Documentation:** The protocol documentation, on GitBook. → Open GitBook
- **Tokenization SDK:** Published on npm. It is a prototype and it is the Tokenization one, not Anchor's. · `npm install @lendara/sdk` → See on npm
- **Sandbox and status:** A test environment and real-time service status. · *Coming soon*

⚠ The npm package is the Tokenization SDK (vault, token-factory, templates). It does not expose SEP-24/31. Its npm description and README still mention Trustless Work and need a new published version.

### 6.3 Endpoint status
- Label: Status · Heading: Status of the **endpoints**
- **SEP-24** Deposit and withdrawal · In development
- **SEP-31** Direct transfer · In development
- Note: It cannot be integrated in production yet.

---

## 7. About: `/nosotros`

- Label: About
- Headline: Infrastructure that **can be verified.**
- Subtitle: Lendara builds B2B financial infrastructure for Latin America on Stellar. We start with a rail between local currencies and USDC, and an SDK to tokenize real assets.
- Buttons: **Let's talk** · **See the products**
- Chips: On Stellar · Verifiable transparency · Open by design · Interoperability over reinvention

⚠ This page is only a hero. The founder's origin story is pending answers from the team (see the Spanish inventory).
⚠ The chips are brand-book values still marked "to confirm" in `lendara-inventario.md`.

---

## 8. Contact: `/contacto`

### 8.1 Hero
- Label: Contact
- Headline: Let's talk about **integration.**
- Subtitle: Tell us what you need to integrate and we will reply by email.
- Buttons: **Fill out the form** · **Write an email**
- Chips: lendaraprotocol@gmail.com · Costa Rica · Argentina

### 8.2 Form
- Title: Write to us
- Text: The more you tell us about your case, the better prepared our first reply will be.
- Email: lendaraprotocol@gmail.com
- **Reason for contact:** Integrate Anchor (ARS / CRC ↔ USDC) · Asset tokenization · Partnerships · Support · Other
- Fields: Full name · Email address · Company · Company website or LinkedIn
- **How did you hear about us?** Referral · Event / conference · Google search · Other
- Field: Tell us about your need · Button: Send
- After sending: Your email client opened with the message ready to send.
- The email body uses English labels too: *Name, Email, Company, Website / LinkedIn, Found us via*.

⚠ Sending is not real: it opens a `mailto:`. The destination (form service, email, WhatsApp) is still undecided.
⚠ "Social media" is intentionally not offered as an option: the accounts don't exist yet.

---

## 9. Points to review across the English copy

1. **"Rail"** as the core noun. Consider whether the target audience says "rail" or "corridor"/"infrastructure".
2. **"You bring the wallet or the app; Lendara will provide the rail with the bank."** Natural in English? An alternative is "You provide the wallet or app; Lendara provides the bank-side rail."
3. **"Coming soon" vs. "In development"** are used consistently (see glossary). Keep that split if wording changes.
4. **"Real status for every transfer, never a silence leaving you wondering if it arrived."** The Spanish avoids any number ("40 minutes" was removed because it had no source); keep it that way in English.
5. **Colons vs. periods:** the Spanish uses em dashes in places; the English replaces them with commas, periods or colons. No em dashes anywhere.
6. **The Anchor headline order** (ARS first) vs. Costa Rica first elsewhere.
7. **Title-case:** headings are written in sentence case and displayed in capitals by the font (Bebas Neue). Check that "Let's talk" and "What's next" still read well in capitals.
8. **Not translated:** the original site (`/`, `/anchor`, `/tokenizacion`).
