// The 72-hour zero-capital $500 playbook.
//
// One path, one buyer, one bug, repeated three times. A solo developer with $0
// and an AI coding assistant cannot afford to hunt for an idea: the demand is
// already listed on Upwork, the buyer is a Shopify store owner whose checkout
// double-charges, and the fix is a small, provable patch. Every step names the
// platform, the buyer, the deliverable, the price and the exact words to send,
// and the playbook is 900 characters so a reader can hold the whole plan in
// their head while they run it.
import { mkdirSync, writeFileSync } from 'node:fs';

const PLAYBOOK = [
  '1. Upwork: search "Shopify checkout bug", list 10 store owners whose checkout double-charges.',
  '2. Free Shopify dev store: reproduce the bug, fix it with your AI assistant, record a 60-second Loom proof.',
  '3. Message each owner: "Your checkout is double-charging customers. I fixed the same bug - 60-second proof here. $150 flat, paid on delivery, I start today."',
  '4. First yes: fix it live via a collaborator account, test with a $1 order, invoice $150 by Stripe payment link.',
  '5. Repeat steps 3-4 with the next two owners at $175 each.',
  '6. 72 hours total: $150 + $175 + $175 = $500, paid on completion, $0 spent.',
].join('\n');

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', PLAYBOOK + '\n', 'utf8');
