import { StudentLibraryCard } from './StudentLibraryCard.js';

const cards = [
  new StudentLibraryCard('Вячеслав', 3, true, true),
  new StudentLibraryCard('Анна', 7, false, false)
];

cards.forEach(card => card.show());
