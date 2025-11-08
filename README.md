# MyTradeKit - AI Strategy Analysis & Trading Platform

A smart trading platform that analyzes and optimizes user-created trading strategies using AI. The platform learns from your strategies, suggests improvements, and alerts you when market conditions match your proven strategies. Focus on creating strategies while AI handles optimization and monitoring.

## 🎯 Core Features

### AI Strategy Analysis

- Automated strategy validation and optimization
- Pattern recognition and risk assessment
- Performance prediction modeling
- Strategy similarity checking
- Custom strategy improvement suggestions

### Strategy Management

- Personal strategy vault with versioning
- Historical performance tracking
- Strategy categorization and tagging
- Easy comparison tools
- Success rate analytics

### Smart Alerts

- Real-time market condition monitoring
- Strategy-specific trading signals
- Best-match strategy recommendations
- Custom alert configurations
- Multi-channel notifications

### Performance Dashboard

- Real-time strategy performance tracking
- Advanced analytics and reporting
- Risk analysis visualization
- Historical trade analysis

## 🛠️ Tech Stack

- **Frontend Framework**: Next.js 14
- **UI Libraries**:
  - Tailwind CSS
  - shadcn/ui components
  - Radix UI primitives
- **State Management**: TanStack Query
- **Form Handling**: React Hook Form + Zod
- **Development**: TypeScript, ESLint, Prettier

## 📁 Project Structure

```
MyTradeKit-Frontend/
├── app/                    # Next.js app directory
│   ├── dashboard/         # Dashboard views
│   ├── strategies/        # Strategy management
│   ├── alerts/           # Alert configuration
│   └── settings/         # User settings
├── components/            # React components
├── config/               # Configuration
├── hooks/                # Custom hooks
├── lib/                  # Utilities
├── public/               # Static assets
└── types/                # TypeScript types
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18.0 or higher
- pnpm package manager

### Installation

1. Clone the repository:

```bash
git clone https://github.com/yourusername/MyTradeKit-Frontend.git
cd MyTradeKit-Frontend
```

2. Install dependencies:

```bash
pnpm install
```

3. Create `.env.local`:

```bash
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_AI_MODEL_URL=http://localhost:5001
```

4. Start development server:

```bash
pnpm dev
```

## ⚙️ Configuration

### Environment Variables

| Variable                   | Description     | Required | Default                 |
| -------------------------- | --------------- | -------- | ----------------------- |
| `NEXT_PUBLIC_API_URL`      | Backend API URL | Yes      | `http://localhost:5000` |
| `NEXT_PUBLIC_AI_MODEL_URL` | AI Service URL  | Yes      | `http://localhost:5001` |

### API Endpoints

```typescript
export const API_ENDPOINTS = {
  // Strategy Analysis
  analyzeStrategy: "/api/ai/analyze",
  optimizeStrategy: "/api/ai/optimize",
  compareStrategies: "/api/ai/compare",

  // Strategy Management
  strategies: "/api/strategies",
  strategyVersions: "/api/strategies/versions",

  // Alerts
  alerts: "/api/alerts",
  alertSettings: "/api/alerts/settings",

  // Performance
  performance: "/api/performance",
  analytics: "/api/analytics",
};
```

## 🚀 Deployment

### Production Build

```bash
pnpm build
pnpm start
```

### Vercel Deployment

1. Push to GitHub
2. Import to Vercel
3. Configure environment variables
4. Deploy

## 🧪 Testing

```bash
# Run unit tests
pnpm test

# Run e2e tests
pnpm test:e2e
```

## 📝 Development Status

Currently implementing:

- [ ] AI Strategy Analysis Engine
- [ ] Strategy Storage System
- [ ] Alert Generation System
- [ ] Performance Analytics Dashboard

## 🔜 Roadmap

1. **Q1 2026**

   - Core strategy analysis
   - Basic alert system
   - Performance tracking

2. **Q2 2026**
   - Advanced AI features
   - Enhanced alerting
   - Strategy marketplace

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📄 License

MIT License - see LICENSE for details

## 📞 Support

- Documentation: [docs.mytradekit.com](https://docs.mytradekit.com)
- Email: support@mytradekit.com
- Issues: [GitHub Issues](https://github.com/yourusername/MyTradeKit-Frontend/issues)
