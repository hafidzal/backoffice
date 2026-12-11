# Backoffice Employee Management

## Visual direction

Build a bold employee workspace with oversized Plus Jakarta Sans, flat color blocks, dark outlines, and hard offset shadows. Use a warm cream canvas and quiet reading surfaces for forms and records. Bring in a futuristic detail through a dotted orbital motif on Login and precise, visibly selected states in the directory.

Gumroad is a reference for saturated blocks, strong outlines, and playful geometry. In this app, color communicates where the user is and what they can do: lavender frames a section, coral marks the primary action, yellow marks filters and active sorting, and mint identifies a count or active status. [Gumroad homepage](https://gumroad.com/) · [Gumroad on its sci-fi direction](https://gumroad.com/blog/p/exploring-gumroad-s-new-look) · [Visual teardown](https://pageproofer.com/inspiration/playful-bold/gumroad/)

## Design tokens

| Role | SCSS token | Value | UI use |
| --- | --- | --- | --- |
| Cream canvas | `$bg-canvas` | `#FCF6EB` | App background |
| Reading surface | `$bg-surface` | `#FFFDF8` | Form fields, table rows, profile data |
| Subtle hover | `$bg-surface-subtle` | `#F7F0FF` | Row hover and neutral controls |
| Muted surface | `$bg-muted` | `#F1EAE0` | Disabled pagination and neutral profile status |
| Ink and frame | `$text-primary` / `$border-strong` | `#241C30` | Titles, text, key outlines, hard shadows |
| Secondary ink | `$text-secondary` | `#62596C` | Field labels and disabled controls |
| Borders | `$border-subtle` / `$border-control` | `#D9CFDE` / `#746A7F` | Data dividers and control outlines |
| Coral | `$accent-primary` / `$accent-primary-hover` | `#FF865B` / `#FFAA88` | Primary action and hover |
| Lavender | `$accent-lavender` | `#D8CCFF` | Login identity panel, directory header, table header, profile header |
| Yellow | `$accent-yellow` / `$accent-yellow-tint` | `#FFE476` / `#FFF4C2` | Filter panel, selected sort control, profile initials, Edit button and feedback |
| Mint | `$accent-mint` | `#B9EFD8` | Result count, Active status, orbital motif |
| Focus violet | `$accent-focus` | `#5732C5` | Keyboard focus and record link underline |
| Danger | `$status-danger` / `$status-danger-ink` / `$status-danger-bg` | `#DC2626` / `#7A2E2E` / `#FEE2E2` | Invalid fields, failed sign-in, Delete outline, hover, and feedback |

- **Typography.** Use locally bundled Plus Jakarta Sans. Page titles scale from `36px` to `64px` at weight `800`, line height `1.05`, and tracking `-0.055em`. Set body copy and controls at `14px` with a `1.5` line height. Use `12px` bold for profile labels and status. Use tabular figures for salaries, dates, result count, and pagination.
- **Geometry.** Use a `2px` outline, `16px` corners, and a `6px` hard offset shadow on major panels. Controls use `8px` corners and a minimum height of `44px`. Primary actions use a `3px` offset shadow and move `2px` on press. Table dividers stay at `1px`.
- **Interaction.** Use dark text on all bright fills. Give keyboard focus a `3px` violet outline with `2px` offset. Sort arrows and status labels transmit meaning alongside color. The orbital motif is static and decorative.

## Screens

### Login · `/login`

| Area | Specification |
| --- | --- |
| Frame | Center the two-panel shell within the viewport, up to `62rem` wide. Leave enough padding around it for the hard shadow and keyboard outlines. |
| Identity panel | Lavender panel with the Backoffice label and a stacked Employee management title. A dark dotted field, thin violet orbits, and yellow and mint circles supply the graphic detail. Keep this treatment within the identity panel. |
| Form panel | Warm white with a large Login heading. Stack Username and Password with permanent labels, then place the full-width coral Login button. Allow the form to grow when feedback appears. |
| Validation | Show a red field outline and the message below each invalid input. Keep failed credentials in a red-tinted alert inside the form, before the submit button. Preserve focus visibility on invalid controls. |
| Mobile | At `44rem` and below, stack the identity panel above the form. Remove the orbital art so the form enters the viewport sooner. Keep the same title, labels, and button order. |

### Employee List · `/employees`

| Area | Specification |
| --- | --- |
| Header | Use a lavender block with the large Employee List title and coral Add Employee link. Keep actions collected at the end of the header on wide screens and let the title and action wrap on narrow screens. |
| Filters | Put name search and group selection inside a yellow panel with labels above white inputs. Align Cari with the fields when space permits. Preserve the current query when the table changes page or sort. |
| Result controls | Put the live result count in a mint chip and align the page-size selector opposite it. On narrow screens the selector and result count wrap as whole units. |
| Table | Use a lavender header and warm white data rows with restrained dividers. The sorted column shows a yellow control, direction arrow, and `aria-sort`. Underline employee names to identify detail links. Align salary at the trailing edge with tabular figures. Group the row actions with a yellow Edit button and a red-tinted Delete button. Edit lightens on hover, and Delete takes on a dark red fill. |
| Scroll and pagination | Keep horizontal overflow inside the focusable table container. Place previous, current page, and next below it. Show boundary buttons disabled. Below `36rem`, distribute the pagination controls across the available width and allow wrapping. |
| Feedback | For zero results, show the count and an outlined empty panel while keeping filters available. Use yellow Edit feedback and red Delete feedback. Both actions are simulations. |

### Add Employee · `/employees/new`

| Area | Specification |
| --- | --- |
| Frame | Use a lavender title band above a warm white form. Keep the dark outline, rounded corners, and hard offset shadow consistent with Employee Detail. |
| Fields | Group fields into employee identity and work details. Use permanent labels, a two-column grid, and tabular figures for salary and date inputs. |
| Group search | Place the group search and selector side by side in a yellow panel. Show a short message when no groups match. |
| Validation | Show red outlines and inline feedback on invalid fields after interaction or an unsuccessful submit. Keep keyboard focus visible on all controls. |
| Actions and mobile | Use a neutral outlined Cancel link and a coral Save button. Keep both actions in the form footer. At `38rem` and below, stack the fields and let both actions share the available width. |

### Employee Detail · `/employees/:id`

| Area | Specification |
| --- | --- |
| Hierarchy | Put Detail Employee above the profile card. Use a lavender identity band with a yellow initials tile, the employee’s full name, and their status. Active is mint; other statuses use the muted surface. |
| Record | Present the existing fields as label–value pairs inside a warm white panel, with a two-column grid and thin row dividers. Use tabular figures for salary and dates. Allow long names and emails to wrap. |
| Return | Place the coral OK action below the profile. Preserve the list’s query parameters when returning. |
| Mobile and missing record | At `38rem` and below, use a single column for the record fields. Let the status wrap within the header as needed. If the ID is unavailable, show a bordered message and the same return action. |

## SCSS structure

- Define shared colors, type, spacing, outlines, and offsets in `src/styles/_tokens.scss`.
- Share the primary action treatment via `src/styles/_controls.scss`. Keep base typography and keyboard focus in `src/styles.scss`.
- Keep screen layout, the Login motif, and table and profile states with their component SCSS.
