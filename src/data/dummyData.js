import { uid, daysAgo } from '../utils/storage';
export const CATEGORIES = ['Strength', 'Cardio', 'Core', 'Flexibility'];
export const MUSCLES = ['Chest', 'Back', 'Legs', 'Shoulders', 'Arms', 'Core', 'Full Body'];
export const EXERCISES = [
  ['Bench Press', 'Strength', 'Chest', 'Barbell', 'Intermediate', 'Lie on a bench, lower the bar to your chest and press it up.'],
  ['Incline Dumbbell Press', 'Strength', 'Chest', 'Dumbbells', 'Intermediate', 'Press dumbbells up on a 30 degree incline bench.'],
  ['Push-Up', 'Strength', 'Chest', 'Bodyweight', 'Beginner', 'Keep your body straight and lower your chest to the floor.'],
  ['Deadlift', 'Strength', 'Back', 'Barbell', 'Advanced', 'Lift the bar from the floor to hip height with a flat back.'],
  ['Pull-Up', 'Strength', 'Back', 'Pull-up bar', 'Intermediate', 'Hang from a bar and pull your chin above it.'],
  ['Barbell Row', 'Strength', 'Back', 'Barbell', 'Intermediate', 'Hinge forward and row the bar to your lower ribs.'],
  ['Squat', 'Strength', 'Legs', 'Barbell', 'Intermediate', 'Bar on upper back, squat down until thighs are parallel.'],
  ['Lunges', 'Strength', 'Legs', 'Dumbbells', 'Beginner', 'Step forward and lower the back knee towards the floor.'],
  ['Overhead Press', 'Strength', 'Shoulders', 'Barbell', 'Intermediate', 'Press the bar from shoulders to overhead.'],
  ['Lateral Raise', 'Strength', 'Shoulders', 'Dumbbells', 'Beginner', 'Raise dumbbells out to the sides to shoulder height.'],
  ['Bicep Curl', 'Strength', 'Arms', 'Dumbbells', 'Beginner', 'Curl dumbbells up without swinging your body.'],
  ['Tricep Dips', 'Strength', 'Arms', 'Bench', 'Beginner', 'Lower and raise your body using your triceps.'],
  ['Plank', 'Core', 'Core', 'Bodyweight', 'Beginner', 'Hold a straight body line on forearms and toes.'],
  ['Hanging Leg Raise', 'Core', 'Core', 'Pull-up bar', 'Advanced', 'Raise straight legs to hip height while hanging.'],
  ['Running', 'Cardio', 'Full Body', 'None', 'Beginner', 'Steady running to build endurance and burn calories.'],
  ['Rowing Machine', 'Cardio', 'Full Body', 'Rowing machine', 'Intermediate', 'Full body low impact cardio on the rower.'],
  ['Burpees', 'Cardio', 'Full Body', 'Bodyweight', 'Advanced', 'Squat, kick back to plank, push-up, then jump up.'],
  ['Hamstring Stretch', 'Flexibility', 'Legs', 'Bodyweight', 'Beginner', 'Reach towards your toes with straight legs.'],
].map(([name, category, muscle, equipment, level, desc]) => ({ name, category, muscle, equipment, level, desc }));

export const makeSample = () => [
  [13, 'Chest Day', 'Strength', 55, [['Bench Press', [[60, 10], [65, 8], [70, 6]]], ['Push-Up', [[0, 15], [0, 12]]]]],
  [11, 'Morning Run', 'Cardio', 35, [['Running', [[0, 1]]]]],
  [9, 'Leg Day', 'Strength', 60, [['Squat', [[80, 8], [90, 6], [90, 6]]], ['Lunges', [[16, 12], [16, 12]]]]],
  [6, 'Push Day', 'Strength', 58, [['Bench Press', [[65, 10], [70, 8], [75, 6]]], ['Overhead Press', [[40, 10], [45, 8]]]]],
  [4, 'Back and Biceps', 'Strength', 50, [['Deadlift', [[100, 5], [110, 5]]], ['Pull-Up', [[0, 8], [0, 7]]], ['Bicep Curl', [[14, 12], [14, 10]]]]],
  [2, 'Core and Cardio', 'Core', 40, [['Plank', [[0, 1], [0, 1]]], ['Rowing Machine', [[0, 1]]]]],
  [0, 'Chest Day', 'Strength', 62, [['Bench Press', [[70, 10], [75, 8], [80, 5]]], ['Incline Dumbbell Press', [[24, 10], [24, 9]]]]],
].map(([ago, name, category, duration, ex]) => ({
  id: uid(), name, date: daysAgo(ago), category, duration,
  exercises: ex.map(([n, s]) => ({ id: uid(), name: n, sets: s.map(([weight, reps]) => ({ weight, reps })) }))
}));
