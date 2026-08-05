# FitPulse Daily

Build a modern, highly interactive, responsive Web App called "FitPulse" designed for at-home fitness tracking, workout guidance, daily reminders, and nutrition education. 

### 1. Visual & Tech Stack Requirements

- Theme: Dark mode by default with vibrant neon accents (Electric Blue, Emerald Green, and Neon Red for streak highlights).

- UI Components: Clean card layouts, interactive modals, circular progress bars, and high-contrast typography.

- Media Handling: Use dynamic Unsplash image placeholders (querying exercise names like "pushups workout", "squats fitness") for every single exercise card.

- Notifications: Implement web browser notifications for daily workout reminders.

---

### 2. Core Features & Architecture

#### A. Interactive Calendar & Habit Tracker

- Display a monthly calendar view showing past, present, and upcoming days.

- Mark completed days with a green checkmark or glowing highlight.

- Implement a "Current Streak" (e.g., 🔥 5-Day Streak) counter and a "Total Workouts Completed" metric.

- Streak Freeze Feature: Allow 1 missed day per month without breaking the visual streak.

#### B. 6-Day Home Workout Engine

Include a daily view that auto-selects the day's workout based on the real-time calendar day (with the option to manually swap days). Each exercise card must feature:

1. Exercise Name

2. Target Sets, Reps, or Hold Times

3. Exercise Image (Dynamic fitness stock photo)

4. Interactive "Mark Set Complete" checkboxes

5. Built-in Rest Timer: Auto-trigger a 45-second countdown modal after completing each set.

*Workout Schedule Data:*

- Monday (Chest & Triceps): Push-ups (4 × 12–15), Wide push-ups (3 × 12), Diamond push-ups (3 × 10), Chair dips (3 × 12), Plank (3 × 45–60 sec)

- Tuesday (Back & Biceps): Pull-ups / Doorway Rows (4 × Max), Inverted rows (under a sturdy table) (3 × 10), Backpack rows (4 × 12), Backpack curls (3 × 12), Superman hold (3 × 30 sec)

- Wednesday (Legs): Squats (4 × 20), Bulgarian split squats (3 × 12/leg), Lunges (3 × 15/leg), Calf raises (4 × 25), Wall sit (3 × 60 sec)

- Thursday (Shoulders): Pike push-ups (4 × 10), Shoulder taps (3 × 20), Backpack overhead press (3 × 12), Lateral raises (water bottles) (3 × 15), Front raises (3 × 15)

- Friday (Arms): Diamond push-ups (3 × 12), Backpack curls (4 × 12), Chair dips (3 × 15), Hammer curls (water bottles/backpack) (3 × 12), Forearm curls (3 × 20)

- Saturday (Abs & Cardio): Leg raises (3 × 15), Bicycle crunches (3 × 20), Russian twists (3 × 20), Mountain climbers (3 × 30 sec), Burpees (3 × 12), Plank (3 × 60 sec)

- Sunday (Rest & Recovery): Active recovery guide with a 15–20 minute full-body stretching timer.

---

#### C. Gamification & Unique Ideas

- XP System: Award 100 XP per completed workout. Unlocking badges like "Chest Master", "Leg Day Hero", or "Iron Will".

- Water Intake Tracker: Quick-add buttons (+250ml, +500ml) toward a daily 3–4 Liter goal.

---

#### D. Nutrition & Protein Supplementation Guide

Create a dedicated "Nutrition & Diet" tab featuring high-protein diet tips and an interactive Protein Supplement Breakdown.

1. Daily Diet Guidelines:

   - Target Protein: 1.6–2.2 g of protein per kg of body weight daily.

   - Vegetarian Sources: Dal, paneer, milk, curd, soy chunks, tofu, chickpeas, and beans.

   - Hydration: 3–4 liters of water daily (critical when taking performance supplements like Creatine or Nitro-Tech).

   - Recovery: 7.5–9 hours of sleep per night for optimal muscle protein synthesis.

2. Protein Shake & Supplement Breakdown (Tabular / Card View):

   - Whey Protein Isolate: Rapid absorption, low fat/carbs (~90%+ protein). Best post-workout for lean muscle gain and fast recovery.

   - Whey Protein Concentrate: Standard absorption, cost-effective (~70–80% protein). Best for general daily protein supplementation.

   - Nitro-Tech / Creatine-Enhanced Whey: Whey blend fortified with Creatine. Best for explosive strength, muscle volumization, and power output (Requires high water intake).

   - Casein Protein: Slow-digesting (6–8 hours). Best taken before bedtime to prevent overnight muscle breakdown.

   - Mass Gainer: High calories, high carbohydrates + protein. Best for hardgainers struggling to gain weight or build size.

   - Plant-Based Protein (Pea/Soy/Rice): Hypoallergenic and dairy-free. Best for vegans, vegetarians, or dairy-sensitive individuals.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/5426988a-a2f9-4180-ba0e-a8356c2a79e0).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

