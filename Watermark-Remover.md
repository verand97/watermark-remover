# Watermark Remover

You are a Senior Full Stack Engineer, AI Engineer, UI/UX Designer, and Software Architect.

Build a production-ready SaaS web application called **Watermark Remover**, an AI-powered platform that allows users to remove watermarks, logos, subtitles, timestamps, and unwanted objects from videos that they own or have permission to edit.

The final result must feel like a premium desktop-grade application similar to Linear, Vercel Dashboard, Framer, Figma, and Stripe.

---

# Design System

Create a futuristic cyber-modern interface.

Primary Color Palette

• Charcoal : #1A1A1D
• Dark Surface : #24262B
• Neon Purple : #A855F7
• Lime Green : #A3FF12
• White : #FFFFFF
• Secondary Text : #B5B5B5

Use these colors consistently across the entire application.

Style Requirements

- Glassmorphism
- Soft blur
- Frosted cards
- Neon glow
- Rounded 20px
- Large spacing
- Premium typography
- Floating panels
- Animated gradients
- Smooth transitions
- Modern shadows
- Beautiful hover animations
- Clean UI
- Fully Responsive
- Dark Theme Only

The application should immediately look premium without requiring redesign.

---

# Tech Stack

Frontend

- Next.js 15
- React
- TypeScript
- Tailwind CSS
- App Router
- Shadcn UI
- Framer Motion
- Zustand
- React Dropzone
- React Player
- Lucide Icons

Backend

- Node.js
- Next.js API Routes
- FFmpeg
- Redis Queue
- BullMQ
- PostgreSQL
- Prisma ORM

Authentication

- JWT
- Google OAuth
- GitHub OAuth

Deployment Ready

- Docker
- Nginx
- Cloudflare
- HTTPS
- CDN

---

# Landing Page

Create a premium landing page with:

Hero Section

Headline

Remove Video Watermarks with AI

Subtitle

Upload your own video and remove logos, subtitles, timestamps, or unwanted objects using advanced AI-powered video restoration.

CTA Buttons

- Upload Video
- Try Demo

Include an animated hero illustration showing:

Original Video
↓

AI Processing
↓

Clean Video

Background should contain animated neon gradients and subtle particles.

---

# Upload Section

Large drag & drop area.

Support

- MP4
- MOV
- AVI
- MKV
- WEBM

Maximum file size

2GB

Display upload animation.

---

# Video Editor

After upload, open a professional editing workspace.

Include

Video Preview

Timeline

Frame Navigation

Zoom

Brush Selection

Erase

Rectangle Selection

Polygon Selection

Undo

Redo

Play

Pause

Frame by Frame

Keyboard Shortcuts

The editor should resemble professional video editing software.

---

# AI Settings Panel

Sidebar on the right.

Options

AI Model

- Standard
- Fast
- High Quality
- Logo Removal
- Subtitle Removal
- Object Removal

Export Quality

- 720P
- 1080P
- 2K
- 4K

Controls

AI Strength

Edge Refinement

Motion Preservation

Temporal Consistency

All controls use premium sliders.

---

# Processing Screen

Display beautiful progress animations.

Stages

Uploading

Analyzing Frames

Detecting Watermark

AI Video Inpainting

Frame Reconstruction

Rendering

Encoding

Complete

Display:

Progress Circle

Progress Bar

Estimated Time Remaining

GPU Status

---

# Result Screen

Display

Before

After

Comparison Slider

Buttons

Download

Share

Copy Link

Delete Project

New Project

---

# Dashboard

Create authenticated dashboard.

Sidebar

Dashboard

Projects

Recent Videos

History

Storage

Billing

API Keys

Settings

Profile

---

# History

Display all processed videos.

Columns

Video Name

Created Date

Resolution

Status

Download

Delete

Search

Pagination

---

# Pricing

Free

- 3 Videos
- 720P

Pro

Unlimited Videos

4K Export

Faster Queue

Priority Processing

Business

Unlimited

API Access

Team Members

Dedicated GPU

---

# Developer API

Create REST API documentation.

POST

/api/remove-watermark

Return

status

download_url

processing_time

---

# AI Features

Support AI-based removal for:

Logo

Watermark

Subtitle

Timestamp

TV Channel Logo

Object Removal

Text Removal

People Removal

Background Cleanup

Use FFmpeg for preprocessing and AI video inpainting for restoring removed regions while maintaining temporal consistency between frames.

---

# UX

Include

Autosave

Processing Queue

Notification Center

Recent Projects

Keyboard Shortcuts

Drag and Drop

Smooth Loading

Loading Skeletons

Toast Notifications

Dark Mode

Animations

Responsive Design

Micro-interactions

---

# Footer

Privacy Policy

Terms

API

Documentation

Discord

GitHub

Support

---

# Performance

Target

Lighthouse Score 95+

SEO Optimized

Fast Loading

Lazy Loading

Image Optimization

Code Splitting

Server Components

Streaming

Caching

---

# Accessibility

ARIA Labels

Keyboard Navigation

High Contrast Support

Focus Indicators

Screen Reader Friendly

---

# Disclaimer

The application must clearly state that it is intended only for editing videos owned by the user or for which the user has permission to edit. It must not encourage or facilitate copyright infringement or unauthorized removal of watermarks from third-party content.

---

Generate the complete production-ready project including:

- Folder Structure
- Components
- Layouts
- Database Schema
- API Routes
- Authentication
- Dashboard
- Landing Page
- Video Editor
- AI Processing Flow
- Pricing
- Settings
- Reusable Components
- Responsive Design
- Clean Code Architecture
- Best Practices

The project should be modular, scalable, maintainable, and production-ready.
