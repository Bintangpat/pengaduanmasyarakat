Untuk mengimplementasikan database **MongoDB** menggunakan **Mongoose** dan **TypeScript**, kita akan menggunakan pendekatan modular. Setiap entitas memiliki file skema tersendiri yang mencakup **Interface**, **Zod Schema** (untuk validasi API), dan **Mongoose Model**.

Berikut adalah struktur folder yang disarankan:
```text
src/
  models/
    User.ts
    Complaint.ts
    Response.ts
    News.ts
    Comment.ts
    Event.ts
```

---

### 1. User Schema (`models/User.ts`)
```typescript
import { Schema, model, Document } from 'mongoose';
import { z } from 'zod';

// Zod Validation Schema
export const UserZodSchema = z.object({
  name: z.string().min(3),
  email: z.string().email(),
  role: z.enum(['user', 'admin']).default('user'),
  oauthId: z.string().optional(),
});

// TypeScript Interface
export interface IUser extends Document {
  name: string;
  email: string;
  role: 'user' | 'admin';
  oauthId?: string;
}

const userSchema = new Schema<IUser>({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
  oauthId: { type: String },
}, { timestamps: true });

export const User = model<IUser>('User', userSchema);
```

### 2. Complaint Schema (`models/Complaint.ts`)
```typescript
import { Schema, model, Document, Types } from 'mongoose';
import { z } from 'zod';

export const ComplaintStatusEnum = ["Belum dibaca", "Sedang ditinjau", "Proses", "Selesaikan Pengaduan", "Selesai"] as const;

export const ComplaintZodSchema = z.object({
  userId: z.string(),
  title: z.string().max(100),
  content: z.string(),
  status: z.enum(ComplaintStatusEnum).default("Belum dibaca"),
});

export interface IComplaint extends Document {
  userId: Types.ObjectId;
  title: string;
  content: string;
  status: typeof ComplaintStatusEnum[number];
}

const complaintSchema = new Schema<IComplaint>({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  content: { type: String, required: true },
  status: { type: String, enum: ComplaintStatusEnum, default: "Belum dibaca" },
}, { timestamps: true });

export const Complaint = model<IComplaint>('Complaint', complaintSchema);
```

### 3. Response Schema (`models/Response.ts`)
```typescript
import { Schema, model, Document, Types } from 'mongoose';
import { z } from 'zod';

export const ResponseZodSchema = z.object({
  complaintId: z.string(),
  adminId: z.string(),
  message: z.string(),
});

export interface IResponse extends Document {
  complaintId: Types.ObjectId;
  adminId: Types.ObjectId;
  message: string;
}

const responseSchema = new Schema<IResponse>({
  complaintId: { type: Schema.Types.ObjectId, ref: 'Complaint', required: true },
  adminId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  message: { type: String, required: true },
}, { timestamps: true });

export const Response = model<IResponse>('Response', responseSchema);
```

### 4. News & Comment Schema (`models/News.ts`)
*Menggunakan dua model dalam satu file jika relasinya sangat erat, namun tetap modular.*

```typescript
import { Schema, model, Document, Types } from 'mongoose';
import { z } from 'zod';

// --- NEWS ---
export interface INews extends Document {
  title: string;
  content: string;
  authorId: Types.ObjectId;
}

const newsSchema = new Schema<INews>({
  title: { type: String, required: true },
  content: { type: String, required: true },
  authorId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
}, { timestamps: true });

export const News = model<INews>('News', newsSchema);

// --- COMMENT ---
export interface IComment extends Document {
  newsId: Types.ObjectId;
  userId: Types.ObjectId;
  commentText: string;
}

const commentSchema = new Schema<IComment>({
  newsId: { type: Schema.Types.ObjectId, ref: 'News', required: true },
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  commentText: { type: String, required: true },
}, { timestamps: true });

export const Comment = model<IComment>('Comment', commentSchema);
```

### 5. Event & Visitor Schema (`models/Event.ts`)
```typescript
import { Schema, model, Document, Types } from 'mongoose';
import { z } from 'zod';

export const EventStatusEnum = ["akan datang", "saat ini", "sudah selesai"] as const;

export interface IEvent extends Document {
  title: string;
  date: Date;
  status: typeof EventStatusEnum[number];
  visitors: Types.ObjectId[]; // Referensi ke User
}

const eventSchema = new Schema<IEvent>({
  title: { type: String, required: true },
  date: { type: Date, required: true },
  status: { type: String, enum: EventStatusEnum, default: "akan datang" },
  visitors: [{ type: Schema.Types.ObjectId, ref: 'User' }]
}, { timestamps: true });

export const Event = model<IEvent>('Event', eventSchema);
```

---

### Key Points Implementation:
1.  **Zod Integration:** Setiap file menyediakan `ZodSchema` yang bisa kamu impor di **Express Middleware** untuk memvalidasi `req.body` sebelum masuk ke database.
2.  **Strict Typing:** Interface TypeScript memastikan tidak ada *property* yang salah panggil saat melakukan *coding* di Frontend (Next.js) maupun Backend.
3.  **Relational NoSQL:** Menggunakan `Types.ObjectId` dan `ref` untuk memudahkan penggunaan `.populate()` (seperti JOIN di SQL).
4.  **Modularitas:** Jika suatu saat ada perubahan pada status Pengaduan, kamu cukup mengubah `ComplaintStatusEnum` di satu file saja.