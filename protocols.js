// PEAK PHYSIQUE PROTOCOL - May 10 to June 1, 2026
// 22 Days to Peak Conditioning

const protocols = {
    chest: {
        workout: `
            <h3>Day 1: Chest & Triceps</h3>
            <p><strong>Fasted Cardio:</strong> 30-45 min steady-state upon waking</p>
            <p><strong>Rest Periods:</strong> 60 seconds strict</p>
            <p><strong>Tempo:</strong> 1-second peak squeeze → 3-second negative → NO joint lockout</p>
            <ul>
                <li>Panatta Incline Press: 4 sets x 10-12 reps</li>
                <li>Panatta Flat Press (or Smith Machine): 4 sets x 10-12 reps</li>
                <li>Flat Cable Flyes: 4 sets x 10-12 reps</li>
                <li>Lower Chest Cable Crossovers: 4 sets x 10-12 reps</li>
                <li>Triangle (V-Bar) Tricep Pushdowns: 4 sets x 10-12 reps</li>
                <li>Skull Crushers (EZ-Bar or DB): 4 sets x 10-12 reps</li>
                <li>Cable Tricep Kickbacks: 4 sets x 10-12 reps</li>
            </ul>
            <p><strong>AB ROUTINE:</strong> Hanging Leg Raises (3xF) + Rope Crunches (3x15-20) + Vacuums (3x20s)</p>
        `,
        diet: `
            <div class="meal-time">
                <strong>🔥 MEAL 1: Energy Anchor (Moderate Day)</strong>
                <ul>
                    <li>Zero-carb protein (egg whites/lean beef)</li>
                    <li>Cucumbers + tomatoes</li>
                    <li>1 tbsp MCT oil for sustained energy</li>
                    <li>Digestive Enzymes (1 serving)</li>
                </ul>
            </div>
            <div class="meal-time">
                <strong>💪 POST-WORKOUT: Recovery Mix</strong>
                <ul>
                    <li>2 scoops Dymatize ISO100</li>
                    <li>1.5 scoops Cream of Rice</li>
                    <li>Pinch of sea salt</li>
                </ul>
            </div>
            <div class="meal-time">
                <strong>🌙 LAST MEAL: The Dry-Down</strong>
                <ul>
                    <li>300-400ml egg whites (+ 1 whole egg if needed)</li>
                    <li>Large salad (cucumbers/spinach)</li>
                    <li>1 tbsp apple cider vinegar</li>
                    <li>ZERO bread or starchy carbs</li>
                </ul>
            </div>
            <p><strong>Daily Total:</strong> <span class="highlight">2,050 calories STRICT</span></p>
            <p><strong>Water:</strong> 4-5 liters with electrolyte support</p>
            <p><strong>Sodium:</strong> 2-3g split across meals + potassium-rich foods</p>
        `,
        supplements: `
            <ul>
                <li><strong>Morning:</strong> Start hydration</li>
                <li><strong>With Meal 1:</strong> Digestive Enzymes (1 serving)</li>
                <li><strong>During Training:</strong> Intra-Workout Mix (2.5 scoops Max Muscle + 10g Creatine) in 1.5L water + pinch salt</li>
                <li><strong>Post-Workout:</strong> Dymatize ISO100 (2 scoops) with Cream of Rice</li>
                <li><strong>Daily:</strong> Taurine (10g - ESSENTIAL with Clen cycle)</li>
                <li><strong>Daily:</strong> Vitamin C (2g - cortisol management)</li>
                <li><strong>Before Bed:</strong> Magnesium Glycinate (400mg - sleep + anti-cramp)</li>
            </ul>
        `,
        saltIntake: `
            <p><strong>Daily Sodium Target:</strong> <span class="highlight">2,000-3,000mg</span></p>
            <ul>
                <li>Split 2-3g sodium across all meals</li>
                <li>Add potassium-rich foods (bananas, spinach)</li>
                <li>Pinch of salt in intra-workout drink (1.5L)</li>
            </ul>
            <p><strong>Hydration:</strong> <span class="highlight">4-5 liters daily</span></p>
            <ul>
                <li>ADJUSTED from 6L to prevent hyponatremia</li>
                <li>Electrolyte support throughout the day</li>
                <li>Monitor resting heart rate (stay below 110 bpm)</li>
            </ul>
            <p><strong>⚠️ Safety:</strong> Check resting HR daily. Monitor BP every 3 days during Clen cycle.</p>
        `
    },

    back: {
        workout: `
            <h3>Day 2: Back & Biceps</h3>
            <p><strong>Fasted Cardio:</strong> 30-45 min steady-state upon waking</p>
            <p><strong>Rest Periods:</strong> 75-90 seconds</p>
            <p><strong>Tempo:</strong> 1-second peak squeeze → 3-second negative → NO joint lockout</p>
            <ul>
                <li>Lat Pulldowns: 3 sets x 10-12 reps</li>
                <li>Close-Grip Panatta Row Machine: 3 sets x 10-12 reps</li>
                <li>Close-Grip Seated Cable Row: 3 sets x 10-12 reps</li>
                <li>Wide-Grip Pull-ups: 3 sets x 10-12 reps</li>
                <li>Hyper Extensions: 4 sets x 15-20 reps</li>
                <li>Barbell Shrugs (Traps): 3 sets x 15-20 reps</li>
                <li>EZ-Bar Curls: 3 sets x 10-12 reps</li>
                <li>Alternating DB Curls: 3 sets x 10-12 reps</li>
                <li>Rope Hammer Curls: 3 sets x 10-12 reps</li>
                <li>Wrist Curls: 3 sets x 10-12 reps</li>
            </ul>
            <p><strong>AB ROUTINE:</strong> Hanging Leg Raises (3xF) + Rope Crunches (3x15-20) + Vacuums (3x20s)</p>
        `,
        diet: `
            <div class="meal-time">
                <strong>🔥 MEAL 1: Energy Anchor (HIGH-VOLUME Day)</strong>
                <ul>
                    <li>80g pasta</li>
                    <li>200g lean protein</li>
                    <li>400mg Chromium</li>
                    <li>Digestive Enzymes (1 serving)</li>
                </ul>
            </div>
            <div class="meal-time">
                <strong>💪 POST-WORKOUT: Recovery Mix</strong>
                <ul>
                    <li>2 scoops Dymatize ISO100</li>
                    <li>1.5 scoops Cream of Rice</li>
                    <li>Pinch of sea salt</li>
                </ul>
            </div>
            <div class="meal-time">
                <strong>🌙 LAST MEAL: The Dry-Down</strong>
                <ul>
                    <li>300-400ml egg whites (+ 1 whole egg if needed)</li>
                    <li>Large salad (cucumbers/spinach)</li>
                    <li>1 tbsp apple cider vinegar</li>
                    <li>ZERO bread or starchy carbs</li>
                </ul>
            </div>
            <p><strong>Daily Total:</strong> <span class="highlight">2,050 calories STRICT</span></p>
            <p><strong>Water:</strong> 4-5 liters with electrolyte support</p>
        `,
        supplements: `
            <ul>
                <li><strong>With Meal 1:</strong> Chromium (400mg - only on pasta days), Digestive Enzymes</li>
                <li><strong>During Training:</strong> Intra-Workout Mix (2.5 scoops Max Muscle + 10g Creatine) in 1.5L water + pinch salt</li>
                <li><strong>Post-Workout:</strong> Dymatize ISO100 (2 scoops) with Cream of Rice</li>
                <li><strong>Daily:</strong> Taurine (10g - ESSENTIAL), Vitamin C (2g)</li>
                <li><strong>Before Bed:</strong> Magnesium Glycinate (400mg)</li>
            </ul>
        `,
        saltIntake: `
            <p><strong>Daily Sodium Target:</strong> <span class="highlight">2,000-3,000mg</span></p>
            <p><strong>Hydration:</strong> <span class="highlight">4-5 liters daily</span></p>
            <p><strong>⚠️ Safety:</strong> Monitor HR/BP closely. Rest periods 75-90 seconds for back work.</p>
        `
    },

    shoulders: {
        workout: `
            <h3>Day 3: Shoulders, Calves & Abs</h3>
            <p><strong>Fasted Cardio:</strong> 30-45 min steady-state upon waking</p>
            <p><strong>Rest Periods:</strong> 60 seconds strict</p>
            <p><strong>Tempo:</strong> 1-second peak squeeze → 3-second negative → NO joint lockout</p>
            <ul>
                <li>Panatta Shoulder Press (or Smith Machine): 4 sets x 10-12 reps</li>
                <li>Machine/DB Lateral Raises: 4 sets x 10-12 reps</li>
                <li>Straight Bar Front Raises: 4 sets x 10-12 reps</li>
                <li>Rope Rear Delt Pulls (Face Pulls): 4 sets x 10-12 reps</li>
                <li>Reverse Pec Deck: 4 sets x 10-12 reps</li>
                <li>Standing Calf Raises: 4 sets x 20 reps</li>
            </ul>
            <p><strong>AB ROUTINE:</strong> Ab Extensions + Hanging Leg Raises (3xF) + Rope Crunches (3x15-20) + Vacuums (3x20s)</p>
        `,
        diet: `
            <div class="meal-time">
                <strong>🔥 MEAL 1: Energy Anchor (Moderate Day)</strong>
                <ul>
                    <li>Zero-carb protein (egg whites/lean beef)</li>
                    <li>Cucumbers + tomatoes</li>
                    <li>1 tbsp MCT oil</li>
                    <li>Digestive Enzymes</li>
                </ul>
            </div>
            <div class="meal-time">
                <strong>💪 POST-WORKOUT: Recovery Mix</strong>
                <ul>
                    <li>2 scoops Dymatize ISO100</li>
                    <li>1.5 scoops Cream of Rice</li>
                    <li>Pinch of sea salt</li>
                </ul>
            </div>
            <div class="meal-time">
                <strong>🌙 LAST MEAL: The Dry-Down</strong>
                <ul>
                    <li>300-400ml egg whites (+ 1 whole egg if needed)</li>
                    <li>Large salad (cucumbers/spinach)</li>
                    <li>1 tbsp apple cider vinegar</li>
                    <li>ZERO bread or starchy carbs</li>
                </ul>
            </div>
            <p><strong>Daily Total:</strong> <span class="highlight">2,050 calories STRICT</span></p>
            <p><strong>Water:</strong> 4-5 liters with electrolyte support</p>
        `,
        supplements: `
            <ul>
                <li><strong>With Meal 1:</strong> Digestive Enzymes</li>
                <li><strong>During Training:</strong> Intra-Workout Mix (2.5 scoops Max Muscle + 10g Creatine) in 1.5L water + pinch salt</li>
                <li><strong>Post-Workout:</strong> Dymatize ISO100 (2 scoops) with Cream of Rice</li>
                <li><strong>Daily:</strong> Taurine (10g), Vitamin C (2g)</li>
                <li><strong>Before Bed:</strong> Magnesium Glycinate (400mg)</li>
            </ul>
        `,
        saltIntake: `
            <p><strong>Daily Sodium Target:</strong> <span class="highlight">2,000-3,000mg</span></p>
            <p><strong>Hydration:</strong> <span class="highlight">4-5 liters daily</span></p>
        `
    },

    rest: {
        workout: `
            <h3>Day 4: REST DAY</h3>
            <ul>
                <li>Fasted cardio ONLY (30 min light)</li>
                <li>Zero-carb diet protocol</li>
                <li>Focus on hydration + electrolytes</li>
                <li>Stretch and foam roll</li>
            </ul>
            <p><strong>Sleep Priority:</strong> Consistent 4 AM shutdown for optimal recovery</p>
            <p><strong>Recovery Focus:</strong> This is when muscle repair happens. Stay disciplined.</p>
        `,
        diet: `
            <div class="meal-time">
                <strong>🔥 MEAL 1: Energy Anchor (REST Day - ZERO CARBS)</strong>
                <ul>
                    <li>Zero-carb protein (egg whites/lean beef)</li>
                    <li>Cucumbers + tomatoes</li>
                    <li>1 tbsp MCT oil</li>
                    <li>Digestive Enzymes</li>
                </ul>
            </div>
            <div class="meal-time">
                <strong>Mid-Day Meal:</strong>
                <ul>
                    <li>Lean protein (egg whites/chicken/beef)</li>
                    <li>Large portion of green vegetables</li>
                    <li>Healthy fats (MCT oil, small amount olive oil)</li>
                </ul>
            </div>
            <div class="meal-time">
                <strong>🌙 LAST MEAL: The Dry-Down</strong>
                <ul>
                    <li>300-400ml egg whites (+ 1 whole egg if needed)</li>
                    <li>Large salad (cucumbers/spinach)</li>
                    <li>1 tbsp apple cider vinegar</li>
                    <li>ZERO bread or starchy carbs</li>
                </ul>
            </div>
            <p><strong>Daily Total:</strong> <span class="highlight">2,050 calories STRICT</span></p>
            <p><strong>Note:</strong> NO PASTA on rest days - zero carb protocol only</p>
            <p><strong>Water:</strong> 4-5 liters with electrolyte support</p>
        `,
        supplements: `
            <ul>
                <li><strong>With Meal 1:</strong> Digestive Enzymes</li>
                <li><strong>Daily:</strong> Taurine (10g - continue even on rest days)</li>
                <li><strong>Daily:</strong> Vitamin C (2g)</li>
                <li><strong>Before Bed:</strong> Magnesium Glycinate (400mg - extra important for recovery)</li>
            </ul>
            <p><strong>Note:</strong> No intra-workout mix needed. Continue daily Taurine and Vitamin C.</p>
        `,
        saltIntake: `
            <p><strong>Daily Sodium Target:</strong> <span class="highlight">2,000-3,000mg</span></p>
            <p><strong>Hydration:</strong> <span class="highlight">4-5 liters daily</span></p>
            <ul>
                <li>Maintain electrolyte balance</li>
                <li>Focus on potassium-rich foods</li>
                <li>Monitor resting heart rate</li>
            </ul>
            <p><strong>⚠️ Safety Check:</strong> Rest day is perfect for BP monitoring (every 3 days during Clen cycle)</p>
        `
    },

    legs: {
        workout: `
            <h3>Day 5: Legs</h3>
            <p><strong>Fasted Cardio:</strong> 30-45 min steady-state upon waking</p>
            <p><strong>Rest Periods:</strong> 75-90 seconds (30-45s for FST-7 leg press)</p>
            <p><strong>Pre-Workout Carbs:</strong> <span class="highlight">40g carbs PRE-workout</span></p>
            <p><strong>Tempo:</strong> 1-second peak squeeze → 3-second negative → NO joint lockout</p>
            <ul>
                <li><strong>Leg Press (FST-7 Protocol):</strong> 7 SETS x 12-15 reps (30-45 sec rest between sets)</li>
                <li>Leg Extensions: 4 sets x 12-15 reps</li>
                <li>Hack Squat (Feet Together "11" Position): 4 sets x 12-15 reps (outer quad sweep focus)</li>
                <li>Leg Curls (Seated or Lying): 4 sets x 12-15 reps</li>
                <li>Adductor Machine (Inner Thigh/Groin): 4 sets x 12-15 reps</li>
                <li>Seated Calf Raises: 4 sets x 20 reps</li>
            </ul>
            <p><strong>LIGHT AB WORK:</strong> Stomach Vacuums ONLY (3x20s) - preserve core stability for heavy lifts</p>
        `,
        diet: `
            <div class="meal-time">
                <strong>🔥 PRE-WORKOUT (Special for Legs):</strong>
                <ul>
                    <li>40g carbs (from Cream of Rice or similar)</li>
                    <li>Taken before training for energy</li>
                </ul>
            </div>
            <div class="meal-time">
                <strong>🔥 MEAL 1: Energy Anchor (HIGH-VOLUME Day)</strong>
                <ul>
                    <li>80g pasta</li>
                    <li>200g lean protein</li>
                    <li>400mg Chromium</li>
                    <li>Digestive Enzymes</li>
                </ul>
            </div>
            <div class="meal-time">
                <strong>💪 POST-WORKOUT: Recovery Mix</strong>
                <ul>
                    <li>2 scoops Dymatize ISO100</li>
                    <li>1.5 scoops Cream of Rice</li>
                    <li>Pinch of sea salt</li>
                </ul>
            </div>
            <div class="meal-time">
                <strong>🌙 LAST MEAL: The Dry-Down</strong>
                <ul>
                    <li>300-400ml egg whites (+ 1 whole egg if needed)</li>
                    <li>Large salad (cucumbers/spinach)</li>
                    <li>1 tbsp apple cider vinegar</li>
                    <li>ZERO bread or starchy carbs</li>
                </ul>
            </div>
            <p><strong>Daily Total:</strong> <span class="highlight">2,050 calories STRICT</span> (includes 40g pre-workout carbs)</p>
            <p><strong>Water:</strong> 4-5 liters with electrolyte support</p>
        `,
        supplements: `
            <ul>
                <li><strong>With Meal 1:</strong> Chromium (400mg - pasta day), Digestive Enzymes</li>
                <li><strong>During Training:</strong> Intra-Workout Mix (2.5 scoops Max Muscle + 10g Creatine) in 1.5L water + pinch salt</li>
                <li><strong>Post-Workout:</strong> Dymatize ISO100 (2 scoops) with Cream of Rice</li>
                <li><strong>Daily:</strong> Taurine (10g - ESSENTIAL), Vitamin C (2g)</li>
                <li><strong>Before Bed:</strong> Magnesium Glycinate (400mg - CRITICAL for leg recovery and cramp prevention)</li>
            </ul>
        `,
        saltIntake: `
            <p><strong>Daily Sodium Target:</strong> <span class="highlight">2,500-3,500mg</span></p>
            <ul>
                <li>Slightly higher on leg day due to sweat rate</li>
                <li>Extra pinch of salt in intra-workout drink</li>
                <li>Monitor for cramping</li>
            </ul>
            <p><strong>Hydration:</strong> <span class="highlight">5 liters (upper range)</span></p>
            <ul>
                <li>Leg day = highest fluid loss</li>
                <li>Sip water consistently during FST-7 sets</li>
                <li>Add extra electrolytes if cramping occurs</li>
            </ul>
        `
    },

    back2: {
        workout: `
            <h3>Day 6: Back & Biceps (Repeat Day 2)</h3>
            <p><strong>Fasted Cardio:</strong> 30-45 min steady-state upon waking</p>
            <p><strong>Rest Periods:</strong> 75-90 seconds</p>
            <p><strong>Tempo:</strong> 1-second peak squeeze → 3-second negative → NO joint lockout</p>
            <ul>
                <li>Lat Pulldowns: 3 sets x 10-12 reps</li>
                <li>Close-Grip Panatta Row Machine: 3 sets x 10-12 reps</li>
                <li>Close-Grip Seated Cable Row: 3 sets x 10-12 reps</li>
                <li>Wide-Grip Pull-ups: 3 sets x 10-12 reps</li>
                <li>Hyper Extensions: 4 sets x 15-20 reps</li>
                <li>Barbell Shrugs (Traps): 3 sets x 15-20 reps</li>
                <li>EZ-Bar Curls: 3 sets x 10-12 reps</li>
                <li>Alternating DB Curls: 3 sets x 10-12 reps</li>
                <li>Rope Hammer Curls: 3 sets x 10-12 reps</li>
                <li>Wrist Curls: 3 sets x 10-12 reps</li>
            </ul>
            <p><strong>AB ROUTINE:</strong> Hanging Leg Raises (3xF) + Rope Crunches (3x15-20) + Vacuums (3x20s)</p>
        `,
        diet: `
            <div class="meal-time">
                <strong>🔥 MEAL 1: Energy Anchor (HIGH-VOLUME Day)</strong>
                <ul>
                    <li>80g pasta</li>
                    <li>200g lean protein</li>
                    <li>400mg Chromium</li>
                    <li>Digestive Enzymes</li>
                </ul>
            </div>
            <div class="meal-time">
                <strong>💪 POST-WORKOUT: Recovery Mix</strong>
                <ul>
                    <li>2 scoops Dymatize ISO100</li>
                    <li>1.5 scoops Cream of Rice</li>
                    <li>Pinch of sea salt</li>
                </ul>
            </div>
            <div class="meal-time">
                <strong>🌙 LAST MEAL: The Dry-Down</strong>
                <ul>
                    <li>300-400ml egg whites (+ 1 whole egg if needed)</li>
                    <li>Large salad (cucumbers/spinach)</li>
                    <li>1 tbsp apple cider vinegar</li>
                    <li>ZERO bread or starchy carbs</li>
                </ul>
            </div>
            <p><strong>Daily Total:</strong> <span class="highlight">2,050 calories STRICT</span></p>
            <p><strong>Water:</strong> 4-5 liters with electrolyte support</p>
        `,
        supplements: `
            <ul>
                <li><strong>With Meal 1:</strong> Chromium (400mg - pasta day), Digestive Enzymes</li>
                <li><strong>During Training:</strong> Intra-Workout Mix (2.5 scoops Max Muscle + 10g Creatine) in 1.5L water + pinch salt</li>
                <li><strong>Post-Workout:</strong> Dymatize ISO100 (2 scoops) with Cream of Rice</li>
                <li><strong>Daily:</strong> Taurine (10g), Vitamin C (2g)</li>
                <li><strong>Before Bed:</strong> Magnesium Glycinate (400mg)</li>
            </ul>
        `,
        saltIntake: `
            <p><strong>Daily Sodium Target:</strong> <span class="highlight">2,000-3,000mg</span></p>
            <p><strong>Hydration:</strong> <span class="highlight">4-5 liters daily</span></p>
        `
    },

    rest2: {
        workout: `
            <h3>Day 7: REST DAY</h3>
            <ul>
                <li>Same as Day 4 - fasted cardio (30 min light), zero-carb, recovery focus</li>
                <li>Focus on hydration + electrolytes</li>
                <li>Stretch and foam roll</li>
                <li>Mental preparation for next training cycle</li>
            </ul>
            <p><strong>Sleep Priority:</strong> Consistent 4 AM shutdown</p>
            <p><strong>⚠️ CYCLE REPEATS:</strong> 3-ON, 1-OFF, 2-ON, 1-OFF pattern</p>
        `,
        diet: `
            <div class="meal-time">
                <strong>🔥 MEAL 1: Energy Anchor (REST Day - ZERO CARBS)</strong>
                <ul>
                    <li>Zero-carb protein (egg whites/lean beef)</li>
                    <li>Cucumbers + tomatoes</li>
                    <li>1 tbsp MCT oil</li>
                    <li>Digestive Enzymes</li>
                </ul>
            </div>
            <div class="meal-time">
                <strong>Mid-Day Meal:</strong>
                <ul>
                    <li>Lean protein</li>
                    <li>Large portion of green vegetables</li>
                    <li>Healthy fats</li>
                </ul>
            </div>
            <div class="meal-time">
                <strong>🌙 LAST MEAL: The Dry-Down</strong>
                <ul>
                    <li>300-400ml egg whites (+ 1 whole egg if needed)</li>
                    <li>Large salad (cucumbers/spinach)</li>
                    <li>1 tbsp apple cider vinegar</li>
                    <li>ZERO bread or starchy carbs</li>
                </ul>
            </div>
            <p><strong>Daily Total:</strong> <span class="highlight">2,050 calories STRICT</span></p>
            <p><strong>Water:</strong> 4-5 liters with electrolyte support</p>
        `,
        supplements: `
            <ul>
                <li><strong>With Meal 1:</strong> Digestive Enzymes</li>
                <li><strong>Daily:</strong> Taurine (10g), Vitamin C (2g)</li>
                <li><strong>Before Bed:</strong> Magnesium Glycinate (400mg)</li>
            </ul>
        `,
        saltIntake: `
            <p><strong>Daily Sodium Target:</strong> <span class="highlight">2,000-3,000mg</span></p>
            <p><strong>Hydration:</strong> <span class="highlight">4-5 liters daily</span></p>
            <p><strong>Note:</strong> After this rest day, cycle repeats from Day 1</p>
        `
    }
};
