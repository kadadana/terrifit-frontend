import { ExerciseType, Gender, MuscleGroup } from "@/types/common/enum";
import { ExerciseView } from "@/types/views/exercise";
import { PostView } from "@/types/views/post";
import { ProfileView } from "@/types/views/profile";
import { ProgramActivityView } from "@/types/views/program-activity";
import { ProgramView } from "@/types/views/ProgramView";

export const MOCK_PROGRAMS: ProgramActivityView[] = [
  {
    id: "blabla1",
    programId: "PROG-104",
    isDone: false,
    date: new Date("2026-04-16"),
  },
  {
    id: "blabla2",
    programId: "PROG-103",
    isDone: false,
    date: new Date("2026-04-15"),
  },
  {
    id: "blabla3",
    programId: "PROG-102",
    isDone: true,
    date: new Date("2026-04-14"),
  },
  {
    id: "blabla4",
    programId: "PROG-101",
    isDone: true,
    date: new Date("2026-04-13"),
  },
];

export const MOCK_POSTS: PostView[] = [
  {
    id: "001",
    userId: "001421",
    userName: "kadddi",
    content: "barbell curl",
    likes: 5,
    commentCount: 4,
    createdAt: new Date(Date.now() - 60 * 60 * 1000),
  },
  {
    id: "002",
    userId: "001421",
    userName: "kadddi",
    content: "gel",
    likes: 5,
    commentCount: 4,
    createdAt: new Date(Date.now() - 62 * 60 * 1000),
  },
  {
    id: "003",
    userId: "001421",
    userName: "kadddi",
    content: "leg press",
    likes: 5,
    commentCount: 4,
    createdAt: new Date(Date.now() - 64 * 60 * 1000),
  },
  {
    id: "004",
    userId: "001421",
    userName: "kadddi",
    content: "dumbbell curl",
    likes: 5,
    commentCount: 4,
    createdAt: new Date(Date.now() - 2 * 60 * 1000),
  },
];

export const MOCK_EXPLORE: ProgramView[] = [
  {
    id: "ITEM-1",
    name: "Push Day Hypertrophy",
    description: "baba program",
    owner: {
      id: "gasg",
      username: "gymrat_kadir",
    },
    saveCount: 5325,
    picDir: "agasga",
    createdAt: new Date(Date.now() - 2 * 60 * 1000),
    isPublic: true,
    workouts: [],
  },
  {
    id: "ITEM-2",
    name: "Full Body Essentials",
    description: "baba program",
    owner: {
      id: "gasg",
      username: "gymrat_kadir",
    },
    saveCount: 42,
    picDir: "agasga",
    createdAt: new Date(Date.now() - 2 * 60 * 1000),
    isPublic: true,
    workouts: [],
  },
  {
    id: "ITEM-3",
    name: "Leg Day Madness",
    description: "baba program",
    owner: {
      id: "gasg",
      username: "gymrat_kadir",
    },
    saveCount: 4,
    picDir: "agasga",
    createdAt: new Date(Date.now() - 56 * 60 * 1000),
    isPublic: true,
    workouts: [],
  },
  {
    id: "ITEM-4",
    name: "Upper Body Power",
    description: "baba program",
    owner: {
      id: "gasg",
      username: "gymrat_kadir",
    },
    saveCount: 45,
    picDir: "agasga",
    createdAt: new Date(Date.now() - 21 * 60 * 1000),
    isPublic: true,
    workouts: [],
  },
  {
    id: "ITEM-5",
    name: "Aesthetic Abs 101",
    description: "baba program",
    owner: {
      id: "gasg",
      username: "gymrat_kadir",
    },
    saveCount: 12,
    picDir: "agasga",
    createdAt: new Date(Date.now() - 216 * 60 * 1000),
    isPublic: true,
    workouts: [],
  },
];

export const MOCK_YOURS: ProgramView[] = [
  {
    id: "MY-1",
    name: "Yoldash Projesi Antrenmanı",
    description: "baba program",
    owner: {
      id: "gasg",
      username: "gymrat_kadir",
    },
    saveCount: 664,
    picDir: "agasga",
    createdAt: new Date(Date.now() - 2 * 60 * 1000),
    isPublic: true,
    workouts: [],
  },
  {
    id: "MY-2",
    name: "Beykent Uni Gym V1",
    description: "baba program",
    owner: {
      id: "gasg",
      username: "gymrat_kadir",
    },
    saveCount: 879,
    picDir: "agasga",
    createdAt: new Date(Date.now() - 2 * 60 * 1000),
    isPublic: true,
    workouts: [],
  },
  {
    id: "MY-3",
    name: "Heavy Squat Focus",
    description: "baba program",
    owner: {
      id: "gasg",
      username: "gymrat_kadir",
    },
    saveCount: 6565,
    picDir: "agasga",
    createdAt: new Date(Date.now() - 2 * 60 * 1000),
    isPublic: true,
    workouts: [],
  },
  {
    id: "MY-4",
    name: "Halısaha Öncesi Isınma",
    description: "baba program",
    owner: {
      id: "gasg",
      username: "gymrat_kadir",
    },
    saveCount: 532,
    picDir: "agasga",
    createdAt: new Date(Date.now() - 2 * 60 * 1000),
    isPublic: false,
    workouts: [],
  },
  {
    id: "MY-5",
    name: "Full Body Mobility",
    description: "baba program",
    owner: {
      id: "gasg",
      username: "gymrat_kadir",
    },
    saveCount: 5121,
    picDir: "agasga",
    createdAt: new Date(Date.now() - 2 * 60 * 1000),
    isPublic: true,
    workouts: [],
  },
];

export const MOCK_PROGRAM_DETAILS: ProgramView = {
  id: "PROG-101",
  name: "Upper Body Power",
  description:
    "Focus on heavy compound movements for maximum hypertrophy and strength gains in the upper chain.",
  owner: {
    id: "user-1",
    username: "asgasgsfg",
  },
  saveCount: 5,
  picDir: "blabla",
  createdAt: new Date(),
  isPublic: true,
  workouts: [
    {
      id: "w1",
      programId: "PROG-101",
      exerciseId: "21058",
      exerciseName: "Incline Barbell Bench Press",
      set: 4,
      rep: 10,
      weight: 60,
      rest: 90,
      sortOrder: 1,
    },
    {
      id: "w2",
      programId: "PROG-101",
      exerciseId: "21059",
      exerciseName: "Dumbbell Shoulder Press",
      set: 3,
      rep: 12,
      weight: 22.5,
      rest: 60,
      sortOrder: 2,
    },
    {
      id: "w3",
      programId: "PROG-101",
      exerciseId: "21060",
      exerciseName: "Weighted Dips",
      set: 3,
      rep: 8,
      weight: 15,
      rest: 60,
      sortOrder: 3,
    },
    {
      id: "w4",
      programId: "PROG-101",
      exerciseId: "21061",
      exerciseName: "Lateral Raises",
      set: 4,
      rep: 15,
      weight: 10,
      rest: 45,
      sortOrder: 4,
    },
    {
      id: "w5",
      programId: "PROG-101",
      exerciseId: "21062",
      exerciseName: "Triceps Pushdown (Cable)",
      set: 3,
      rep: 12,
      weight: 35,
      rest: 45,
      sortOrder: 5,
    },
    {
      id: "w6",
      programId: "PROG-101",
      exerciseId: "21063",
      exerciseName: "Push Ups (to Failure)",
      set: 2,
      rep: 0,
      weight: 0,
      rest: 60,
      sortOrder: 6,
    },
  ],
};

export const MOCK_PROFILE: ProfileView = {
  id: "asgasgjask",
  username: "gymrat",
  bio: "allah",
  avatarUrl: "gjsakgsjak",
  gender: Gender.MALE,
  birthDate: new Date("2001-04-13"),
  height: 180,
  weight: 80,
  programs: [...MOCK_YOURS, ...MOCK_EXPLORE],
};

export const MOCK_EXERCISES: ExerciseView[] = [
  {
    id: "1",
    name: "Bench Press",
    category: "Strength",
    muscleGroup: MuscleGroup.CHEST,
    type: ExerciseType.REPETITION,
    description:
      "The king of upper body exercises. Keep your feet planted and back slightly arched.",
    animation: "bench_press_anim",
  },
  {
    id: "2",
    name: "Pull Ups",
    category: "Strength",
    muscleGroup: MuscleGroup.BACK,
    type: ExerciseType.REPETITION,
    description:
      "Focus on pulling with your elbows and squeezing your shoulder blades at the top.",
    animation: "pull_ups_anim",
  },
  {
    id: "3",
    name: "Barbell Squat",
    category: "Strength",
    muscleGroup: MuscleGroup.LEGS,
    type: ExerciseType.REPETITION,
    description:
      "Keep your core tight and descend until thighs are parallel to the floor.",
    animation: "squat_anim",
  },
  {
    id: "4",
    name: "Overhead Press",
    category: "Strength",
    muscleGroup: MuscleGroup.SHOULDERS,
    type: ExerciseType.REPETITION,
    description:
      "Drive the weight vertically while keeping your glutes engaged to protect your lower back.",
    animation: "overhead_press_anim",
  },
  {
    id: "5",
    name: "Barbell Bicep Curls",
    category: "Strength",
    muscleGroup: MuscleGroup.ARMS,
    type: ExerciseType.REPETITION,
    description:
      "Keep your elbows pinned to your sides and avoid using momentum.",
    animation: "bicep_curls_anim",
  },
  {
    id: "6",
    name: "Plank",
    category: "Stability",
    muscleGroup: MuscleGroup.CORE,
    type: ExerciseType.TIME,
    description:
      "Maintain a straight line from head to heels. Don't let your hips sag.",
    animation: "plank_anim",
  },
];
