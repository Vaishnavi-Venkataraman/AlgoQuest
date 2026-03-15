export const CHAPTERS = [
  {
    id: 'arrays',
    title: 'The Array Archipelago',
    subtitle: 'Arrays & Dynamic Arrays',
    icon: '📦',
    color: '#7c6fff',
    xp: 60,
    difficulty: 'Beginner',
    world: 'The Foundations',
    story: `You wash ashore the Array Archipelago — a chain of islands each numbered from zero. The islanders store everything in ordered sequence. "Index zero is always the first island," says the elder <span class='c-name'>Arro</span>.`,
    concepts: ['Array indexing (0-based)', 'Dynamic arrays', 'Time complexity of access: O(1)', 'Insertion/deletion: O(n)'],
    questions: [
      {
        story: `Elder <span class='c-name'>Arro</span> points to a row of 5 huts numbered 0–4. "What is the index of the third hut?"`,
        challenge: 'In a 0-indexed array, what index holds the 3rd element?',
        type: 'mcq',
        options: ['0', '1', '2', '3'],
        answer: 2,
        explanation: 'Arrays are 0-indexed. The 1st element is index 0, so the 3rd element is index 2.'
      },
      {
        story: `A villager needs to access the last hut in an array of length n.`,
        challenge: 'How do you access the last element of an array of length n?',
        type: 'mcq',
        options: ['array[n]', 'array[n-1]', 'array[n+1]', 'array[last]'],
        answer: 1,
        explanation: 'The last element is at index n-1 because indices go from 0 to n-1.'
      },
      {
        story: `<span class='c-name'>Arro</span> asks: "I need to insert a new hut in the middle of our island chain. How long does that take?"`,
        challenge: 'What is the time complexity of inserting at the middle of an array?',
        type: 'mcq',
        options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
        answer: 2,
        explanation: 'Inserting in the middle requires shifting all subsequent elements — O(n) in the worst case.'
      },
      {
        story: `The elder quizzes you on access speed.`,
        challenge: 'Accessing an array element by index is:',
        type: 'mcq',
        options: ['O(n)', 'O(log n)', 'O(1)', 'O(n log n)'],
        answer: 2,
        explanation: 'Array access by index is O(1) — constant time — because the memory address is computed directly.'
      }
    ]
  },
  {
    id: 'linkedlists',
    title: 'The Linked Labyrinth',
    subtitle: 'Linked Lists',
    icon: '🔗',
    color: '#00d9b8',
    xp: 70,
    difficulty: 'Beginner',
    world: 'The Foundations',
    story: `In the Linked Labyrinth, every room has a door that points to the next room — but you must follow them one by one. Guide <span class='c-name'>Linara</span> through the chain.`,
    concepts: ['Singly & doubly linked lists', 'Nodes with pointers', 'O(n) access', 'O(1) insert at head'],
    questions: [
      {
        story: `<span class='c-name'>Linara</span> says: "Each room holds treasure and a key to the next. What is each room called?"`,
        challenge: 'The basic unit of a linked list is called a:',
        type: 'mcq',
        options: ['Index', 'Node', 'Bucket', 'Vertex'],
        answer: 1,
        explanation: 'A linked list is made of Nodes, each containing data and a pointer (reference) to the next node.'
      },
      {
        story: `To reach room 5, Linara must walk through rooms 1, 2, 3, 4, 5 one by one.`,
        challenge: 'What is the time complexity of accessing the nth element in a linked list?',
        type: 'mcq',
        options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
        answer: 2,
        explanation: 'Unlike arrays, linked lists have no direct index. You must traverse from the head — O(n).'
      },
      {
        story: `Linara wants to add a new room at the very beginning of the labyrinth.`,
        challenge: 'Inserting at the head of a linked list is:',
        type: 'mcq',
        options: ['O(n)', 'O(log n)', 'O(n²)', 'O(1)'],
        answer: 3,
        explanation: 'Inserting at the head just updates the head pointer — O(1), no traversal needed.'
      },
      {
        story: `A doubly-linked room has TWO doors.`,
        challenge: 'In a doubly linked list, each node contains:',
        type: 'mcq',
        options: ['Only next pointer', 'Only prev pointer', 'Both next and prev pointers', 'An array of pointers'],
        answer: 2,
        explanation: 'Doubly linked lists store both next and prev pointers, allowing traversal in both directions.'
      }
    ]
  },
  {
    id: 'stacks-queues',
    title: 'The Stack & Queue Citadel',
    subtitle: 'Stacks, Queues & Deques',
    icon: '🏛️',
    color: '#ff6b9d',
    xp: 70,
    difficulty: 'Beginner',
    world: 'The Foundations',
    story: `Two ancient towers guard the Citadel. The left tower serves the last person who climbed in. The right tower serves the first. <span class='c-name'>Sage Vera</span> guards both.`,
    concepts: ['Stack: LIFO', 'Queue: FIFO', 'Push/Pop/Peek', 'Use cases: undo, BFS'],
    questions: [
      {
        story: `The left tower: last in, first out. What structure is this?`,
        challenge: 'LIFO (Last In, First Out) describes a:',
        type: 'mcq',
        options: ['Queue', 'Stack', 'Array', 'Heap'],
        answer: 1,
        explanation: 'A Stack follows LIFO — the most recently added element is the first to be removed. Like a stack of plates.'
      },
      {
        story: `<span class='c-name'>Vera</span> asks: "A browser's back button stores visited pages. Which structure fits?"`,
        challenge: 'Browser back/forward history is best modelled by a:',
        type: 'mcq',
        options: ['Queue', 'Stack', 'Linked list', 'Hash map'],
        answer: 1,
        explanation: 'A Stack perfectly models undo/redo and browser history — each page is pushed, and going back pops it.'
      },
      {
        story: `The right tower handles a line of visitors in the order they arrived.`,
        challenge: 'FIFO (First In, First Out) describes a:',
        type: 'mcq',
        options: ['Stack', 'Tree', 'Queue', 'Graph'],
        answer: 2,
        explanation: 'A Queue is FIFO — the first element added is the first removed. Like a ticket line.'
      },
      {
        story: `<span class='c-name'>Vera</span> asks about BFS graph traversal.`,
        challenge: 'BFS (Breadth-First Search) uses which structure internally?',
        type: 'mcq',
        options: ['Stack', 'Queue', 'Set', 'Array'],
        answer: 1,
        explanation: 'BFS uses a Queue to process nodes level by level — visiting all neighbours before going deeper.'
      }
    ]
  },
  {
    id: 'hashmaps',
    title: 'The Hashing Halls',
    subtitle: 'Hash Maps & Hash Sets',
    icon: '🗺️',
    color: '#ffb347',
    xp: 80,
    difficulty: 'Intermediate',
    world: 'The Middle Kingdoms',
    story: `In the Hashing Halls, every key has a secret chamber assigned by the Hash Oracle. "Tell me a key," says <span class='c-name'>Oracle Hex</span>, "and I will find your value instantly."`,
    concepts: ['Hash function', 'O(1) average lookup', 'Collision handling', 'Load factor'],
    questions: [
      {
        story: `<span class='c-name'>Oracle Hex</span>: "What converts a key into its chamber number?"`,
        challenge: 'A function that maps keys to array indices is called a:',
        type: 'mcq',
        options: ['Sort function', 'Hash function', 'Pointer', 'Reducer'],
        answer: 1,
        explanation: 'A hash function converts a key (like a string) to an integer index in the underlying array.'
      },
      {
        story: `"On average, how fast can I look up any value in my halls?" asks the Oracle.`,
        challenge: 'Average time complexity of hash map lookup:',
        type: 'mcq',
        options: ['O(n)', 'O(log n)', 'O(1)', 'O(n²)'],
        answer: 2,
        explanation: 'Hash maps achieve O(1) average lookup by computing the index directly from the key via the hash function.'
      },
      {
        story: `Two keys produce the same chamber number. Chaos ensues!`,
        challenge: 'When two keys hash to the same index, this is called:',
        type: 'mcq',
        options: ['Overflow', 'Collision', 'Deadlock', 'Stack overflow'],
        answer: 1,
        explanation: 'A collision occurs when two different keys produce the same hash index. Handled via chaining or open addressing.'
      },
      {
        story: `The Oracle warns: "When my halls get too crowded, lookups slow down."`,
        challenge: 'Worst case time complexity for hash map lookup (many collisions):',
        type: 'mcq',
        options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
        answer: 2,
        explanation: 'In the worst case (all keys collide), a hash map degrades to O(n). Good hash functions and rehashing prevent this.'
      }
    ]
  },
  {
    id: 'trees',
    title: 'The Forest of Trees',
    subtitle: 'Binary Trees & BST',
    icon: '🌳',
    color: '#4ade80',
    xp: 90,
    difficulty: 'Intermediate',
    world: 'The Middle Kingdoms',
    story: `The Forest of Trees holds ancient knowledge arranged in branches. Every tree starts at a root. <span class='c-name'>Elder Root</span> guides you through left and right paths.`,
    concepts: ['Binary tree structure', 'BST property', 'Inorder/Preorder/Postorder', 'Height & depth'],
    questions: [
      {
        story: `<span class='c-name'>Elder Root</span>: "In my Binary Search Tree, every left child is smaller than its parent. Where do larger values go?"`,
        challenge: 'In a BST, where are values larger than the root stored?',
        type: 'mcq',
        options: ['Left subtree', 'Right subtree', 'In the root', 'Randomly'],
        answer: 1,
        explanation: 'BST property: all nodes in the right subtree are GREATER than the parent. Left subtree holds smaller values.'
      },
      {
        story: `You need to visit nodes in sorted order from a BST.`,
        challenge: 'Which traversal visits BST nodes in sorted (ascending) order?',
        type: 'mcq',
        options: ['Preorder', 'Postorder', 'Inorder', 'Level-order'],
        answer: 2,
        explanation: 'Inorder traversal (Left → Root → Right) of a BST yields elements in ascending sorted order.'
      },
      {
        story: `<span class='c-name'>Elder Root</span>: "How quickly can I search for a value in a balanced BST?"`,
        challenge: 'Search time in a balanced BST:',
        type: 'mcq',
        options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
        answer: 1,
        explanation: 'In a balanced BST, each comparison halves the remaining search space — O(log n), like binary search.'
      },
      {
        story: `The tree becomes lopsided — all nodes lean right like a chain.`,
        challenge: 'A degenerate (skewed) BST has search time of:',
        type: 'mcq',
        options: ['O(log n)', 'O(1)', 'O(n)', 'O(n log n)'],
        answer: 2,
        explanation: 'A degenerate BST is essentially a linked list — O(n) search. Self-balancing trees (AVL, Red-Black) prevent this.'
      }
    ]
  },
  {
    id: 'graphs',
    title: 'The Graph Galaxy',
    subtitle: 'Graphs, BFS & DFS',
    icon: '🌐',
    color: '#38bdf8',
    xp: 100,
    difficulty: 'Intermediate',
    world: 'The Middle Kingdoms',
    story: `In the Graph Galaxy, every planet connects to others via edges. <span class='c-name'>Navigator Kira</span> pilots through directed and undirected skies.`,
    concepts: ['Directed vs undirected', 'Adjacency list/matrix', 'BFS: shortest path', 'DFS: cycle detection, topo sort'],
    questions: [
      {
        story: `<span class='c-name'>Kira</span>: "Some connections go both ways. Some only one way. What are these called?"`,
        challenge: 'A graph where edges have direction is called:',
        type: 'mcq',
        options: ['Undirected graph', 'Weighted graph', 'Directed graph (digraph)', 'Tree'],
        answer: 2,
        explanation: 'A directed graph (digraph) has edges with direction — you can go from A to B but not necessarily B to A.'
      },
      {
        story: `Kira needs to find the shortest path between two planets.`,
        challenge: 'Which algorithm finds the shortest path in an unweighted graph?',
        type: 'mcq',
        options: ['DFS', 'BFS', 'Binary search', 'Quicksort'],
        answer: 1,
        explanation: 'BFS explores level by level, guaranteeing the shortest path (fewest edges) in an unweighted graph.'
      },
      {
        story: `A dense galaxy has many connections. Kira stores it as a 2D grid.`,
        challenge: 'Storing a graph as a 2D array is called:',
        type: 'mcq',
        options: ['Adjacency list', 'Adjacency matrix', 'Edge set', 'Linked list'],
        answer: 1,
        explanation: 'An adjacency matrix is a 2D boolean/weight array where matrix[i][j]=1 means an edge between i and j.'
      },
      {
        story: `<span class='c-name'>Kira</span>: "DFS goes deep before going wide. What data structure does it use internally?"`,
        challenge: 'DFS uses which data structure (explicitly or via recursion)?',
        type: 'mcq',
        options: ['Queue', 'Stack', 'Heap', 'Array'],
        answer: 1,
        explanation: 'DFS uses a Stack (or the call stack via recursion) to backtrack and explore deeply before moving to sibling nodes.'
      }
    ]
  },
  {
    id: 'sorting',
    title: 'The Sorting Sanctum',
    subtitle: 'Sorting Algorithms',
    icon: '⚡',
    color: '#f472b6',
    xp: 90,
    difficulty: 'Intermediate',
    world: 'The Middle Kingdoms',
    story: `The Sorting Sanctum's monks have different ways of arranging scrolls. Some are slow but simple. Others divide and conquer. <span class='c-name'>Monk Aleph</span> teaches each method.`,
    concepts: ['Bubble sort O(n²)', 'Merge sort O(n log n)', 'Quick sort O(n log n) avg', 'Counting sort O(n+k)'],
    questions: [
      {
        story: `The slowest monk compares each adjacent pair and swaps them repeatedly.`,
        challenge: 'Bubble sort\'s worst-case time complexity is:',
        type: 'mcq',
        options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'],
        answer: 2,
        explanation: 'Bubble sort compares every pair in every pass — O(n²) in the worst case.'
      },
      {
        story: `<span class='c-name'>Monk Aleph</span> uses divide-and-conquer: split into halves, sort each, merge back.`,
        challenge: 'Merge sort\'s time complexity in all cases is:',
        type: 'mcq',
        options: ['O(n²)', 'O(n)', 'O(n log n)', 'O(log n)'],
        answer: 2,
        explanation: 'Merge sort always splits in half (log n levels) and merges in O(n) per level — O(n log n) guaranteed.'
      },
      {
        story: `Quick sort picks a pivot. On average it's blazing fast, but one bad pivot...`,
        challenge: 'Quick sort\'s worst-case time complexity (bad pivot every time):',
        type: 'mcq',
        options: ['O(n log n)', 'O(n)', 'O(n²)', 'O(log n)'],
        answer: 2,
        explanation: 'If the pivot is always the smallest/largest element (sorted input), quicksort degrades to O(n²). Average case is O(n log n).'
      },
      {
        story: `A monk sorts integers between 0 and 100 without comparisons.`,
        challenge: 'Which sorting algorithm can run in O(n) for integers in a known range?',
        type: 'mcq',
        options: ['Merge sort', 'Quick sort', 'Counting sort', 'Heap sort'],
        answer: 2,
        explanation: 'Counting sort runs in O(n+k) where k is the range of values — it beats comparison sorts for bounded integers.'
      }
    ]
  },
  {
    id: 'heaps',
    title: 'The Heap Highlands',
    subtitle: 'Heaps & Priority Queues',
    icon: '⛰️',
    color: '#a78bfa',
    xp: 80,
    difficulty: 'Advanced',
    world: 'The High Peaks',
    story: `In the Heap Highlands, the greatest warrior always stands at the summit. <span class='c-name'>Commander Peak</span> maintains the max-heap — the strongest always at the top.`,
    concepts: ['Max-heap & min-heap', 'Heapify: O(log n)', 'Priority queue', 'Heap sort'],
    questions: [
      {
        story: `<span class='c-name'>Commander Peak</span>: "My mountain always has the strongest at the very top."`,
        challenge: 'In a max-heap, the root always contains:',
        type: 'mcq',
        options: ['The smallest element', 'The middle element', 'The largest element', 'A random element'],
        answer: 2,
        explanation: 'A max-heap guarantees the largest element is always at the root. Every parent is ≥ its children.'
      },
      {
        story: `A new warrior joins and must find their place in the hierarchy.`,
        challenge: 'Inserting into a heap takes:',
        type: 'mcq',
        options: ['O(1)', 'O(n)', 'O(log n)', 'O(n log n)'],
        answer: 2,
        explanation: 'Insertion adds to the end and then "bubbles up" — at most log n levels high, so O(log n).'
      },
      {
        story: `A scheduler always processes the highest-priority task first.`,
        challenge: 'A heap is most useful for implementing:',
        type: 'mcq',
        options: ['Binary search', 'Priority queue', 'Stack', 'Hash map'],
        answer: 1,
        explanation: 'A heap is the natural backing structure for a priority queue — O(log n) insert and O(log n) extract-min/max.'
      },
      {
        story: `Commander Peak sorts all warriors using the heap.`,
        challenge: 'Heap sort time complexity:',
        type: 'mcq',
        options: ['O(n²)', 'O(n)', 'O(n log n)', 'O(log n)'],
        answer: 2,
        explanation: 'Heap sort builds a heap in O(n) then extracts max n times at O(log n) each — O(n log n) total.'
      }
    ]
  },
  {
    id: 'dp',
    title: 'The DP Dungeon',
    subtitle: 'Dynamic Programming',
    icon: '🧠',
    color: '#fb923c',
    xp: 120,
    difficulty: 'Advanced',
    world: 'The High Peaks',
    story: `The DP Dungeon's puzzles repeat themselves. <span class='c-name'>Wizard Memo</span> discovered: "Never solve the same sub-problem twice. Remember your answers."`,
    concepts: ['Overlapping subproblems', 'Optimal substructure', 'Memoization (top-down)', 'Tabulation (bottom-up)'],
    questions: [
      {
        story: `<span class='c-name'>Wizard Memo</span>: "The key to DP is solving each sub-problem only once. What is this called?"`,
        challenge: 'Storing and reusing answers to sub-problems is called:',
        type: 'mcq',
        options: ['Recursion', 'Memoization', 'Iteration', 'Greedy'],
        answer: 1,
        explanation: 'Memoization caches sub-problem results so they are computed only once — turning exponential recursion into polynomial time.'
      },
      {
        story: `Computing Fibonacci naively is slow. fib(40) calls fib(38) many times.`,
        challenge: 'Fibonacci without memoization has time complexity:',
        type: 'mcq',
        options: ['O(n)', 'O(n log n)', 'O(2ⁿ)', 'O(n²)'],
        answer: 2,
        explanation: 'Naive Fibonacci is O(2ⁿ) — each call branches into 2 calls. With memoization/DP it becomes O(n).'
      },
      {
        story: `The wizard builds a table from the ground up, row by row.`,
        challenge: 'Building a DP solution iteratively from smallest subproblems upward is called:',
        type: 'mcq',
        options: ['Memoization', 'Backtracking', 'Tabulation (bottom-up DP)', 'Greedy'],
        answer: 2,
        explanation: 'Tabulation (bottom-up) fills a table starting from base cases, avoiding recursion overhead entirely.'
      },
      {
        story: `The wizard checks if a problem is suitable for DP.`,
        challenge: 'A problem is a candidate for DP if it has:',
        type: 'mcq',
        options: ['Only one solution', 'Overlapping subproblems and optimal substructure', 'A sorted input', 'No recursion'],
        answer: 1,
        explanation: 'DP applies when a problem has overlapping subproblems (same sub-problems recur) and optimal substructure (optimal solution built from optimal sub-solutions).'
      }
    ]
  },
  {
    id: 'complexity',
    title: 'The Complexity Colosseum',
    subtitle: 'Time & Space Complexity',
    icon: '⏱️',
    color: '#e879f9',
    xp: 100,
    difficulty: 'Advanced',
    world: 'The High Peaks',
    story: `In the Complexity Colosseum, algorithms compete not just for correctness — but for speed and memory efficiency. <span class='c-name'>Judge Omega</span> rates every contestant.`,
    concepts: ['Big O notation', 'O(1) to O(n!)', 'Best/average/worst case', 'Space complexity'],
    questions: [
      {
        story: `<span class='c-name'>Judge Omega</span>: "This algorithm's runtime stays constant regardless of input size."`,
        challenge: 'Constant time complexity is written as:',
        type: 'mcq',
        options: ['O(n)', 'O(log n)', 'O(1)', 'O(n²)'],
        answer: 2,
        explanation: 'O(1) means the operation takes the same time regardless of input size — like accessing an array by index.'
      },
      {
        story: `An algorithm doubles its work every time input size grows by one.`,
        challenge: 'Doubling with each input addition is:',
        type: 'mcq',
        options: ['O(n)', 'O(n²)', 'O(2ⁿ)', 'O(log n)'],
        answer: 2,
        explanation: 'O(2ⁿ) is exponential — grows extremely fast. Naive recursive Fibonacci and brute-force subset enumeration fall here.'
      },
      {
        story: `<span class='c-name'>Judge Omega</span>: "Binary search halves the problem space each step."`,
        challenge: 'Halving the problem each step gives time complexity:',
        type: 'mcq',
        options: ['O(n)', 'O(1)', 'O(n log n)', 'O(log n)'],
        answer: 3,
        explanation: 'O(log n) — logarithmic — is very efficient. Binary search on 1 billion items needs only ~30 steps.'
      },
      {
        story: `Two nested loops each running n times.`,
        challenge: 'Two nested loops each running n iterations have complexity:',
        type: 'mcq',
        options: ['O(n)', 'O(2n)', 'O(n²)', 'O(log n)'],
        answer: 2,
        explanation: 'Two nested loops of n give n × n = n² comparisons — O(n²). Common in naive sorting algorithms like bubble sort.'
      }
    ]
  }
];

export const WORLDS = [
  { id: 'foundations', name: 'The Foundations', color: '#7c6fff', chapters: ['arrays', 'linkedlists', 'stacks-queues'] },
  { id: 'middle', name: 'The Middle Kingdoms', color: '#00d9b8', chapters: ['hashmaps', 'trees', 'graphs', 'sorting'] },
  { id: 'peaks', name: 'The High Peaks', color: '#fb923c', chapters: ['heaps', 'dp', 'complexity'] }
];

export const BADGES = [
  { id: 'first_blood', name: 'First Blood', icon: '⚔️', description: 'Complete your first chapter' },
  { id: 'array_master', name: 'Array Master', icon: '📦', description: 'Complete Arrays' },
  { id: 'tree_whisperer', name: 'Tree Whisperer', icon: '🌳', description: 'Complete Trees' },
  { id: 'dp_sage', name: 'DP Sage', icon: '🧠', description: 'Complete Dynamic Programming' },
  { id: 'streak_3', name: 'On Fire', icon: '🔥', description: '3-day streak' },
  { id: 'streak_7', name: 'Unstoppable', icon: '⚡', description: '7-day streak' },
  { id: 'xp_500', name: 'Rising Star', icon: '⭐', description: 'Earn 500 XP' },
  { id: 'xp_2000', name: 'Legend', icon: '👑', description: 'Earn 2000 XP' },
  { id: 'perfect_10', name: 'Perfectionist', icon: '💎', description: '10 correct in a row' },
  { id: 'completionist', name: 'Completionist', icon: '🏆', description: 'Finish all chapters' }
];
