Bet
├── id: UUID
├── event: string
├── selection: string
├── market: string
├── sport: string
├── odds: decimal
├── stake: decimal
├── bookmaker: string
├── type: SIMPLE | MULTIPLE
├── eventDate: datetime
├── result: PENDING | GREEN | RED | HALF_GREEN | HALF_RED | VOID
├── profitLoss: decimal/null
├── source: MANUAL | CSV
├── createdAt: datetime
└── updatedAt: datetime

Admin
├── id: UUID
├── email: string unique
├── passwordHash: string
├── createdAt: datetime
└── updatedAt: datetime