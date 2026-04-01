/*
  # Populate Correct Phrase Columns

  1. Updates
    - Populate `example_sentence_1` and `example_sentence_2` from the CSV data
    - Populate `spanish_translation` with Spanish meanings
    - Keep existing `example` and `example_es` for backward compatibility
  
  2. Notes
    - Updates all existing phrases with the correct column values
*/

UPDATE phrases SET
  example_sentence_1 = 'Sorry, I can''t talk now. I''m in a rush.',
  example_sentence_2 = 'I couldn''t talk to John, he was in a rush.',
  spanish_translation = 'Tener prisa'
WHERE phrase = 'in a rush';

UPDATE phrases SET
  example_sentence_1 = 'Do you like coffee? It depends.',
  example_sentence_2 = 'Can you come? It depends on my schedule.',
  spanish_translation = 'Depende'
WHERE phrase = 'It depends';

UPDATE phrases SET
  example_sentence_1 = 'I feel like watching a movie tonight.',
  example_sentence_2 = 'I don''t feel like going out today.',
  spanish_translation = 'Tengo ganas de…'
WHERE phrase = 'I feel like…';

UPDATE phrases SET
  example_sentence_1 = 'I''m not used to working at night.',
  example_sentence_2 = 'She''s from Bali, so she''s not used to cold weather.',
  spanish_translation = 'No estoy acostumbrado a…'
WHERE phrase = 'I''m not used to…';

UPDATE phrases SET
  example_sentence_1 = 'I''m busy now, can I get back to you?',
  example_sentence_2 = 'I got back to you as soon as I receive the info.',
  spanish_translation = 'Te aviso / te respondo luego'
WHERE phrase = 'I''ll get back to you';

UPDATE phrases SET
  example_sentence_1 = 'I can''t stand loud music.',
  example_sentence_2 = 'He can''t stand waiting in line.',
  spanish_translation = 'No soporto…'
WHERE phrase = 'I can''t stand…';

UPDATE phrases SET
  example_sentence_1 = 'Choose the restaurant. It''s up to you.',
  example_sentence_2 = 'You can''t choose what to eat in your uncle''s house, it''s not up to you.',
  spanish_translation = 'Depende de ti'
WHERE phrase = 'It''s up to you';

UPDATE phrases SET
  example_sentence_1 = 'I''m looking forward to the weekend.',
  example_sentence_2 = 'She''s looking forward to seeing you.',
  spanish_translation = 'Tengo ganas de / espero con ganas'
WHERE phrase = 'I''m looking forward to…';

UPDATE phrases SET
  example_sentence_1 = 'Oh, now I understand. It makes sense.',
  example_sentence_2 = 'Oh, he is your ex!? It all makes sense now.',
  spanish_translation = 'Tiene sentido'
WHERE phrase = 'It makes sense.';

UPDATE phrases SET
  example_sentence_1 = 'I ran out of coffee this morning.',
  example_sentence_2 = 'We ran out of time in the meeting.',
  spanish_translation = 'Me quedé sin…'
WHERE phrase = 'I ran out of…';

UPDATE phrases SET
  example_sentence_1 = 'I''m hungry. Let''s eat.',
  example_sentence_2 = 'She''s not hungry right now.',
  spanish_translation = 'Tengo hambre'
WHERE phrase = 'I''m hungry.';

UPDATE phrases SET
  example_sentence_1 = 'I agree with you.',
  example_sentence_2 = 'I can''t agree with you. That''s a horrible idea.',
  spanish_translation = 'Estoy de acuerdo'
WHERE phrase = 'I agree';

UPDATE phrases SET
  example_sentence_1 = 'Let''s go for a walk after dinner.',
  example_sentence_2 = 'I went for a walk with my dog in the morning.',
  spanish_translation = 'Ir a pasear'
WHERE phrase = 'go for a walk';

UPDATE phrases SET
  example_sentence_1 = 'Have a good time at the party!',
  example_sentence_2 = 'We had a good time yesterday.',
  spanish_translation = 'Pasarlo bien'
WHERE phrase = 'have a good time';

UPDATE phrases SET
  example_sentence_1 = 'Can you take a photo of us?',
  example_sentence_2 = 'I took a photo of the sunset.',
  spanish_translation = 'Sacar una foto'
WHERE phrase = 'take a photo';

UPDATE phrases SET
  example_sentence_1 = 'I get dressed at 7 a.m.',
  example_sentence_2 = 'She got dressed quickly.',
  spanish_translation = 'Vestirse'
WHERE phrase = 'get dressed';

UPDATE phrases SET
  example_sentence_1 = 'I go to bed at 11.',
  example_sentence_2 = 'He went to bed late.',
  spanish_translation = 'Ir a dormir'
WHERE phrase = 'go to bed';

UPDATE phrases SET
  example_sentence_1 = 'I make breakfast every day.',
  example_sentence_2 = 'He made breakfast for us.',
  spanish_translation = 'Preparar desayuno'
WHERE phrase = 'make breakfast';

UPDATE phrases SET
  example_sentence_1 = 'I have to do homework tonight.',
  example_sentence_2 = 'She did her homework already.',
  spanish_translation = 'Hacer tarea'
WHERE phrase = 'do homework';

UPDATE phrases SET
  example_sentence_1 = 'We have lunch at 1 p.m.',
  example_sentence_2 = 'I had lunch with my friend.',
  spanish_translation = 'Almorzar'
WHERE phrase = 'have lunch';

UPDATE phrases SET
  example_sentence_1 = 'I take a shower in the morning.',
  example_sentence_2 = 'She took a shower after work.',
  spanish_translation = 'Ducharse'
WHERE phrase = 'take a shower';

UPDATE phrases SET
  example_sentence_1 = 'I get home at 7.',
  example_sentence_2 = 'He got home late yesterday.',
  spanish_translation = 'Llegar a casa'
WHERE phrase = 'get home';

UPDATE phrases SET
  example_sentence_1 = 'Let''s go out tonight.',
  example_sentence_2 = 'They went out last weekend.',
  spanish_translation = 'Salir'
WHERE phrase = 'go out';

UPDATE phrases SET
  example_sentence_1 = 'I want to stay home today.',
  example_sentence_2 = 'She stayed home yesterday.',
  spanish_translation = 'Quedarse en casa'
WHERE phrase = 'stay home';

UPDATE phrases SET
  example_sentence_1 = 'I need to clean up the house before guests arrive.',
  example_sentence_2 = 'She cleans up her office every weekend.',
  spanish_translation = 'Ordenar la casa'
WHERE phrase = 'clean up';
