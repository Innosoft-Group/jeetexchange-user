# JeetExchange User Panel: Project Tracker

Current state of the panel and a log of changes. Update it with every change: adjust the status table, then add an entry at the top of the change log.

_Last updated: 2027-01-02_

## Current status

| Feature | Status | Notes |
| --- | --- | --- |
| Cricket | Live | Only sport offered |
| Soccer, Tennis | Hidden | Commented out; their URLs show the 404 page |
| Horse Racing, Greyhound | Hidden | Were already commented out; background requests now stopped too |
| Registration | Enabled | `/signup` page, linked from the login page; referral links open it too |
| Casino | List only | Clicking a game shows a "coming soon" message |
| Casino Bet History, Commission reports | Hidden | Commented out; their URLs show the 404 page |
| Deposit, Withdraw | Enabled | Only for users with `isSelfRegistered: true` in `/users/me`; others don't see the links and are sent home |
| Forgot password | Enabled | `/forgot-password` page, linked below the login password field |
| Demo login | Hidden | Commented out before this log started |

## Environment settings

Set in `.env` and read through `src/utils/appConfig.ts`. Rebuild after changing them.

| Variable | Used for | Staging value |
| --- | --- | --- |
| `VITE_APP_NAME` | Name in the referral share message and maintenance page | `JeetExchange` |
| `VITE_APP_LINK` | Referral links; falls back to the current domain if not set | `https://staging.jeetexchange.online/` |

## How to turn things back on

### Casino play

Set `CASINO_PLAY_ENABLED` to `true` in `src/utils/casinoAvailability.ts`. The message text is in the same file.

### Casino Bet History and Commission reports

Uncomment their entries in `src/utils/constants.ts` (`profileDrawerItems`), `src/App.tsx` and `src/routes/index.tsx`.

### Soccer and Tennis

Uncomment the soccer/tennis entries in:

- Pages: `src/App.tsx` (`sportsRoutes`)
- Menus: `src/utils/constants.ts`, `src/hooks/useSidebar.ts`
- Header count and search: `src/components/Header.tsx`, `src/components/HeaderSearch.tsx`
- Open bets links: `src/components/common/CurrentBets.tsx`
- Home: `SportsListingLogin.tsx`, `SportsListing.tsx`, `SportsSection.tsx`, `SportsTab.tsx` in `src/pages/Home/components/`
- In-Play: `src/pages/Inplay/index.tsx` (also restore `hasAnyContent`), `src/pages/Inplay/components/SportsFilterBar.tsx`
- Filters: `BetHistory.tsx`, `UnsettledBet.tsx`, `BetProfitLoss.tsx` in `src/pages/Reports/`, and `src/pages/Results/index.tsx`

### Horse Racing and Greyhound

Uncomment the racing entries in the files above, plus the racing routes in `src/App.tsx` and `src/routes/index.tsx` and the types in `src/types/market.ts`. Then remove `skip: true` in `SportsListingLogin.tsx` and restore `showRacing` in `src/pages/Inplay/index.tsx`.

## Open items

- [ ] Test a full registration with a real phone number and OTP
- [ ] Test a full password reset with a real phone number and OTP
- [ ] Test deposit and withdraw against the backend with a self-registered user
- [ ] Staging returned no casino games on 2026-12-29, so the casino page is empty there
- [ ] Staging `/system` returned `{}` on 2026-12-29, so registration cannot be switched on or off from the backend
- [ ] Set `VITE_APP_NAME` and `VITE_APP_LINK` in the `.env` on each server, then rebuild (`.env` is not in git)
- [ ] Rules page still includes Soccer, Tennis and Horse Racing rules
- [ ] `npm run lint` fails: `.eslintrc.cjs` extends a config that cannot be found

## Change log

### 2027-01-02

- Enabled the deposit and withdraw pages and their links in the sidebar, profile menu and tablet header. Only self-registered users can use them; the check is `useCanDepositWithdraw` in `src/hooks/redux.ts`. The `/system` deposit/withdrawal settings are not used.
- Replaced `FeatureRoute` with `SelfRegisteredRoute`. The old one had the check reversed and sent self-registered users to the home page. The new one also waits for the profile to load, so refreshing the page works.

### 2026-12-31

- Match page now shows profit/loss under the extra markets: every number in number markets, and one worst-case figure for odd/even. It is calculated from the user's open bets with (odds - 1) x stake, because the exposure API only stores the maximum loss for these markets (`src/helpers/extraMarketExposure.ts`, `src/hooks/useExtraMarketExposure.ts`). It also updates while a stake is typed in the bet slip.
- Forgot password now works like sign up: the OTP field appears only after the OTP is sent successfully.
- Cash out (`useCashOut.tsx`) now matches rsplay: every bookmaker market is recognised by type or name, bookmaker rates of 1 or below are accepted, LAY is preferred when profit is equal, and the bet slip gets the market's min/max and category.
- Sign up is now a page (`/signup`) in the same dark design as login, replacing the popup. Referral links open it with the code filled in.
- Added a forgot password page (`/forgot-password`) in the same design, with a link below the password field on login. It replaces the unused popup.
- Login, sign up and forgot password share `src/pages/Auth/components/AuthLayout.tsx` and stay dark in both site themes.

### 2026-12-30

- Hid the Casino Bet History and Commission reports from the profile menu and disabled their pages.
- Shortened the casino message to "Casino is coming soon".
- Replaced the In-Play football icon with the new red cricket ball "LIVE" image in the header menu, sidebar and mobile footer (`inplay-icon.png` in `public/images/header/` and `public/images/sidebar/`).

### 2026-12-29

- Hid Soccer and Tennis across menus, pages, search, reports and results; only Cricket remains.
- Stopped background requests for Horse Racing and Greyhound.
- Enabled registration from the login page and from referral links. The referral code now survives the redirect to login and is pre-filled.
- Casino games are list-only: clicking a game, or opening a game link directly, shows a friendly message and starts no game session.
- Added this tracker.
- The live scorecard on the match page now resizes to fit its content (`src/hooks/useScorecardAutoHeight.ts`, used by `LiveScoreCard.tsx`). If the scorecard provider doesn't report a height, the old fixed height and arrow button are used.
- App name and link now come from `.env`. Replaced "Win365.win" in the referral message and the unused `VITE_APP_URL`.

### Earlier

- 2026-12-29: Updated favicons and logo to JeetExchange branding.
- 2026-12-28: Renamed the app title to JeetExchange.
