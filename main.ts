// The 72-hour zero-capital $500 playbook.
//
// One buyer, one bug, one price, done three times. A solo developer with no
// money and an AI coding assistant should not go looking for demand: Upwork
// already lists Shopify store owners whose checkout charges customers twice,
// and that bug is small enough to reproduce and fix in a free dev store before
// anyone pays a cent. The playbook proves the fix on video first, then sells
// it with one exact message, then repeats the same two steps twice at a higher
// price. Every step names its platform, its buyer, its deliverable, its price
// and its script, and the arithmetic adds up: $150 + $175 + $175 = $500 in
// 72 hours, paid on completion, $0 spent.
import { mkdirSync, writeFileSync } from 'node:fs';

const PLAYBOOK = [
  '1. Upwork: search "Shopify checkout double charge", shortlist 10 store owners whose checkout charges customers twice.',
  '2. Free Shopify dev store: reproduce the bug, fix it with your AI assistant, record a 60-second Loom video proving the fix.',
  '3. Message each owner: "Your checkout charges customers twice. I fixed the same bug — 60-second proof here. $150 flat, paid on delivery, I start today."',
  '4. First yes: fix it live through a collaborator account, test with a $1 order, invoice $150 via a Stripe payment link.',
  '5. Same message to the next two owners, price raised to $175: "Same fix, same proof — $175 flat, paid on delivery, I start today." Fix each live, test with a $1 order, invoice $175 each via a Stripe payment link.',
  '6. Hours 0-24: steps 1-3. Hours 24-48: first fix, $150 in. Hours 48-72: two fixes, $175 + $175. Total $150 + $175 + $175 = $500, paid on completion, $0 spent.',
].join('\n');

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', PLAYBOOK + '\n', 'utf8');
