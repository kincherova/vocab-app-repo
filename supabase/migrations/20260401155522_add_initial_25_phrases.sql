/*
  # Add Initial 25 Phrases to Database

  1. Data
    - Inserts 25 phrases into the `phrases` table
    - Includes English and Spanish translations
    - Covers beginner, intermediate, and advanced difficulty levels
    - Includes common mistakes and example sentences
  
  2. Categories
    - Time expressions
    - Daily activities
    - Opinion expressions
    - Emotional states
*/

INSERT INTO phrases (phrase, meaning, meaning_es, example, example_es, category, difficulty, common_mistake)
VALUES
  ('in a rush', 'not to have much time', 'Tener prisa', 'Sorry, I can''t talk now. I''m in a rush.', 'Lo siento, no puedo hablar ahora. Tengo prisa.', 'time expressions', 'intermediate', 'Don''t say "have rush" → it''s "to be in a rush"'),
  
  ('It depends', 'The answer is not always the same', 'Depende', 'Do you like coffee? It depends.', '¿Te gusta el café? Depende.', 'expressions', 'beginner', 'Don''t say "Depends of" → say depends on'),
  
  ('I feel like…', 'I want to do something.', 'Tengo ganas de…', 'I feel like watching a movie tonight.', 'Tengo ganas de ver una película esta noche.', 'emotions', 'beginner', 'Don''t say "I feel like to go" → use feel like + -ing'),
  
  ('I''m not used to…', 'It''s not normal for me.', 'No estoy acostumbrado a…', 'I''m not used to working at night.', 'No estoy acostumbrado a trabajar de noche.', 'habits', 'intermediate', '"I used to work" is not the same as "I am used to working"'),
  
  ('I''ll get back to you', 'I will answer later.', 'Te aviso / te respondo luego', 'I''m busy now, can I get back to you?', 'Estoy ocupado ahora, ¿te puedo avisar luego?', 'communication', 'intermediate', 'Don''t say "be back to you" → it''s "get back to you"'),
  
  ('I can''t stand…', 'I really don''t like something', 'No soporto…', 'I can''t stand loud music.', 'No soporto la música fuerte.', 'opinions', 'intermediate', 'Don''t say "I can''t support"'),
  
  ('It''s up to you', 'You decide.', 'Depende de ti', 'Choose the restaurant. It''s up to you.', 'Elige el restaurante. Depende de ti.', 'decision making', 'intermediate', 'Don''t say "depends of you"'),
  
  ('I''m looking forward to…', 'I''m excited about something', 'Tengo ganas de / espero con ganas', 'I''m looking forward to the weekend.', 'Tengo ganas de que llegue el fin de semana.', 'emotions', 'intermediate', 'Don''t say "looking forward to go" → say "looking forward to going"'),
  
  ('It makes sense.', 'That is logical or understandable', 'Tiene sentido', 'Oh, now I understand. It makes sense.', 'Ah, ahora entiendo. Tiene sentido.', 'understanding', 'intermediate', 'Don''t say "have sense"'),
  
  ('I ran out of…', 'I don''t have any more', 'Me quedé sin…', 'I ran out of coffee this morning.', 'Me quedé sin café esta mañana.', 'resources', 'advanced', 'Don''t say "finish" → use run out of for supplies'),
  
  ('I''m hungry.', 'I need food', 'Tengo hambre', 'I''m hungry. Let''s eat.', 'Tengo hambre. Vamos a comer.', 'needs', 'beginner', 'Don''t say "I have hungry."'),
  
  ('I agree', 'I think the same', 'Estoy de acuerdo', 'I agree with you.', 'Estoy de acuerdo contigo.', 'opinions', 'beginner', 'Don''t say "I am agree."'),
  
  ('go for a walk', 'walk outside for fun', 'Ir a pasear', 'Let''s go for a walk after dinner.', 'Vamos a pasear después de la cena.', 'activities', 'beginner', 'Don''t say "go a walk"'),
  
  ('have a good time', 'enjoy yourself', 'Pasarlo bien', 'Have a good time at the party!', '¡Pásalo bien en la fiesta!', 'social', 'beginner', 'Don''t say "pass a good time"'),
  
  ('take a photo', 'make a picture with a camera', 'Sacar una foto', 'Can you take a photo of us?', '¿Puedes sacarnos una foto?', 'activities', 'beginner', 'Don''t say "make a photo"'),
  
  ('get dressed', 'put on clothes', 'Vestirse', 'I get dressed at 7 a.m.', 'Me visto a las 7 a.m.', 'daily routine', 'beginner', 'Don''t say "dress me" for yourself'),
  
  ('go to bed', 'go to sleep', 'Ir a dormir', 'I go to bed at 11.', 'Me voy a dormir a las 11.', 'daily routine', 'beginner', 'Not "go to the bed"'),
  
  ('make breakfast', 'prepare breakfast', 'Preparar desayuno', 'I make breakfast every day.', 'Preparo desayuno todos los días.', 'daily routine', 'beginner', 'Don''t say "do breakfast"'),
  
  ('do homework', 'study at home', 'Hacer tarea', 'I have to do homework tonight.', 'Tengo que hacer tarea esta noche.', 'school', 'beginner', 'Don''t say "make homework"'),
  
  ('have lunch', 'eat lunch', 'Almorzar', 'We have lunch at 1 p.m.', 'Almorzamos a la 1 p.m.', 'daily routine', 'beginner', 'Not "take lunch"'),
  
  ('take a shower', 'wash your body', 'Ducharse', 'I take a shower in the morning.', 'Me ducho por la mañana.', 'daily routine', 'beginner', 'Don''t say "make a shower"'),
  
  ('get home', 'arrive home', 'Llegar a casa', 'I get home at 7.', 'Llego a casa a las 7.', 'daily routine', 'beginner', 'Not "arrive to home"'),
  
  ('go out', 'leave home for fun', 'Salir', 'Let''s go out tonight.', 'Salgamos esta noche.', 'social', 'beginner', 'Don''t say "go outside" for social plans'),
  
  ('stay home', 'not go out', 'Quedarse en casa', 'I want to stay home today.', 'Quiero quedarme en casa hoy.', 'social', 'beginner', 'Not "stay at home" (less natural in speech)'),
  
  ('clean up', 'clean and organize a space', 'Ordenar la casa', 'I need to clean up the house before guests arrive.', 'Necesito ordenar la casa antes de que lleguen los invitados.', 'daily routine', 'beginner', 'Don''t say "order the house"')
ON CONFLICT DO NOTHING;
