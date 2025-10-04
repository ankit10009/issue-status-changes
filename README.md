# Issue Tracker Dashboard

A modern Next.js application for tracking and analyzing time spent on issues across different statuses. Built with TypeScript, Tailwind CSS, and modern React patterns.

## Features

- **Issue Filtering**: Filter issues by key and status
- **Time Analysis**: View time spent in days, hours, and minutes for each status
- **Status Tracking**: Track multiple occurrences of the same status
- **Statistics Dashboard**: Overview of total time, average time per issue, and most common statuses
- **Responsive Design**: Mobile-first design with modern UI/UX
- **Real-time Filtering**: Instant search and filter results

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:

   ```bash
   npm install
   ```

3. Run the development server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Building for Production

```bash
npm run build
npm start
```

## Data Structure

The application expects JSON data with the following structure:

```json
[
  {
    "issue_key": "ABC-1",
    "status": "Pending Info",
    "issue_creation_date": "2024-02-21T09:00:00",
    "status_changes": [
      {
        "status_change_date": "2024-02-21T10:00:00",
        "old_status": "Entry",
        "new_status": "Pending Info",
        "time_taken_seconds": 3600
      }
    ]
  }
]
```

## Key Features Explained

### Time Calculation

- Automatically calculates time spent in each status
- Handles multiple occurrences of the same status by summing time
- Displays time in a human-readable format (days, hours, minutes)

### Filtering

- Search by issue key (partial matching)
- Filter by status
- Real-time filtering with instant results

### Statistics

- Total issues processed
- Total time across all issues
- Average time per issue
- Most common status

## Technology Stack

- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Beautiful icons
- **Modern React**: Hooks, functional components, and best practices

## Project Structure

```
├── app/
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Main page component
│   └── sample_issues.json   # Sample data
├── components/
│   ├── ui/                  # Reusable UI components
│   ├── filter-section.tsx   # Filtering interface
│   ├── issue-card.tsx       # Issue display card
│   └── stats-summary.tsx    # Statistics dashboard
├── lib/
│   └── utils.ts             # Utility functions
├── types/
│   └── index.ts             # TypeScript interfaces
└── package.json
```

## Customization

### Adding New Status Types

Update the `getStatusVariant` and `getStatusColor` functions in `components/issue-card.tsx` to handle new status types.

### Modifying Time Calculations

Update the utility functions in `lib/utils.ts` to change how time is calculated or displayed.

### Styling

Modify `tailwind.config.js` and component styles to match your design system.

## License

MIT License - feel free to use this project for your own needs.
