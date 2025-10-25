# 🔥 Hot Takes Board

A modern web application where users can share their spicy opinions (hot takes) and vote on others' takes with likes and dislikes.

![Hot Takes Board](https://img.shields.io/badge/Next.js-16-black) ![React](https://img.shields.io/badge/React-19-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue) ![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL-green)

## ✨ Features

- 📝 Post hot takes to a public message board
- 👍👎 Like and dislike hot takes
- 📊 Real-time vote counting
- 🎨 Beautiful, responsive UI with Tailwind CSS
- ⚡ Fast and modern Next.js architecture
- 🗄️ Supabase PostgreSQL database backend

## 🚀 Quick Start

### Prerequisites

- Node.js 18 or higher
- npm or yarn
- Supabase account (free tier works great!)

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd hot_take_board
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   The `.env.local` file has been created with your Supabase credentials:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://snreqpxkufgcaofztrzy.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=<your-key-is-already-configured>
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗️ Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript
- **Styling**: Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: Supabase (PostgreSQL)
- **Deployment**: Vercel-ready

## 📁 Project Structure

```
hot_take_board/
├── app/
│   ├── api/
│   │   ├── hot-takes/
│   │   │   └── route.ts      # GET/POST hot takes
│   │   └── votes/
│   │       └── route.ts      # POST votes
│   ├── page.tsx              # Main UI
│   ├── layout.tsx            # Root layout
│   └── globals.css           # Global styles
├── lib/
│   └── supabase.ts           # Supabase client
├── .env.local                # Environment variables
└── package.json
```

## 🗄️ Database Schema

### Tables

**hot_takes**
- `id` (UUID) - Primary key
- `content` (TEXT) - The hot take content
- `created_at` (TIMESTAMP) - Creation time
- `updated_at` (TIMESTAMP) - Last update time

**votes**
- `id` (UUID) - Primary key
- `hot_take_id` (UUID) - Foreign key to hot_takes
- `vote_type` (TEXT) - Either 'like' or 'dislike'
- `created_at` (TIMESTAMP) - Vote time

**hot_takes_with_votes** (view)
- Aggregates vote counts for efficient querying

## 🔌 API Endpoints

### GET `/api/hot-takes`
Fetch all hot takes with vote counts

**Response:**
```json
[
  {
    "id": "uuid",
    "content": "Pineapple on pizza is amazing!",
    "created_at": "2025-10-25T12:00:00Z",
    "likes": 42,
    "dislikes": 7
  }
]
```

### POST `/api/hot-takes`
Create a new hot take

**Request:**
```json
{
  "content": "Your hot take here"
}
```

### POST `/api/votes`
Vote on a hot take

**Request:**
```json
{
  "hotTakeId": "uuid",
  "voteType": "like" // or "dislike"
}
```

## 🎨 UI Features

- Beautiful gradient background (orange to red)
- Smooth animations and transitions
- Character counter (500 char limit)
- Loading states
- Responsive design for all devices
- Hover effects on interactive elements

## 🚢 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import project in Vercel
3. Environment variables are already configured in `.env.local`
4. Deploy!

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

## 📚 Documentation

Full documentation is available in Notion:
[Hot Takes Board Documentation](https://www.notion.so/2975da4b5ec980258ce4ca6fcbeeba0b)

## 🔒 Security

- Row Level Security (RLS) enabled on all tables
- Public read and write access (suitable for demo)
- For production, consider adding:
  - User authentication
  - Rate limiting
  - Content moderation
  - IP-based voting restrictions

## 🛠️ Development

### Running Tests
```bash
npm run test
```

### Linting
```bash
npm run lint
```

### Building for Production
```bash
npm run build
npm start
```

## 🐛 Troubleshooting

**"Failed to fetch hot takes"**
- Verify `.env.local` exists with correct Supabase credentials
- Check Supabase project is active
- Check browser console for errors

**Votes not updating**
- Hard refresh the page (Cmd/Ctrl + Shift + R)
- Check Network tab for API errors

## 💡 Future Enhancements

- [ ] User authentication
- [ ] User profiles and avatars
- [ ] Comment threads
- [ ] Trending algorithm
- [ ] Search and filters
- [ ] Categories/tags
- [ ] Dark mode
- [ ] Social sharing

## 📄 License

MIT License - Feel free to use this for your own projects!

## 🙏 Acknowledgments

Built with:
- [Next.js](https://nextjs.org/)
- [Supabase](https://supabase.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [TypeScript](https://www.typescriptlang.org/)

---

Made with ❤️ and 🔥
