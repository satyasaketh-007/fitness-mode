import { Exercise } from "./Exercise";

export type WorkoutDay = {
  dayIndex: number; // 0 = Sunday
  day: string;
  title: string;
  focus: string;
  exercises: Exercise[];
};

const EXERCISE_IMAGE_IDS: Record<string, string> = {
  "Bodyweight Squats": "photo-1517836357463-d25dfeac3438",
  "Knee Push-ups": "photo-1599058917765-a780eda07a3e",
  "Glute Bridges": "photo-1541534741688-6078c6bfb5c5",
  Plank: "photo-1594737625785-a6cbdabd333c",
  "Jumping Jacks": "photo-1541534741688-6078c6bfb5c5",
  "Wall Push-ups": "photo-1517836357463-d25dfeac3438",
  "Chair Dips": "photo-1526506118085-60ce8714f8c5",
  "Arm Circles": "photo-1534438327276-14e5300c3a48",
  Squats: "photo-1487956382158-bb926046304a",
  "Forward Lunges": "photo-1540497077202-7c8a3999166f",
  "Calf Raises": "photo-1594737625785-a6cbdabd333c",
  "Wall Sit": "photo-1546483875-ad9014c88eba",
  "High Knees": "photo-1540497077202-7c8a3999166f",
  "Regular Push-ups": "photo-1517836357463-d25dfeac3438",
  "Mountain Climbers": "photo-1544367567-0f2fcb009e0b",
  Crunches: "photo-1571019613454-1cb2f99b2d8b",
  "Leg Raises": "photo-1596357395217-80de13130e92",
  "Bicycle Crunches": "photo-1607962837359-5e7e89f86776",
  "Superman Hold": "photo-1549060279-7e168fcee0c2",
  "March in Place": "photo-1517130038641-a774d04afb3c",
  Stretching: "photo-1584735935682-2f2b69dff9d2",
};

// Use local day images from the `public/exercises` folder when available.
// Public folder files are served at the app root, e.g. `/exercises/monday.svg`.
export const DAY_IMAGE_SRC: Record<string, string> = {
  monday: "/exercises/monday.svg",
  tuesday: "/exercises/tuesday.svg",
  wednesday: "/exercises/wednesday.svg",
  thursday: "/exercises/thursday.svg",
  friday: "/exercises/friday.svg",
  saturday: "/exercises/saturday.svg",
  sunday: "/exercises/sunday.svg",
};

// Map each exercise name to the matching image file in the repo `assets/` folder.
// Import assets so Vite returns resolved URLs for dev and build.
import bodyweightSquats from "../../assets/bodyweight squats.png";
import kneePushups from "../../assets/knee pushups.png";
import gluteBridges from "../../assets/glute bridges.png";
import plankImg from "../../assets/plank.png";
import jumpingJacks from "../../assets/jumping jacks.png";
import wallPushups from "../../assets/wall pushups.png";
import chairDips from "../../assets/chair dips.png";
import armCircles from "../../assets/arm circles.png";
import squatsImg from "../../assets/squats.png";
import forwardLunges from "../../assets/forward lunges.png";
import calfRaises from "../../assets/calf raises.png";
import wallSit from "../../assets/wall sit.png";
import highKnees from "../../assets/high knees.png";
import regularPushups from "../../assets/regular pushups.png";
import mountainClimber from "../../assets/mountain climber.png";
import crunches from "../../assets/crunches.png";
import legRaises from "../../assets/leg raises.png";
import bicycleCrunches from "../../assets/bicycle crunches.png";
import supermanHold from "../../assets/superman hold.png";
import marchInPlace from "../../assets/march in place.png";
import stretching from "../../assets/stretching.png";

export const EXERCISE_ASSET_SRC: Record<string, string> = {
  "Bodyweight Squats": bodyweightSquats,
  "Knee Push-ups": kneePushups,
  "Glute Bridges": gluteBridges,
  Plank: plankImg,
  "Jumping Jacks": jumpingJacks,
  "Wall Push-ups": wallPushups,
  "Chair Dips": chairDips,
  "Arm Circles": armCircles,
  Squats: squatsImg,
  "Forward Lunges": forwardLunges,
  "Calf Raises": calfRaises,
  "Wall Sit": wallSit,
  "High Knees": highKnees,
  "Regular Push-ups": regularPushups,
  "Mountain Climbers": mountainClimber,
  Crunches: crunches,
  "Leg Raises": legRaises,
  "Bicycle Crunches": bicycleCrunches,
  "Superman Hold": supermanHold,
  "March in Place": marchInPlace,
  Stretching: stretching,
};

export function exerciseImage(imageId: string, width = 640, height = 420) {
  const photo = EXERCISE_IMAGE_IDS[imageId] ?? imageId;
  return `https://images.unsplash.com/${photo}?auto=format&fit=crop&w=${width}&h=${height}&q=80`;
}

export const WORKOUTS: WorkoutDay[] = [
  {
    dayIndex: 1,
    day: "Monday",
    title: "Full Body",
    focus: "Home bodyweight flow",
    exercises: [
      {
        id: "mon-1",
        name: "Bodyweight Squats",
        target: "3 × 15 reps",
        sets: 3,
        query: "bodyweight squats home workout",
        imageSrc: EXERCISE_ASSET_SRC["Bodyweight Squats"],
      },
      {
        id: "mon-2",
        name: "Knee Push-ups",
        target: "3 × 10 reps",
        sets: 3,
        query: "knee push ups home workout",
        imageSrc: EXERCISE_ASSET_SRC["Knee Push-ups"],
      },
      {
        id: "mon-3",
        name: "Glute Bridges",
        target: "3 × 15 reps",
        sets: 3,
        query: "glute bridges home workout",
        imageSrc: EXERCISE_ASSET_SRC["Glute Bridges"],
      },
      {
        id: "mon-4",
        name: "Plank",
        target: "3 × 20–30 sec",
        sets: 3,
        query: "plank core workout",
        imageSrc: EXERCISE_ASSET_SRC["Plank"],
      },
      {
        id: "mon-5",
        name: "Jumping Jacks",
        target: "3 × 30 reps",
        sets: 3,
        query: "jumping jacks home workout",
        imageSrc: EXERCISE_ASSET_SRC["Jumping Jacks"],
      },
    ],
  },
  {
    dayIndex: 2,
    day: "Tuesday",
    title: "Upper Body",
    focus: "Push & stability",
    exercises: [
      {
        id: "tue-1",
        name: "Wall Push-ups",
        target: "3 × 15 reps",
        sets: 3,
        query: "wall push ups upper body",
        imageSrc: EXERCISE_ASSET_SRC["Wall Push-ups"],
      },
      {
        id: "tue-2",
        name: "Knee Push-ups",
        target: "3 × 10 reps",
        sets: 3,
        query: "knee push ups upper body",
        imageSrc: EXERCISE_ASSET_SRC["Knee Push-ups"],
      },
      {
        id: "tue-3",
        name: "Chair Dips",
        target: "3 × 10 reps",
        sets: 3,
        query: "chair dips triceps",
        imageSrc: EXERCISE_ASSET_SRC["Chair Dips"],
      },
      {
        id: "tue-4",
        name: "Arm Circles",
        target: "3 × 30 sec forward & backward",
        sets: 3,
        query: "arm circles shoulders",
        imageSrc: EXERCISE_ASSET_SRC["Arm Circles"],
      },
      {
        id: "tue-5",
        name: "Plank",
        target: "3 × 30 sec",
        sets: 3,
        query: "plank core workout",
        imageSrc: EXERCISE_ASSET_SRC["Plank"],
      },
    ],
  },
  {
    dayIndex: 3,
    day: "Wednesday",
    title: "Lower Body",
    focus: "Leg strength",
    exercises: [
      {
        id: "wed-1",
        name: "Squats",
        target: "4 × 15 reps",
        sets: 4,
        query: "squats lower body",
        imageSrc: EXERCISE_ASSET_SRC["Squats"],
      },
      {
        id: "wed-2",
        name: "Forward Lunges",
        target: "3 × 10 reps / leg",
        sets: 3,
        query: "forward lunges leg workout",
        imageSrc: EXERCISE_ASSET_SRC["Forward Lunges"],
      },
      {
        id: "wed-3",
        name: "Calf Raises",
        target: "3 × 20 reps",
        sets: 3,
        query: "calf raises lower body",
        imageSrc: EXERCISE_ASSET_SRC["Calf Raises"],
      },
      {
        id: "wed-4",
        name: "Wall Sit",
        target: "3 × 30 sec",
        sets: 3,
        query: "wall sit legs",
        imageSrc: EXERCISE_ASSET_SRC["Wall Sit"],
      },
      {
        id: "wed-5",
        name: "High Knees",
        target: "3 × 30 sec",
        sets: 3,
        query: "high knees cardio",
        imageSrc: EXERCISE_ASSET_SRC["High Knees"],
      },
    ],
  },
  {
    dayIndex: 4,
    day: "Thursday",
    title: "Full Body",
    focus: "Strength & cardio",
    exercises: [
      {
        id: "thu-1",
        name: "Regular Push-ups",
        target: "3 × Max reps",
        sets: 3,
        query: "regular push ups",
        imageSrc: EXERCISE_ASSET_SRC["Regular Push-ups"],
      },
      {
        id: "thu-2",
        name: "Squats",
        target: "3 × 20 reps",
        sets: 3,
        query: "squats home workout",
        imageSrc: EXERCISE_ASSET_SRC["Squats"],
      },
      {
        id: "thu-3",
        name: "Glute Bridges",
        target: "3 × 15 reps",
        sets: 3,
        query: "glute bridges home workout",
        imageSrc: EXERCISE_ASSET_SRC["Glute Bridges"],
      },
      {
        id: "thu-4",
        name: "Mountain Climbers",
        target: "3 × 20 reps",
        sets: 3,
        query: "mountain climbers home workout",
        imageSrc: EXERCISE_ASSET_SRC["Mountain Climbers"],
      },
      {
        id: "thu-5",
        name: "Plank",
        target: "3 × 30 sec",
        sets: 3,
        query: "plank core workout",
        imageSrc: EXERCISE_ASSET_SRC["Plank"],
      },
    ],
  },
  {
    dayIndex: 5,
    day: "Friday",
    title: "Core",
    focus: "Ab strength",
    exercises: [
      {
        id: "fri-1",
        name: "Crunches",
        target: "3 × 15 reps",
        sets: 3,
        query: "crunches core workout",
        imageSrc: EXERCISE_ASSET_SRC["Crunches"],
      },
      {
        id: "fri-2",
        name: "Leg Raises",
        target: "3 × 10 reps",
        sets: 3,
        query: "leg raises abs",
        imageSrc: EXERCISE_ASSET_SRC["Leg Raises"],
      },
      {
        id: "fri-3",
        name: "Bicycle Crunches",
        target: "3 × 20 reps",
        sets: 3,
        query: "bicycle crunches abs",
        imageSrc: EXERCISE_ASSET_SRC["Bicycle Crunches"],
      },
      {
        id: "fri-4",
        name: "Plank",
        target: "3 × 40 sec",
        sets: 3,
        query: "plank core workout",
        imageSrc: EXERCISE_ASSET_SRC["Plank"],
      },
      {
        id: "fri-5",
        name: "Superman Hold",
        target: "3 × 20 sec",
        sets: 3,
        query: "superman hold back",
        imageSrc: EXERCISE_ASSET_SRC["Superman Hold"],
      },
    ],
  },
  {
    dayIndex: 6,
    day: "Saturday",
    title: "Light Cardio",
    focus: "Movement & mobility",
    exercises: [
      {
        id: "sat-1",
        name: "Jumping Jacks",
        target: "3 × 50 reps",
        sets: 3,
        query: "jumping jacks cardio",
        imageSrc: EXERCISE_ASSET_SRC["Jumping Jacks"],
      },
      {
        id: "sat-2",
        name: "High Knees",
        target: "3 × 30 sec",
        sets: 3,
        query: "high knees cardio",
        imageSrc: EXERCISE_ASSET_SRC["High Knees"],
      },
      {
        id: "sat-3",
        name: "March in Place",
        target: "5 minutes",
        sets: 1,
        query: "march in place cardio",
        imageSrc: EXERCISE_ASSET_SRC["March in Place"],
      },
      {
        id: "sat-4",
        name: "Stretching",
        target: "10 minutes",
        sets: 1,
        query: "stretching mobility",
        imageSrc: EXERCISE_ASSET_SRC["Stretching"],
      },
    ],
  },
  {
    dayIndex: 0,
    day: "Sunday",
    title: "Rest Day",
    focus: "Recovery",
    exercises: [],
  },
];

export function workoutForDayIndex(dayIndex: number) {
  return (WORKOUTS.find((w) => w.dayIndex === dayIndex) ?? WORKOUTS[0]) as WorkoutDay;
}

export function totalSets(w: WorkoutDay) {
  return w.exercises.reduce((sum, e) => sum + e.sets, 0);
}

export type BadgeDef = {
  id: string;
  name: string;
  description: string;
  requirement: (stats: {
    workouts: number;
    streak: number;
    xp: number;
    byTitle: Record<string, number>;
  }) => boolean;
};

export const BADGES: BadgeDef[] = [
  {
    id: "first-pulse",
    name: "First Pulse",
    description: "Complete your very first workout",
    requirement: (s) => s.workouts >= 1,
  },
  {
    id: "full-body-warrior",
    name: "Full Body Warrior",
    description: "Finish 4 Full Body sessions",
    requirement: (s) => (s.byTitle["Full Body"] ?? 0) >= 4,
  },
  {
    id: "upper-body-uprising",
    name: "Upper Body Uprising",
    description: "Finish 4 Upper Body sessions",
    requirement: (s) => (s.byTitle["Upper Body"] ?? 0) >= 4,
  },
  {
    id: "lower-body-hero",
    name: "Lower Body Hero",
    description: "Finish 4 Lower Body sessions",
    requirement: (s) => (s.byTitle["Lower Body"] ?? 0) >= 4,
  },
  {
    id: "core-forge",
    name: "Core Forge",
    description: "Finish 4 Core sessions",
    requirement: (s) => (s.byTitle["Core"] ?? 0) >= 4,
  },
  {
    id: "cardio-spark",
    name: "Cardio Spark",
    description: "Finish 4 Light Cardio sessions",
    requirement: (s) => (s.byTitle["Light Cardio"] ?? 0) >= 4,
  },
  {
    id: "iron-will",
    name: "Iron Will",
    description: "Hold a 7-day streak",
    requirement: (s) => s.streak >= 7,
  },
  {
    id: "unbreakable",
    name: "Unbreakable",
    description: "Hold a 30-day streak",
    requirement: (s) => s.streak >= 30,
  },
  {
    id: "xp-machine",
    name: "XP Machine",
    description: "Bank 2,000 XP",
    requirement: (s) => s.xp >= 2000,
  },
];

export type Supplement = {
  id: string;
  name: string;
  absorption: string;
  protein: string;
  bestFor: string;
  timing: string;
  accent: "primary" | "accent" | "streak";
  /** Primary goal this shake serves. */
  goal: "Weight loss / cutting" | "Weight gain / bulking" | "Both — recomposition";
  /** What it actually does. */
  use: string;
  calories: string;
  serving: string;
  avoidIf: string;
  imageSrc: string;
};

const SUPPLEMENT_IMAGE_QUERIES: Record<string, string> = {
  isolate: "whey protein isolate shake",
  concentrate: "whey protein concentrate shake",
  nitrotech: "creatine protein shake",
  casein: "casein protein shake",
  massgainer: "mass gainer shake",
  plant: "plant based protein shake",
};

export function supplementImage(imageId: string, width = 640, height = 420) {
  const query = SUPPLEMENT_IMAGE_QUERIES[imageId] ?? imageId;
  return `https://images.unsplash.com/featured/?${encodeURIComponent(query)}&auto=format&fit=crop&w=${width}&h=${height}&q=80`;
}

export const SUPPLEMENTS: Supplement[] = [
  {
    id: "isolate",
    name: "Whey Protein Isolate",
    absorption: "Rapid absorption, low fat & carbs",
    protein: "~90%+ protein",
    bestFor: "Lean muscle gain and fast recovery",
    timing: "Best post-workout",
    accent: "primary",
    goal: "Weight loss / cutting",
    use: "Filtered to strip out nearly all carbs, fat and lactose, so you get protein with almost no extra calories. Ideal when you are in a calorie deficit and want to lose fat while holding on to muscle.",
    calories: "~100–120 kcal per scoop",
    serving: "1 scoop (~25–27 g protein) in water",
    avoidIf: "Budget is tight — concentrate gives similar protein for less money",
    imageSrc: supplementImage("isolate"),
  },
  {
    id: "concentrate",
    name: "Whey Protein Concentrate",
    absorption: "Standard absorption, cost-effective",
    protein: "~70–80% protein",
    bestFor: "General daily protein supplementation",
    timing: "Any time of day",
    accent: "accent",
    goal: "Both — recomposition",
    use: "The everyday all-rounder. Keeps a little more carbs and fat than isolate, which makes it cheaper and creamier. Works for lean gaining or fat loss as long as your total daily calories are right.",
    calories: "~120–150 kcal per scoop",
    serving: "1 scoop (~22–24 g protein) in water or milk",
    avoidIf: "You are lactose intolerant — go isolate or plant-based",
    imageSrc: supplementImage("concentrate"),
  },
  {
    id: "nitrotech",
    name: "Nitro-Tech / Creatine-Enhanced Whey",
    absorption: "Whey blend fortified with creatine",
    protein: "~80%+ protein + creatine",
    bestFor: "Explosive strength, muscle volumization, power output",
    timing: "Post-workout — requires high water intake",
    accent: "streak",
    goal: "Weight gain / bulking",
    use: "Whey with added creatine monohydrate. Creatine boosts strength and pulls water into the muscle, so you look fuller and lift heavier — expect 1–2 kg of quick water weight, which is normal, not fat.",
    calories: "~140–170 kcal per scoop",
    serving: "1 scoop + 3–5 g creatine daily, with 3–4 L water",
    avoidIf: "You cannot keep water intake high, or you have kidney issues",
    imageSrc: supplementImage("nitrotech"),
  },
  {
    id: "casein",
    name: "Casein Protein",
    absorption: "Slow-digesting (6–8 hours)",
    protein: "~70–80% protein",
    bestFor: "Preventing overnight muscle breakdown",
    timing: "Before bedtime",
    accent: "primary",
    goal: "Both — recomposition",
    use: "Forms a gel in the stomach and drips amino acids out for hours. Great as a night-time shake, and it keeps you full for a long time — useful on a cut to kill late-night hunger.",
    calories: "~110–140 kcal per scoop",
    serving: "1 scoop in milk, 30–60 min before bed",
    avoidIf: "You want a fast post-workout shake — whey is better there",
    imageSrc: supplementImage("casein"),
  },
  {
    id: "massgainer",
    name: "Mass Gainer",
    absorption: "High calories, high carbohydrates + protein",
    protein: "~20–30% protein, carb-dominant",
    bestFor: "Hardgainers struggling to gain weight or size",
    timing: "Between meals / post-workout",
    accent: "accent",
    goal: "Weight gain / bulking",
    use: "Purely a calorie tool — one serving can add 500–1250 kcal. Only use it if you genuinely cannot eat enough food to gain weight. Never use it for fat loss; it will make you gain fat fast.",
    calories: "~500–1250 kcal per serving",
    serving: "1 serving in milk, between meals",
    avoidIf: "You are trying to lose fat or already gaining weight easily",
    imageSrc: supplementImage("massgainer"),
  },
  {
    id: "plant",
    name: "Plant-Based Protein (Pea / Soy / Rice)",
    absorption: "Hypoallergenic and dairy-free",
    protein: "~75–85% protein",
    bestFor: "Vegans, vegetarians, dairy-sensitive individuals",
    timing: "Any time of day",
    accent: "streak",
    goal: "Weight loss / cutting",
    use: "Dairy-free protein from peas, soy or brown rice. Higher in fibre, so it digests slower and feels filling — handy on a cut. Look for a pea + rice blend so the amino acid profile is complete.",
    calories: "~110–140 kcal per scoop",
    serving: "1 scoop (~20–24 g protein) in water or plant milk",
    avoidIf: "You dislike the grainy texture — whey blends smoother",
    imageSrc: supplementImage("plant"),
  },
];
