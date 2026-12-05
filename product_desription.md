**Makupala Book**

An offline-first Android app for manually tracking personal investments in equities and unit trusts. All data is entered by hand and stored locally on the device.

The app keeps four kinds of records:

- **Transactions.** Buys, sells, dividends, and bonus shares for equities; contributions, withdrawals, and distributions for unit trusts. Each transaction records the instrument, the broker or fund, the amount, any fees, the date, and an optional free-text note.
- **Instruments.** Companies (with ticker, sector, currency) and unit trust funds (with manager and pricing mode — unit-based or balance-only).
- **Brokers.** Name, account reference, default fee rate, and archive state, so the same company can be tracked across multiple brokers separately.
- **Valuations.** Manually entered price or value snapshots, each with a date, used for estimated current value. The app distinguishes between exact cost basis derived from transactions and estimated value based on the latest snapshot; if a valuation is old, it labels it as stale rather than presenting it as current.

From these records the app derives holdings: shares held per company and per broker, net amount invested, weighted-average cost, and fees paid. Holdings are always recomputed from the transaction history, never stored as standalone numbers that could drift out of sync.

The note field on transactions is optional and unstructured. Entries with notes can be viewed together, so the history of purchases also functions as a light journal of reasoning without requiring any extra structure.

The UI has three main sections:

- **Overview** — total invested (cost basis), latest estimated value with staleness indicated, and a split between equities and unit trusts and across brokers.
- **Holdings** — filterable list of instruments; tapping one shows its transaction history grouped by broker, average cost, and fees.
- **Directory** — management of brokers, companies, and funds, including inline creation from the transaction form.

Logging a transaction is the primary action, available as a split button: the main action logs an equity trade, with the secondary options for unit trust contributions, dividends, and valuation entries. The form mirrors a contract note or deposit slip and previews the total cash amount.

Design follows Material 3 Expressive: one prominent primary action, grouped surfaces instead of dividers, tabular figures for amounts, and spring-based motion limited to transaction commits and sheet transitions rather than list scrolling.

Data can be exported and imported as versioned JSON files through the system file picker, and the app can be locked behind biometrics. There is no network access, no live pricing, and no account system.
