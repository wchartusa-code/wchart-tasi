# Wchart - TASI

Technical analysis platform for Saudi Stock Market (TASI) companies.

## Features

- **3-Step Signal Generation**: Trend → Timing → Confirmation
- **ATR-Based Risk Management**: Stop loss + 3 take profit levels
- **TradingView Charts**: Candlestick + Volume + Bollinger Bands
- **RTL Arabic Interface**: Full Arabic support with Noto Sans Arabic
- **Market News**: Real-time news from NewsData.io
- **Mobile Responsive**: Works on all devices

## Tech Stack

- Next.js 16.3.1 (App Router)
- React 19.2.8
- TypeScript 5.x
- Tailwind CSS 4.3.3
- lightweight-charts 5.2.1 (TradingView)
- SWR 2.5.1 (data fetching)
- Zustand 5.0.15 (state management)

## Getting Started

### Prerequisites

1. Register for API keys:
   - [Sahmk API](https://sahmk.sa/developers) (free, 100 requests/day)
   - [NewsData API](https://newsdata.io) (free tier available)

### Installation

```bash
git clone https://github.com/wchartusa-code/wchart-tasi.git
cd wchart-tasi
npm install
```

### Environment Variables

Create `.env.local`:

```bash
SAHMK_API_KEY=your_sahmk_api_key
NEWSDATA_API_KEY=your_newsdata_api_key
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Production Build

```bash
npm run build
npm run start
```

## Deployment to Vercel

### Option 1: GitHub Import (Recommended)

1. Push to GitHub:
   ```bash
   git push -u origin main
   ```

2. Go to [vercel.com/new](https://vercel.com/new)

3. Import `wchartusa-code/wchart-tasi`

4. Add environment variables:
   - `SAHMK_API_KEY` = your Sahmk API key
   - `NEWSDATA_API_KEY` = your NewsData API key

5. Click **Deploy**

6. Your site will be live at `wchart-tasi.vercel.app`

### Option 2: Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy preview
vercel

# Deploy production
vercel --prod
```

### Custom Domain

1. Go to **Settings** → **Domains**
2. Add your domain (e.g., `wchart.sa`)
3. Follow DNS instructions from Vercel

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `SAHMK_API_KEY` | Sahmk API key | Yes |
| `NEWSDATA_API_KEY` | NewsData.io API key | Yes |

## Project Structure

```
src/
├── app/
│   ├── api/           # API routes
│   ├── page.tsx       # Main page
│   ├── layout.tsx     # RTL Arabic layout
│   └── error.tsx      # Error boundary
├── components/
│   ├── analysis/      # StockTable, signals
│   ├── chart/         # StockChart (TradingView)
│   ├── layout/        # Header, TickerBar, PriceTicker
│   └── news/          # NewsFeed
├── lib/
│   ├── api/           # Sahmk API, NewsData API
│   ├── analysis/      # Indicators, signals
│   ├── hooks/         # SWR hooks
│   └── utils/         # Formatting, cn()
├── constants/         # Config, companies
├── stores/            # Zustand stores
└── types/             # TypeScript types
```

## Signal Algorithm

1. **Trend Identification** (MA10/20/50/100 alignment)
2. **Timing Entry** (RSI pullback to 45-55, near Fib 38.2%/50%)
3. **Confirmation** (Volume > 1x avg + Price > VWAP)
4. **Risk Management** (ATR14-based SL ×1.5, TP ×1/2/3)
5. **Special Alert** (RSI<30 + BB lower + Fib 61.8% + Vol>1.5x)

## License

Educational purposes only. Not financial advice.
# wchart-tasi1
