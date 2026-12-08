# csfcasalcomba

Institutional website for the Centro Social da Freguesia de Casal Comba. Content is data under `src/data/`; pages under `src/app/` pass it to modules under `src/components/`.

## Language

**Contact submission**:
One attempt by a visitor to post the contact form. It ends in exactly one outcome: sent, discarded, invalid, throttled or failed.
_Avoid_: email, mail (for the attempt)

**Contact message**:
The validated content of a contact submission (a non-empty subject and text, each within a length limit, plus the visitor address) that is delivered to the institution's inbox.
_Avoid_: email, mail

**Visitor address**:
The email address the visitor gives on the contact form; replies to a contact message go to it.
_Avoid_: from

**Sender address**:
The address the site sends contact messages from; it identifies the website, not the visitor.
_Avoid_: from

**Recipient address**:
The institution's inbox that receives contact messages; when none is configured, the institution's public email is used.

**Discarded submission**:
A contact submission recognised as automated and silently dropped; to the sender it looks the same as a sent one.

**Throttled submission**:
A valid contact submission refused because the same visitor has sent too many contact messages in a short period. Invalid submissions do not count towards the limit.

**Scroll reveal**:
A scroll-triggered entrance motion (fade plus a shift of at most 20px, plays once) applied to content entering the viewport.
_Avoid_: AnimateTop, AnimateLeft, AnimateRight (retired direction-specific module names)
