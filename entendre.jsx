import { useState, useEffect, useRef } from "react";

const ALL_CLUES = [
  { clue: "What a dog does, or the skin of a tree", answer: "BARK", hint: "Double meaning", difficulty: 1 },
  { clue: "A river's edge, or where you keep your money", answer: "BANK", hint: "Double meaning", difficulty: 1 },
  { clue: "To observe, or worn on the wrist", answer: "WATCH", hint: "Double meaning", difficulty: 1 },
  { clue: "Where you sleep, or where flowers grow", answer: "BED", hint: "Double meaning", difficulty: 1 },
  { clue: "A writing instrument, or to confine", answer: "PEN", hint: "Double meaning", difficulty: 1 },
  { clue: "A musical note, or something left on a door", answer: "NOTE", hint: "Double meaning", difficulty: 1 },
  { clue: "A tree's limb, or a division of government", answer: "BRANCH", hint: "Double meaning", difficulty: 1 },
  { clue: "A rocky style of music, or to sway", answer: "ROCK", hint: "Double meaning", difficulty: 1 },
  { clue: "Something that holds things together, or a musical group", answer: "BAND", hint: "Double meaning", difficulty: 1 },
  { clue: "A playing card suit, or a digging tool", answer: "SPADE", hint: "Double meaning", difficulty: 1 },
  { clue: "The bottom of a shoe, or a fish", answer: "SOLE", hint: "Double meaning", difficulty: 1 },
  { clue: "A bird's home, or savings carefully kept", answer: "NEST", hint: "Double meaning", difficulty: 1 },
  { clue: "A facial feature, or to follow a scent", answer: "NOSE", hint: "Double meaning", difficulty: 1 },
  { clue: "A flower's stem, or to follow someone obsessively", answer: "STALK", hint: "Double meaning", difficulty: 1 },
  { clue: "Something transparent, or a drinking vessel", answer: "GLASS", hint: "Double meaning", difficulty: 1 },
  { clue: "A wound, or to cause one", answer: "HURT", hint: "Double meaning", difficulty: 1 },
  { clue: "A prison, or where birds are kept", answer: "CAGE", hint: "Double meaning", difficulty: 1 },
  { clue: "To strike, or a popular song", answer: "HIT", hint: "Double meaning", difficulty: 1 },
  { clue: "A leather strap, or to sing loudly", answer: "BELT", hint: "Double meaning", difficulty: 1 },
  { clue: "What bees make, or a very busy place", answer: "HIVE", hint: "Double meaning", difficulty: 1 },
  { clue: "A playing field, or to throw a ball", answer: "PITCH", hint: "Double meaning", difficulty: 1 },
  { clue: "A source of water, or the season after winter", answer: "SPRING", hint: "Double meaning", difficulty: 1 },
  { clue: "A gemstone's face, or a baseball infield", answer: "DIAMOND", hint: "Double meaning", difficulty: 1 },
  { clue: "To cut, or a video excerpt", answer: "CLIP", hint: "Double meaning", difficulty: 1 },
  { clue: "What a clock does, or an insect's bite", answer: "TICK", hint: "Double meaning", difficulty: 1 },
  { clue: "An apostle, or what you leave behind", answer: "MARK", hint: "Name / word", difficulty: 1 },
  { clue: "A woman's name, or a thorny flower", answer: "ROSE", hint: "Name / word", difficulty: 1 },
  { clue: "A man's name, or to present an invoice", answer: "BILL", hint: "Name / word", difficulty: 1 },
  { clue: "A woman's name, or belief without proof", answer: "FAITH", hint: "Name / word", difficulty: 1 },
  { clue: "A man's name, or to move up and down in water", answer: "BOB", hint: "Name / word", difficulty: 1 },
  { clue: "A man's name, or to steal", answer: "ROB", hint: "Name / word", difficulty: 1 },
  { clue: "A man's name, or a small notch", answer: "NICK", hint: "Name / word", difficulty: 1 },
  { clue: "A woman's name, or elegance of movement", answer: "GRACE", hint: "Name / word", difficulty: 1 },
  { clue: "A man's name, or to toss casually", answer: "CHUCK", hint: "Name / word", difficulty: 1 },
  { clue: "A woman's name, or the eye's coloured ring", answer: "IRIS", hint: "Name / word", difficulty: 1 },
  { clue: "An English city, or what you're doing with these words", answer: "READING", hint: "Place / word", difficulty: 1 },
  { clue: "An English city, or to clean yourself", answer: "BATH", hint: "Place / word", difficulty: 1 },
  { clue: "A French city, or kind and pleasant", answer: "NICE", hint: "Place / word", difficulty: 1 },
  { clue: "A river and a country, or to cross a line", answer: "JORDAN", hint: "Place / word", difficulty: 1 },
  { clue: "A summer sport, an insect, or a very British exclamation", answer: "CRICKET", hint: "Triple meaning", difficulty: 1 },
  { clue: "To support, or the spine of a book", answer: "BACK", hint: "Verb / noun", difficulty: 1 },
  { clue: "A long walk, or to raise a price", answer: "HIKE", hint: "Verb / noun", difficulty: 1 },
  { clue: "To cook slowly, or barely contained anger", answer: "SIMMER", hint: "Verb / noun", difficulty: 1 },
  { clue: "Something just and equal, or a market with rides", answer: "FAIR", hint: "Double meaning", difficulty: 1 },
  { clue: "To move through water, or a boat's journey", answer: "SAIL", hint: "Verb / noun", difficulty: 1 },
  { clue: "A carpenter's tool, or an unbearably dull person", answer: "BORE", hint: "Double meaning", difficulty: 1 },
  { clue: "What a doctor orders, or to heal", answer: "CURE", hint: "Verb / noun", difficulty: 1 },
  { clue: "Something sailors read, or the top of the music charts", answer: "CHART", hint: "Double meaning", difficulty: 1 },
  { clue: "To bend the knee, or the front of a ship", answer: "BOW", hint: "Double meaning", difficulty: 2 },
  { clue: "A unit of land, or a vampire's tool", answer: "STAKE", hint: "Double meaning", difficulty: 2 },
  { clue: "The top of a wave, or a family's coat of arms", answer: "CREST", hint: "Double meaning", difficulty: 2 },
  { clue: "A knot in wood, or a puzzle that won't yield", answer: "KNOT", hint: "Double meaning", difficulty: 2 },
  { clue: "A corridor, or a great house", answer: "HALL", hint: "Double meaning", difficulty: 2 },
  { clue: "A tailor's work, or a legal proceeding", answer: "SUIT", hint: "Double meaning", difficulty: 2 },
  { clue: "A pointed remark, or what a record player uses", answer: "NEEDLE", hint: "Double meaning", difficulty: 2 },
  { clue: "A fireplace ledge, or the Earth's molten layer", answer: "MANTLE", hint: "Double meaning", difficulty: 2 },
  { clue: "A playing card's value, or to excel completely", answer: "ACE", hint: "Double meaning", difficulty: 2 },
  { clue: "To season food, or to overwhelm with questions", answer: "PEPPER", hint: "Double meaning", difficulty: 2 },
  { clue: "A spiral of parchment, or to move down a screen", answer: "SCROLL", hint: "Double meaning", difficulty: 2 },
  { clue: "A school of fish, or to combine resources", answer: "POOL", hint: "Double meaning", difficulty: 2 },
  { clue: "The back of a ship, or severe and unyielding", answer: "STERN", hint: "Double meaning", difficulty: 2 },
  { clue: "A staircase post, or to deliver mail", answer: "POST", hint: "Double meaning", difficulty: 2 },
  { clue: "What a comedian does on stage, or actors chosen for a film", answer: "CAST", hint: "Double meaning", difficulty: 2 },
  { clue: "A young horse, or a revolver", answer: "COLT", hint: "Double meaning", difficulty: 2 },
  { clue: "An opening in a fence, or a lapse in memory", answer: "GAP", hint: "Double meaning", difficulty: 2 },
  { clue: "To produce sound, or ammunition's journey", answer: "ROUND", hint: "Double meaning", difficulty: 2 },
  { clue: "A hand at cards, or an agreement struck", answer: "DEAL", hint: "Double meaning", difficulty: 2 },
  { clue: "A punctuation mark, or an era that has ended", answer: "PERIOD", hint: "Double meaning", difficulty: 2 },
  { clue: "What fire leaves on a finger, or a boxing arena", answer: "RING", hint: "Double meaning", difficulty: 2 },
  { clue: "A bat's home, or a raised storage space", answer: "LOFT", hint: "Double meaning", difficulty: 2 },
  { clue: "To mend a sock, or a mild expletive", answer: "DARN", hint: "Double meaning", difficulty: 2 },
  { clue: "A military rank, or a musical key", answer: "MAJOR", hint: "Double meaning", difficulty: 2 },
  { clue: "A river's mouth, or the fourth Greek letter", answer: "DELTA", hint: "Double meaning", difficulty: 2 },
  { clue: "A frozen spike, or to win convincingly", answer: "ICE", hint: "Double meaning", difficulty: 2 },
  { clue: "A man's name, or soft and malleable", answer: "CLAY", hint: "Name / word", difficulty: 2 },
  { clue: "A man's name, or a pointed weapon", answer: "LANCE", hint: "Name / word", difficulty: 2 },
  { clue: "A woman's name, or a precious stone", answer: "CRYSTAL", hint: "Name / word", difficulty: 2 },
  { clue: "A woman's name, or the season after summer", answer: "AUTUMN", hint: "Name / word", difficulty: 2 },
  { clue: "A man's name, or what you do to a wound", answer: "DRESS", hint: "Name / word", difficulty: 2 },
  { clue: "A woman's name, or a cheerful disposition", answer: "JOY", hint: "Name / word", difficulty: 2 },
  { clue: "A woman's name, or April's month", answer: "APRIL", hint: "Name / word", difficulty: 2 },
  { clue: "A man's name, or a small valley", answer: "DALE", hint: "Name / word", difficulty: 2 },
  { clue: "A man's name, or to mend with a patch", answer: "PATCH", hint: "Name / word", difficulty: 2 },
  { clue: "A county in England, or a superhero's territory", answer: "KENT", hint: "Place / word", difficulty: 2 },
  { clue: "A capital in Peru, or a bean", answer: "LIMA", hint: "Place / word", difficulty: 2 },
  { clue: "An ancient city, or a unit of weight", answer: "TROY", hint: "Place / word", difficulty: 2 },
  { clue: "A Scottish headland, or a monster's home", answer: "NESS", hint: "Place / word", difficulty: 2 },
  { clue: "To abstain from food, or to move very quickly", answer: "FAST", hint: "Contronym", difficulty: 2 },
  { clue: "To hold on, or to split apart", answer: "CLEAVE", hint: "Contronym", difficulty: 2 },
  { clue: "A military conflict, or to wage battle", answer: "WAR", hint: "Verb / noun", difficulty: 2 },
  { clue: "To guide a ship, or a television trial run", answer: "PILOT", hint: "Verb / noun", difficulty: 2 },
  { clue: "A musical performance, or to swindle", answer: "GIG", hint: "Verb / noun", difficulty: 2 },
  { clue: "A small stream, or to tolerate without complaint", answer: "BROOK", hint: "Verb / noun", difficulty: 2 },
  { clue: "To stretch thin, or a difficult circumstance", answer: "STRAIN", hint: "Verb / noun", difficulty: 2 },
  { clue: "What a surgeon does, or an evening at the opera", answer: "OPERATE", hint: "Double meaning", difficulty: 3 },
  { clue: "To sanction, or to move past without stopping", answer: "PASS", hint: "Double meaning", difficulty: 3 },
  { clue: "A light beam, or a flat ocean creature", answer: "RAY", hint: "Double meaning", difficulty: 3 },
  { clue: "To bear fruit, or to surrender to force", answer: "YIELD", hint: "Contronym", difficulty: 3 },
  { clue: "What a lock needs, or an island chain", answer: "KEY", hint: "Double meaning", difficulty: 3 },
  { clue: "What a DJ does to a track, or what you do to a nail", answer: "SCRATCH", hint: "Double meaning", difficulty: 3 },
  { clue: "A unit of type, or to argue a case", answer: "POINT", hint: "Double meaning", difficulty: 3 },
  { clue: "A fold in rock, or a geological era", answer: "FAULT", hint: "Double meaning", difficulty: 3 },
  { clue: "To preserve in brine, or an awkward situation", answer: "PICKLE", hint: "Double meaning", difficulty: 3 },
  { clue: "A thin layer, or a cinema visit", answer: "FILM", hint: "Double meaning", difficulty: 3 },
  { clue: "A sailing manoeuvre, or a drawing pin", answer: "TACK", hint: "Double meaning", difficulty: 3 },
  { clue: "What a doctor checks your heart with, or perfectly reasonable", answer: "SOUND", hint: "Double meaning", difficulty: 3 },
  { clue: "To wind thread, or to feel dizzy", answer: "REEL", hint: "Double meaning", difficulty: 3 },
  { clue: "To leave a trace, or an animal's path through woods", answer: "TRAIL", hint: "Double meaning", difficulty: 3 },
  { clue: "A fencing sword, or to wrap in metal sheet", answer: "FOIL", hint: "Double meaning", difficulty: 3 },
  { clue: "A body of law, or a secret message system", answer: "CODE", hint: "Double meaning", difficulty: 3 },
  { clue: "To pour carefully over, or a skin opening", answer: "PORE", hint: "Double meaning", difficulty: 3 },
  { clue: "A man's name, or a small valley between hills", answer: "GLEN", hint: "Name / word", difficulty: 3 },
  { clue: "A man's name, or a flat expanse of moorland", answer: "HEATH", hint: "Name / word", difficulty: 3 },
  { clue: "A woman's name, or a musical sharp note", answer: "SHARP", hint: "Name / word", difficulty: 3 },
  { clue: "What the market does after a crash, or a bouncy castle feature", answer: "BOUNCE", hint: "Double meaning", difficulty: 3 },
  { clue: "A river in Egypt, or to obstruct", answer: "NILE", hint: "Place / word", difficulty: 3 },
  { clue: "A country in Africa, or something you put on to go somewhere", answer: "TOGO", hint: "Place / word", difficulty: 3 },
  { clue: "A horse's hair, or what a lion is famous for", answer: "MANE", hint: "Double meaning", difficulty: 3 },
  { clue: "To overlook deliberately, or an official penalty", answer: "SANCTION", hint: "Contronym", difficulty: 3 },
  { clue: "To trim a plant, or to dry a fruit", answer: "PRUNE", hint: "Contronym", difficulty: 3 },
  { clue: "To rent out, or to rent from someone", answer: "LET", hint: "Contronym", difficulty: 3 },
  { clue: "To weather a storm, or to be worn away by one", answer: "WEATHER", hint: "Contronym", difficulty: 3 },
  { clue: "A male deer, or a dollar", answer: "BUCK", hint: "Double meaning", difficulty: 3 },
  { clue: "A woman's name, or the moment night ends", answer: "DAWN", hint: "Name / word", difficulty: 3 },
  { clue: "A rapper's name, or a bird that hunts", answer: "DRAKE", hint: "Name / word", difficulty: 1 },
  { clue: "What a DJ drops, or what you do to a class", answer: "BEAT", hint: "Double meaning", difficulty: 1 },
  { clue: "A music legend's surname, or the planet closest to the sun", answer: "MERCURY", hint: "Name / word", difficulty: 1 },
  { clue: "A superhero's material, or what you press shirts with", answer: "IRON", hint: "Double meaning", difficulty: 1 },
  { clue: "A streaming giant, or what a river does", answer: "STREAM", hint: "Double meaning", difficulty: 1 },
  { clue: "A football position, or to protect", answer: "GUARD", hint: "Double meaning", difficulty: 1 },
  { clue: "A woman's name, or a precious red stone", answer: "RUBY", hint: "Name / word", difficulty: 1 },
  { clue: "What a goalkeeper makes, or a plaster mould", answer: "SAVE", hint: "Double meaning", difficulty: 2 },
  { clue: "A rapper's chain, or what connects two things", answer: "LINK", hint: "Double meaning", difficulty: 2 },
  { clue: "A man's name, or what you do to a guitar", answer: "STRING", hint: "Name / word", difficulty: 2 },
  { clue: "What a coach calls, or a duck's sound", answer: "QUACK", hint: "Double meaning", difficulty: 2 },
  { clue: "A basketball move, or to turn quickly", answer: "PIVOT", hint: "Double meaning", difficulty: 2 },
  { clue: "What a hacker does, or to cut through undergrowth", answer: "HACK", hint: "Double meaning", difficulty: 2 },
  { clue: "A man's name, or to cook over an open flame", answer: "GRILL", hint: "Name / word", difficulty: 2 },
  { clue: "A sports stadium section, or a place to sit and think", answer: "STAND", hint: "Double meaning", difficulty: 2 },
  { clue: "What a trainer does, or a railway vehicle", answer: "COACH", hint: "Double meaning", difficulty: 2 },
  { clue: "A city in Nevada, or what you do with money", answer: "VEGAS", hint: "Place / word", difficulty: 2 },
  { clue: "What a pitcher throws, or a business proposal", answer: "PITCH", hint: "Double meaning", difficulty: 3 },
  { clue: "What a guitarist does between songs, or a brief pause", answer: "BREAK", hint: "Double meaning", difficulty: 3 },
  { clue: "What a boxer does in the final round, or a slow-moving creature", answer: "SLUG", hint: "Double meaning", difficulty: 3 },
  { clue: "A music producer's credit, or something physical you feel", answer: "BEAT", hint: "Double meaning", difficulty: 3 },
  { clue: "What a stock does before a crash, or a gymnastic move", answer: "TUMBLE", hint: "Double meaning", difficulty: 3 },
  { clue: "What a director calls, or what a surgeon does to end an operation", answer: "CUT", hint: "Double meaning", difficulty: 3 },
  { clue: "A woman's name, or what you do to a ball in cricket", answer: "BOWL", hint: "Name / word", difficulty: 3 },
  { clue: "What you do on a skateboard, or what bread does in the oven", answer: "RISE", hint: "Double meaning", difficulty: 1 },
  { clue: "A man's name, or to move quickly on foot", answer: "DASH", hint: "Name / word", difficulty: 1 },
  { clue: "What a phone does at night, or what a battery does", answer: "CHARGE", hint: "Double meaning", difficulty: 1 },
  { clue: "A basketball giant's first name, or something very tall", answer: "SHAQ", hint: "Name / word", difficulty: 1 },
  { clue: "What you do to a photo, or a type of bean", answer: "SNAP", hint: "Double meaning", difficulty: 1 },
  { clue: "A woman's name, or a precious blue stone", answer: "JADE", hint: "Name / word", difficulty: 1 },
  { clue: "What a singer does on stage, or a tent peg", answer: "SPIKE", hint: "Double meaning", difficulty: 1 },
  { clue: "A man's name, or what a river does around a bend", answer: "WADE", hint: "Name / word", difficulty: 1 },
  { clue: "A football legend's surname, or a type of kick", answer: "PUNT", hint: "Name / word", difficulty: 2 },
  { clue: "What a wrestler does, or a type of music event", answer: "SLAM", hint: "Double meaning", difficulty: 2 },
  { clue: "A woman's name, or what autumn leaves do", answer: "AMBER", hint: "Name / word", difficulty: 2 },
  { clue: "What a film does at the box office, or to fall flat", answer: "BOMB", hint: "Double meaning", difficulty: 2 },
  { clue: "What a crowd does at a concert, or an ocean movement", answer: "SWELL", hint: "Double meaning", difficulty: 2 },
  { clue: "What a DJ does to two tracks, or a cocktail technique", answer: "MIX", hint: "Double meaning", difficulty: 2 },
  { clue: "What a snooker player needs, or a billiards stick", answer: "CUE", hint: "Double meaning", difficulty: 3 },
  { clue: "A man's name, or the Roman god of war", answer: "MARS", hint: "Name / word", difficulty: 3 },
  { clue: "What a hedge fund does, or a garden feature", answer: "HEDGE", hint: "Double meaning", difficulty: 3 },
  { clue: "A woman's name, or what fire does to wood slowly", answer: "EMBER", hint: "Name / word", difficulty: 3 },
  { clue: "What a record label does to an artist, or a stamp", answer: "SIGN", hint: "Double meaning", difficulty: 3 },
  { clue: "What a surfer rides, or a goodbye gesture", answer: "WAVE", hint: "Double meaning", difficulty: 3 },
];



const CLUES_PER_GAME = 10;
const MAX_CLUE_SCORE = 100;
const REVEAL_INTERVAL = 5000;
const READ_TIME = 5000; // 5 seconds to read clue

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function shuffleLetterOrder(word) {
  const indices = word.split("").map((_, i) => i);
  for (let i = indices.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }
  return indices;
}

function calcScore(elapsedMs, totalMs) {
  const ratio = Math.min(elapsedMs / totalMs, 1);
  return Math.round(MAX_CLUE_SCORE * (1 - ratio));
}

function scoreLabel(points) {
  if (points >= 95) return { label: "MIND READER", color: "#a8c8f0" };
  if (points >= 75) return { label: "SHARP", color: "#7dd4a8" };
  if (points >= 50) return { label: "SOLID", color: "#a8c8f0" };
  if (points >= 25) return { label: "ASSISTED", color: "#b8a8d4" };
  if (points > 0)   return { label: "JUST MADE IT", color: "#e0a878" };
  return { label: "MISSED", color: "#e07070" };
}

function totalRating(total) {
  const pct = total / (CLUES_PER_GAME * MAX_CLUE_SCORE);
  if (pct >= 0.9)  return { label: "LEXICAL GENIUS", color: "#a8c8f0" };
  if (pct >= 0.75) return { label: "WORDSMITH", color: "#7dd4a8" };
  if (pct >= 0.55) return { label: "WELL READ", color: "#a8c8f0" };
  if (pct >= 0.35) return { label: "GETTING THERE", color: "#b8a8d4" };
  return { label: "KEEP PRACTICING", color: "#e07070" };
}

function pickClues() {
  const byDifficulty = [1, 2, 3].map(d =>
    shuffle(ALL_CLUES.filter(c => c.difficulty === d))
  );
  // Draw 4 easy, 4 medium, 2 hard — ordered for a curve
  const picked = [
    ...byDifficulty[0].slice(0, 4),
    ...byDifficulty[1].slice(0, 4),
    ...byDifficulty[2].slice(0, 2),
  ];
  return picked;
}

export default function App() {
  const [clues, setClues] = useState(() => pickClues());
  const [gameState, setGameState] = useState("intro"); // intro, reading, playing, correct, failed, done
  const [clueIndex, setClueIndex] = useState(0);
  const [revealOrder, setRevealOrder] = useState([]);
  const [revealedCount, setRevealedCount] = useState(0);
  const [input, setInput] = useState("");
  const [scores, setScores] = useState([]);
  const [shake, setShake] = useState(false);
  const [flashCorrect, setFlashCorrect] = useState(false);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [lastScore, setLastScore] = useState(null);
  const [readCountdown, setReadCountdown] = useState(READ_TIME / 1000);

  const inputRef = useRef(null);
  const letterTimerRef = useRef(null);
  const clockRef = useRef(null);
  const readTimerRef = useRef(null);
  const readClockRef = useRef(null);
  const startTimeRef = useRef(null);

  const current = clues[clueIndex];
  const totalMs = current.answer.length * REVEAL_INTERVAL;
  const totalScore = scores.reduce((a, s) => a + s.points, 0);
  const maxScore = CLUES_PER_GAME * MAX_CLUE_SCORE;

  // Reading phase — auto-start after READ_TIME
  useEffect(() => {
    if (gameState !== "reading") return;
    setReadCountdown(READ_TIME / 1000);

    readClockRef.current = setInterval(() => {
      setReadCountdown((c) => Math.max(0, c - 1));
    }, 1000);

    readTimerRef.current = setTimeout(() => {
      clearInterval(readClockRef.current);
      beginPlaying();
    }, READ_TIME);

    return () => {
      clearTimeout(readTimerRef.current);
      clearInterval(readClockRef.current);
    };
  }, [gameState, clueIndex]);

  function beginPlaying() {
    const order = shuffleLetterOrder(current.answer);
    setRevealOrder(order);
    setRevealedCount(0);
    setInput("");
    setElapsedMs(0);
    setFlashCorrect(false);
    setLastScore(null);
    setGameState("playing");
  }

  useEffect(() => {
    if (gameState !== "playing") return;
    inputRef.current?.focus();
    startTimeRef.current = Date.now();

    clockRef.current = setInterval(() => {
      setElapsedMs(Date.now() - startTimeRef.current);
    }, 50);

    letterTimerRef.current = setInterval(() => {
      setRevealedCount((c) => {
        const next = c + 1;
        if (next >= current.answer.length) {
          clearInterval(letterTimerRef.current);
          clearInterval(clockRef.current);
          const s = { points: 0, ...scoreLabel(0) };
          setLastScore(s);
          setScores((prev) => [...prev, s]);
          setGameState("failed");
        }
        return next;
      });
    }, REVEAL_INTERVAL);

    return () => {
      clearInterval(letterTimerRef.current);
      clearInterval(clockRef.current);
    };
  }, [gameState, clueIndex]);

  function handleSubmit() {
    if (input.trim().toUpperCase() === current.answer) {
      clearInterval(letterTimerRef.current);
      clearInterval(clockRef.current);
      const elapsed = Date.now() - startTimeRef.current;
      const points = calcScore(elapsed, totalMs);
      const s = { points, ...scoreLabel(points) };
      setLastScore(s);
      setScores((prev) => [...prev, s]);
      setFlashCorrect(true);
      setTimeout(() => setGameState("correct"), 500);
    } else {
      setShake(true);
      setTimeout(() => setShake(false), 500);
      setInput("");
    }
  }

  function nextClue() {
    if (clueIndex + 1 >= CLUES_PER_GAME) {
      setGameState("done");
    } else {
      setClueIndex((i) => i + 1);
      setGameState("reading");
    }
  }

  useEffect(() => {
    function handleKey(e) {
      if (e.key !== "Enter") return;
      if (gameState === "correct" || gameState === "failed") nextClue();
      if (gameState === "done") restart();
      if (gameState === "intro") setGameState("reading");
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [gameState, clueIndex]);

  function restart() {
    setClues(pickClues());
    setClueIndex(0);
    setScores([]);
    setLastScore(null);
    setGameState("intro");
  }

  const difficultyLabel = ["", "Easy", "Medium", "Hard"][current.difficulty];
  const difficultyColor = ["", "#7dd4a8", "#a8c8f0", "#e07070"][current.difficulty];

  const slots = current.answer.split("").map((letter, i) => {
    const revealPosition = revealOrder.indexOf(i);
    const revealed = revealPosition < revealedCount;
    return { letter, revealed };
  });

  const progressPct = Math.min(elapsedMs / totalMs, 1);
  const barColor = progressPct > 0.75 ? "#e07070" : progressPct > 0.5 ? "#e0a060" : "#a8c8f0";
  const readPct = 1 - (readCountdown / (READ_TIME / 1000));

  return (
    <div style={{
      minHeight: "100vh",
      background: "#111318",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "'Inter', sans-serif",
      color: "#eef0f5",
      padding: "2rem",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=Inter:wght@300;400;500&family=Space+Mono&display=swap');
        * { box-sizing: border-box; }

        :root {
          --accent: #a8c8f0;
          --accent-dim: #5a8ab8;
          --correct: #7dd4a8;
          --miss: #e07070;
          --bg: #111318;
          --surface: #1a1d24;
          --border: #2a2d36;
          --text: #eef0f5;
          --text-mid: #9098aa;
          --text-dim: #555b6a;
        }

        .title {
          font-family: 'Syne', sans-serif;
          font-size: clamp(2.2rem, 6vw, 3.2rem);
          font-weight: 700;
          letter-spacing: 0.12em;
          margin: 0;
          line-height: 1;
          text-transform: uppercase;
          background: linear-gradient(135deg, #ff6eb4 0%, #a855f7 25%, #3b82f6 50%, #10b981 75%, #f59e0b 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .subtitle {
          font-family: 'Inter', sans-serif;
          font-size: 0.72rem;
          font-weight: 300;
          letter-spacing: 0.18em;
          color: var(--text-dim);
          text-transform: uppercase;
          margin-bottom: 3rem;
          margin-top: 0.4rem;
        }
        .meta-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          width: 100%;
          max-width: 540px;
          margin-bottom: 1rem;
        }
        .meta-label {
          font-family: 'Inter', sans-serif;
          font-size: 0.72rem;
          font-weight: 500;
          letter-spacing: 0.06em;
          color: var(--text-dim);
          text-transform: uppercase;
        }
        .running-score {
          font-family: 'Inter', sans-serif;
          font-size: 0.78rem;
          color: var(--text-mid);
        }
        .running-score span { color: var(--accent); font-weight: 500; }
        .timebar-track {
          width: 100%;
          max-width: 540px;
          height: 3px;
          background: var(--surface);
          border-radius: 2px;
          margin-bottom: 2rem;
          overflow: hidden;
        }
        .clue-box {
          max-width: 540px;
          width: 100%;
          text-align: center;
          margin-bottom: 2rem;
        }
        .clue-text {
          font-family: 'Inter', sans-serif;
          font-size: clamp(1.05rem, 2.8vw, 1.35rem);
          font-weight: 400;
          line-height: 1.65;
          color: var(--text);
        }
        .hint-tag {
          display: inline-block;
          margin-top: 0.9rem;
          font-family: 'Inter', sans-serif;
          font-size: 0.65rem;
          font-weight: 500;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--text-dim);
          background: var(--surface);
          padding: 0.25rem 0.7rem;
          border-radius: 20px;
        }
        .read-label {
          font-family: 'Inter', sans-serif;
          font-size: 0.7rem;
          font-weight: 400;
          color: var(--text-dim);
          margin-top: 1.2rem;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.4rem;
        }
        .read-countdown {
          font-family: 'Inter', sans-serif;
          color: var(--text-mid);
          font-size: 0.78rem;
        }
        .slots {
          display: flex;
          gap: 0.45rem;
          justify-content: center;
          margin-bottom: 2.5rem;
          flex-wrap: wrap;
          max-width: 540px;
        }
        .slot {
          width: 46px;
          height: 54px;
          border-bottom: 2px solid var(--border);
          display: flex;
          align-items: flex-end;
          justify-content: center;
          padding-bottom: 0.3rem;
          font-family: 'Inter', sans-serif;
          font-size: 1.55rem;
          font-weight: 600;
          color: var(--accent);
          transition: color 0.25s, border-color 0.25s;
        }
        .slot.revealed {
          border-color: var(--accent-dim);
          animation: dropIn 0.3s ease;
        }
        .slot.correct-flash { color: var(--correct) !important; border-color: var(--correct) !important; }
        .slot.miss { color: var(--miss) !important; border-color: var(--miss) !important; }
        @keyframes dropIn {
          from { opacity: 0; transform: translateY(-8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .input-row {
          display: flex;
          gap: 0.6rem;
          align-items: center;
          justify-content: center;
        }
        .answer-input {
          background: var(--surface);
          border: 1.5px solid var(--border);
          border-radius: 8px;
          color: var(--text);
          font-family: 'Inter', sans-serif;
          font-size: 1rem;
          font-weight: 500;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          padding: 0.65rem 1rem;
          outline: none;
          width: 220px;
          text-align: center;
          transition: border-color 0.2s;
        }
        .answer-input:focus { border-color: var(--accent-dim); }
        .answer-input.correct {
          border-color: var(--correct);
          color: var(--correct);
        }
        .answer-input.shake {
          animation: shake 0.4s ease;
          border-color: var(--miss);
        }
        @keyframes shake {
          0%,100% { transform: translateX(0); }
          20% { transform: translateX(-7px); }
          40% { transform: translateX(7px); }
          60% { transform: translateX(-4px); }
          80% { transform: translateX(4px); }
        }
        .btn {
          background: transparent;
          border: 1.5px solid var(--border);
          border-radius: 8px;
          color: var(--text-mid);
          font-family: 'Inter', sans-serif;
          font-size: 0.75rem;
          font-weight: 500;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          padding: 0.65rem 1.4rem;
          cursor: pointer;
          transition: border-color 0.2s, color 0.2s, background 0.2s;
        }
        .btn:hover { border-color: var(--accent-dim); color: var(--accent); }
        .btn.primary {
          background: rgba(168,200,240,0.08);
          border-color: var(--accent-dim);
          color: var(--accent);
        }
        .btn.primary:hover { background: rgba(168,200,240,0.15); }
        .result-box { text-align: center; max-width: 420px; margin: 0 auto; }
        .result-word {
          font-family: 'Inter', sans-serif;
          font-size: 2.4rem;
          font-weight: 700;
          letter-spacing: -0.01em;
          margin-bottom: 0.4rem;
        }
        .result-label {
          font-family: 'Inter', sans-serif;
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          margin-bottom: 0.2rem;
        }
        .result-pts {
          font-family: 'Inter', sans-serif;
          font-size: 2.2rem;
          font-weight: 500;
          margin-bottom: 0.2rem;
        }
        .result-detail {
          font-family: 'Inter', sans-serif;
          font-size: 0.72rem;
          color: var(--text-dim);
          margin-bottom: 2rem;
        }
        .divider { width: 32px; height: 1px; background: var(--border); margin: 1.5rem auto; }
        .big-score {
          font-family: 'Inter', sans-serif;
          font-size: 5rem;
          font-weight: 500;
          color: var(--accent);
          line-height: 1;
          margin-bottom: 0.1rem;
        }
        .big-score-denom {
          font-family: 'Inter', sans-serif;
          font-size: 0.7rem;
          color: var(--text-dim);
          letter-spacing: 0.08em;
          margin-bottom: 0.4rem;
        }
        .rating {
          font-family: 'Inter', sans-serif;
          font-size: 0.8rem;
          font-weight: 600;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          margin-bottom: 2.5rem;
        }
        .score-list {
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
          margin-bottom: 2rem;
          width: 100%;
          max-width: 380px;
        }
        .score-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-family: 'Inter', sans-serif;
          font-size: 0.78rem;
          border-bottom: 1px solid var(--surface);
          padding-bottom: 0.35rem;
        }
        .score-word { color: var(--text-mid); font-weight: 400; }
        .score-pts { font-weight: 600; font-family: 'Inter', sans-serif; }
        .score-bar-wrap {
          width: 80px;
          height: 2px;
          background: var(--surface);
          border-radius: 1px;
          margin: 0 1rem;
          flex-shrink: 0;
        }
        .score-bar-fill { height: 100%; border-radius: 1px; }
      `}</style>

      <h1 className="title">Entendre</h1>
      <p className="subtitle">A game of double meanings</p>

      {/* INTRO */}
      {gameState === "intro" && (
        <div style={{ textAlign: "center", width: "100%", maxWidth: "480px" }}>
          <div style={{
            border: "1px solid #222",
            padding: "2.5rem 2rem",
            marginBottom: "2rem",
            textAlign: "left",
          }}>
            <p style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "0.7rem",
              letterSpacing: "0.2em",
              color: "var(--text)",
              fontWeight: "700",
              textTransform: "uppercase",
              marginBottom: "1.5rem",
              textAlign: "center",
            }}>How to play</p>

            {[
              { icon: "①", text: "A clue appears. Read it — words deliberately mean more than one thing. You have 5 seconds before the clock starts." },
              { icon: "②", text: "Once the clock starts, letter slots appear and fill in one by one every 5 seconds. Type your answer the moment you know it." },
              { icon: "③", text: "Each clue is worth up to 100 points. Your score decays in real time — the faster you answer, the more you keep. Wrong guesses don't cost points, so keep trying." },
              { icon: "④", text: "Ten clues per game, scored out of 1000. The first 4 are easier, the middle 4 moderate, the last 2 genuinely hard. Difficulty is shown next to each clue." },
            ].map(({ icon, text }) => (
              <div key={icon} style={{
                display: "flex",
                gap: "1rem",
                marginBottom: "1.2rem",
                alignItems: "flex-start",
              }}>
                <span style={{
                  fontFamily: "'DM Sans', serif",
                  fontSize: "1rem",
                  color: "#a8c8f0",
                  flexShrink: 0,
                  marginTop: "0.05rem",
                }}>{icon}</span>
                <p style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "0.75rem",
                  lineHeight: "1.6",
                  letterSpacing: "0.05em",
                  color: "#ccc",
                  margin: 0,
                }}>{text}</p>
              </div>
            ))}
          </div>
          <button className="btn primary" onClick={() => setGameState("reading")}>
            Begin →
          </button>
        </div>
      )}

      {/* READING */}
      {gameState === "reading" && (
        <div style={{ textAlign: "center", width: "100%", maxWidth: "560px" }}>
          <div className="meta-row">
            <span className="meta-label">Clue {clueIndex + 1} of {CLUES_PER_GAME}</span>
            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.68rem", fontWeight: "600", color: difficultyColor, letterSpacing: "0.08em", textTransform: "uppercase" }}>{difficultyLabel}</span>
            {scores.length > 0 && (
              <span className="running-score">Score <span>{totalScore}</span></span>
            )}
          </div>
          {/* Read progress bar — fills over 10s */}
          <div className="timebar-track">
            <div style={{
              height: "100%",
              width: `${readPct * 100}%`,
              background: "#2a2a2a",
              transition: "width 1s linear",
            }} />
          </div>
          <div className="clue-box">
            <p className="clue-text">"{current.clue}"</p>
            <span className="hint-tag">{current.hint}</span>
            <div className="read-label">
              starting in <span className="read-countdown">{readCountdown}</span>
            </div>
          </div>
        </div>
      )}

      {/* PLAYING */}
      {gameState === "playing" && (
        <div style={{ textAlign: "center", width: "100%", maxWidth: "560px" }}>
          <div className="meta-row">
            <span className="meta-label">Clue {clueIndex + 1} of {CLUES_PER_GAME}</span>
            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.68rem", fontWeight: "600", color: difficultyColor, letterSpacing: "0.08em", textTransform: "uppercase" }}>{difficultyLabel}</span>
            {scores.length > 0 && (
              <span className="running-score">Score <span>{totalScore}</span></span>
            )}
          </div>
          <div className="timebar-track">
            <div style={{
              height: "100%",
              width: `${(1 - progressPct) * 100}%`,
              background: barColor,
              transition: "width 0.05s linear, background 0.4s",
            }} />
          </div>
          <div className="clue-box" style={{ marginBottom: "1.5rem" }}>
            <p className="clue-text">"{current.clue}"</p>
          </div>
          <div className="slots">
            {slots.map((s, i) => (
              <div key={i} className={`slot${s.revealed ? " revealed" : ""}`}>
                {s.revealed ? s.letter : ""}
              </div>
            ))}
          </div>
          <div className="input-row">
            <input
              ref={inputRef}
              className={`answer-input${shake ? " shake" : ""}${flashCorrect ? " correct" : ""}`}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
              placeholder="your answer"
              maxLength={current.answer.length + 2}
              spellCheck={false}
            />
            <button className="btn" onClick={handleSubmit}>↵</button>
          </div>
        </div>
      )}

      {/* CORRECT */}
      {gameState === "correct" && lastScore && (
        <div style={{ textAlign: "center", width: "100%", maxWidth: "560px" }}>
          <div className="meta-row">
            <span className="meta-label">Clue {clueIndex + 1} of {CLUES_PER_GAME}</span>
            <span className="running-score">Score <span>{totalScore}</span></span>
          </div>
          <div className="slots" style={{ marginBottom: "1.5rem" }}>
            {current.answer.split("").map((letter, i) => (
              <div key={i} className="slot correct-flash revealed">{letter}</div>
            ))}
          </div>
          <div className="result-box">
            <div className="result-word" style={{ color: lastScore.color }}>{current.answer}</div>
            <div className="result-label" style={{ color: lastScore.color }}>{lastScore.label}</div>
            <div className="result-pts" style={{ color: lastScore.color }}>+{lastScore.points}</div>
            <div className="result-detail">out of {MAX_CLUE_SCORE} possible</div>
            <button className="btn primary" onClick={nextClue}>
              {clueIndex + 1 >= CLUES_PER_GAME ? "See final score →" : "Next clue →"}
            </button>
          </div>
        </div>
      )}

      {/* FAILED */}
      {gameState === "failed" && (
        <div style={{ textAlign: "center", width: "100%", maxWidth: "560px" }}>
          <div className="meta-row">
            <span className="meta-label">Clue {clueIndex + 1} of {CLUES_PER_GAME}</span>
            <span className="running-score">Score <span>{totalScore}</span></span>
          </div>
          <div className="slots" style={{ marginBottom: "1.5rem" }}>
            {current.answer.split("").map((letter, i) => (
              <div key={i} className="slot miss revealed">{letter}</div>
            ))}
          </div>
          <div className="result-box">
            <div className="result-word" style={{ color: "#e07070" }}>{current.answer}</div>
            <div className="result-label" style={{ color: "#e07070" }}>MISSED</div>
            <div className="result-pts" style={{ color: "#e07070" }}>+0</div>
            <div className="result-detail">all letters revealed — no points</div>
            <div className="divider" />
            <button className="btn primary" onClick={nextClue}>
              {clueIndex + 1 >= CLUES_PER_GAME ? "See final score →" : "Next clue →"}
            </button>
          </div>
        </div>
      )}

      {/* DONE */}
      {gameState === "done" && (() => {
        const rating = totalRating(totalScore);
        return (
          <div style={{ textAlign: "center", width: "100%", maxWidth: "420px" }}>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.62rem", letterSpacing: "0.25em", color: "#555b6a", textTransform: "uppercase", marginBottom: "0.5rem" }}>
              Final score
            </p>
            <div className="big-score">{totalScore}</div>
            <div className="big-score-denom">out of {maxScore}</div>
            <div className="divider" />
            <div className="rating" style={{ color: rating.color }}>{rating.label}</div>
            <div className="score-list">
              {clues.map((c, i) => {
                const s = scores[i];
                const pct = s ? s.points / MAX_CLUE_SCORE : 0;
                return (
                  <div className="score-row" key={i}>
                    <span className="score-word">{c.answer}</span>
                    <span style={{ fontSize: "0.6rem", color: ["", "#7dd4a8", "#a8c8f0", "#e07070"][c.difficulty], fontWeight: "600", letterSpacing: "0.08em", textTransform: "uppercase", marginLeft: "auto", marginRight: "0.75rem" }}>
                      {["", "Easy", "Med", "Hard"][c.difficulty]}
                    </span>
                    <div className="score-bar-wrap">
                      <div className="score-bar-fill" style={{ width: `${pct * 100}%`, background: s ? s.color : "#1a1a1a" }} />
                    </div>
                    {s !== undefined ? (
                      <span className="score-pts" style={{ color: s.color }}>{s.points}</span>
                    ) : (
                      <span style={{ color: "#222" }}>—</span>
                    )}
                  </div>
                );
              })}
            </div>
            <button className="btn" onClick={restart}>Play again</button>
          </div>
        );
      })()}
    </div>
  );
}
