export type ProjectAccent = "coral" | "mint" | "lavender";

export type ChapterStudyLayout = "scan" | "tempo" | "breath" | "recovery";

/** One scroll-driven hot-reload edit applied on top of a chapter's source. */
export type ChapterCodeEdit = {
  id: string;
  before: string;
  after: string;
  reloadTime: number;
  narration: string;
};

/**
 * Simplified Dart shown "under the hood" of each featured study — the real
 * heart of the app, kept honest and reviewable.
 */
export type ChapterCode = {
  source: string;
  edits: readonly ChapterCodeEdit[];
  /** Terminal-style build stamp. */
  compileStamp: string;
};

/**
 * The editorial layer of a field study: an opinionated headline, the three
 * decisions the study walks through, and an optional hand-drawn ink annotation.
 */
export type ChapterStudy = {
  layout: ChapterStudyLayout;
  headline: string;
  notes: readonly string[];
  illustration?: {
    src: string;
    alt: string;
    /** Layout hint for the ink's board position (e.g. "is-plate"). */
    className: string;
  };
};

export type ProjectImage =
  | {
      kind: "image";
      src: string;
      alt: string;
      label: string;
    }
  | {
      kind: "ui";
      alt: string;
      label: string;
    };

export type ChapterProofPoint = {
  label: string;
  value: string;
  detail: string;
};

export type ChapterArchitectureStep = {
  label: string;
  detail: string;
  layer: string;
};

export type Chapter = {
  index: string;
  /** Featured chapters appear in the interactive experience; the rest stay in the static archive. */
  featured: boolean;
  slug: string;
  eyebrow: string;
  title: string;
  description: string;
  year: string;
  /** A project-specific proof label; avoid implying every build is shipped. */
  status: string;
  outcome: string;
  url: string;
  sourceLabel: string;
  accent: ProjectAccent;
  metric: string;
  role: string;
  challenge: string;
  constraints: string;
  process: string;
  decisions: string;
  result: string;
  stack: readonly string[];
  gallery: readonly ProjectImage[];
  /** Proof-led additions for a flagship build; omitted for smaller studies. */
  proofPoints?: readonly ChapterProofPoint[];
  architecture?: {
    kicker: string;
    title: string;
    summary: string;
    steps: readonly ChapterArchitectureStep[];
  };
  /** Featured studies only: editorial + code layers for the interactive experience. */
  study?: ChapterStudy;
  code?: ChapterCode;
};

/** The current archive is the source for both the static and interactive views. */
export const chapters = [
  {
    index: "01",
    featured: true,
    slug: "nutraize",
    eyebrow: "Flutter · Supabase · AI",
    title: "Nutraize",
    description:
      "A camera-first nutrition app that turns a plate into a useful macro log in a 15-second loop.",
    year: "Live product",
    status: "Live product",
    outcome: "15-second scan-to-macro target",
    url: "https://nutraize.org",
    sourceLabel: "Open product",
    accent: "coral",
    metric: "15 sec scan-to-macro target",
    study: {
      layout: "scan",
      headline: "A meal log should feel like relief, not homework.",
      notes: ["a plate is the input", "recognition stays editable", "one tap finishes the loop"],
      illustration: {
        src: "/project-media/field-notes/nutraize-plate.png",
        alt: "Hand-drawn plate diagram annotating the capture to detection decision",
        className: "is-plate",
      },
    },
    role: "Mobile product design, Flutter implementation, Supabase integration, and the AI-assisted capture-to-log workflow across the Go scan worker.",
    proofPoints: [
      {
        label: "Loop target",
        value: "15 sec",
        detail: "scan → editable macro log",
      },
      {
        label: "Input paths",
        value: "4 modes",
        detail: "food · label · barcode · gallery",
      },
      {
        label: "Recovery",
        value: "Async",
        detail: "pending scans survive app transitions",
      },
      {
        label: "Enrichment",
        value: "3 layers",
        detail: "FatSecret · local DB · estimate fallback",
      },
    ],
    architecture: {
      kicker: "Engineering proof / Nutraize scan pipeline",
      title: "The interface is only the first layer.",
      summary:
        "A scan stays useful because the client, queue, model, lookup services, and diary agree on one recoverable state.",
      steps: [
        {
          label: "01 / Capture",
          detail: "Flutter camera or nutrition-label input",
          layer: "Client",
        },
        {
          label: "02 / Store",
          detail: "Compress → upload to Supabase Storage",
          layer: "Data",
        },
        {
          label: "03 / Queue",
          detail: "Authenticated /scan request → Go worker",
          layer: "Backend",
        },
        {
          label: "04 / Detect",
          detail: "Gemini extracts structured food or label data",
          layer: "Model",
        },
        {
          label: "05 / Enrich",
          detail: "FatSecret → local food DB → estimate fallback",
          layer: "Lookup",
        },
        {
          label: "06 / Recover",
          detail: "Supabase result → notification / pending state",
          layer: "State",
        },
        {
          label: "07 / Log",
          detail: "Editable result → logged meal",
          layer: "Product",
        },
      ],
    },
    challenge:
      "Manual calorie tracking asks people to search databases, type every ingredient, and guess portions. The product had to make the first useful log feel immediate.",
    constraints:
      "The flow needed to work for mixed and home-cooked plates without relying on a huge keyword database, while keeping the first scan barrier-free and privacy-conscious.",
    process:
      "I shaped the core loop around capture → detect → log, then layered barcode lookup, macro targets, streaks, weight trends, and fasting tools around that single moment of relief.",
    decisions:
      "Flutter keeps the mobile surface consistent; Supabase handles the product data layer and realtime updates; async processing keeps the AI scan from blocking the UI.",
    result:
      "The public product is active on Android with an iOS waitlist, and its published product metric is a 15-second scan-to-macro loop.",
    stack: ["Flutter", "Supabase", "Go scan worker", "Google Cloud", "AI food detection", "Barcode scanning"],
    gallery: [
      {
        kind: "image",
        src: "/project-media/nutraize-capture.jpeg",
        alt: "Nutraize scanning a meal",
        label: "Capture / scan",
      },
      {
        kind: "image",
        src: "/project-media/nutraize-detect.jpeg",
        alt: "Nutraize nutrition result screen",
        label: "Detect / macros",
      },
      {
        kind: "image",
        src: "/project-media/nutraize-log.jpeg",
        alt: "Nutraize product screen",
        label: "Log / reflect",
      },
    ],
    code: {
      compileStamp: "✓ Compiling nutraize · Flutter · Supabase · AI food detection",
      source: `// nutraize/lib/food_scanner.dart
class FoodScanner extends StatefulWidget {
  const FoodScanner({super.key});

  @override
  State<FoodScanner> createState() => _FoodScannerState();
}

class _FoodScannerState extends State<FoodScanner> {
  ScanState _state = ScanState.idle;
  FoodResult? _result;

  Future<void> _scanMeal() async {
    setState(() => _state = ScanState.scanning);
    final image = await _camera.capture();
    final result = await _ai.detect(image);
    setState(() {
      _result = result;
      _state = ScanState.detected;
    });
  }

  void _logMeal() async {
    await _supabase.insert('logs', _result!.toMap());
    setState(() => _state = ScanState.logged);
  }

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        if (_state == ScanState.idle)
          ElevatedButton(
            onPressed: _scanMeal,
            child: const Text('Scan meal'),
          ),
        if (_result != null)
          MacroCard(macros: _result!.macros),
        if (_state == ScanState.logged)
          const Text('✓ Logged · streak +1'),
      ],
    );
  }
}`,
      edits: [
        {
          id: "color",
          before: "child: const Text('Scan meal')",
          after: "child: const Text('Scan meal'), style: ElevatedButton.styleFrom(backgroundColor: Color(0xFFFF6B4A))",
          reloadTime: 280,
          narration: "Recolor the scanner surface — live.",
        },
        {
          id: "haptic",
          before: "await _supabase.insert",
          after: "HapticFeedback.light(); await _supabase.insert",
          reloadTime: 340,
          narration: "Add haptic feedback before the log persists.",
        },
      ],
    },
  },
  {
    index: "02",
    featured: false,
    slug: "sell-gaming-gear",
    eyebrow: "React Native · Node.js",
    title: "Sell Gaming Gear",
    description:
      "A mobile-first listing flow for turning gaming gear details into a reviewable listing without the form fatigue.",
    year: "2025",
    status: "UI prototype",
    outcome: "A focused draft → review flow",
    url: "https://github.com/Ajaysingh76/SellGamingGear",
    sourceLabel: "View repository",
    accent: "mint",
    metric: "5 listing inputs, one clear next step",
    role: "React Native UI implementation, form structure, field states, and the listing interaction model.",
    challenge:
      "Selling gear starts with a lot of small decisions: what it is, its condition, price, category, and the story behind it. The form needed to feel quick on a phone.",
    constraints:
      "The public repository is a UI form prototype; backend integration, validation, and image upload were intentionally left as next steps rather than implied as shipped features.",
    process:
      "I grouped the information into a scannable sequence, used chips for category selection, and separated Preview Listing from Submit for Review so the user can pause before publishing.",
    decisions:
      "React Native CLI gives the form one cross-platform surface; picker controls and chip states reduce typing; the repository also lays groundwork for image picker and navigation work.",
    result:
      "A clear listing UI that is ready for validation, image upload, and backend wiring in the next product slice.",
    stack: ["React Native", "React Navigation", "Picker", "Form states"],
    gallery: [
      {
        kind: "ui",
        alt: "Sell Gaming Gear listing form preview",
        label: "Listing form",
      },
      {
        kind: "ui",
        alt: "Sell Gaming Gear review state preview",
        label: "Review state",
      },
    ],
  },
  {
    index: "03",
    featured: true,
    slug: "7-min-workout",
    eyebrow: "Kotlin · Android SDK · Room",
    title: "7 Min Workout",
    description:
      "A guided Android workout that turns a short timer into a complete session with cues, exercise visuals, BMI, and history.",
    year: "2025",
    status: "Android build",
    outcome: "12 exercises, persistent history",
    url: "https://github.com/Ajaysingh76/7-Minute-workout",
    sourceLabel: "View repository",
    accent: "lavender",
    metric: "12 guided exercises",
    study: {
      layout: "tempo",
      headline: "A timer that never makes you wonder what happens next.",
      notes: ["make the current state obvious", "give rest its own rhythm", "remember the work"],
      illustration: {
        src: "/project-media/field-notes/workout-timer.png",
        alt: "Hand-drawn timer diagram annotating the workout interval rhythm",
        className: "is-timer",
      },
    },
    role: "Android implementation, workout state, timer interactions, Room history, and the exercise guidance flow.",
    challenge:
      "A seven-minute workout is only useful when the app removes the need to plan, remember, or stare at a clock. Every interval transition had to be obvious.",
    constraints:
      "The experience is Android-first and offline-friendly, with a session timer, audio cues, exercise animations, BMI calculation, and persisted workout history.",
    process:
      "I treated the session as a sequence of small states — exercise, rest, next-up, complete — and used the surrounding screens for customization, BMI, and history rather than interrupting the workout.",
    decisions:
      "Kotlin and ViewBinding keep the Android implementation direct; Room persists history records; audio cues and exercise animations support the user without adding another control surface.",
    result:
      "A complete guided flow for twelve exercises, with customizable sessions and a history of completed workouts.",
    stack: ["Kotlin", "Android SDK", "Room", "ViewBinding"],
    gallery: [
      {
        kind: "image",
        src: "/project-media/workout-start.jpeg",
        alt: "7 Min Workout home screen",
        label: "Start / choose",
      },
      {
        kind: "image",
        src: "/project-media/workout-guide.jpeg",
        alt: "7 Min Workout timer screen",
        label: "Guide / move",
      },
      {
        kind: "image",
        src: "/project-media/workout-history.jpeg",
        alt: "7 Min Workout history screen",
        label: "Remember / history",
      },
    ],
    code: {
      compileStamp: "✓ Compiling workout_session · Kotlin · Room · Timer",
      source: `// app/src/main/java/com/ajay/workout/WorkoutSessionViewModel.kt
class WorkoutSessionViewModel(
  private val history: WorkoutHistoryDao,
  private val exercises: List<Exercise>,
) : ViewModel() {
  var currentIndex by mutableIntStateOf(0)
    private set
  var secondsLeft by mutableIntStateOf(30)
    private set
  var isResting by mutableStateOf(false)
    private set

  fun tick() {
    if (secondsLeft > 0) {
      secondsLeft--
      return
    }

    isResting = !isResting
    secondsLeft = if (isResting) 10 else 30
    if (!isResting) currentIndex++
  }

  suspend fun complete() {
    history.insert(
      SessionLog(
        completedAt = Instant.now(),
        exerciseCount = exercises.size,
      ),
    )
  }
}`,
      edits: [
        {
          id: "haptic-cue",
          before: "secondsLeft--",
          after: "secondsLeft--\n      HapticFeedback.selectionClick()",
          reloadTime: 260,
          narration: "Add haptic feedback to each interval tick.",
        },
        {
          id: "history-stamp",
          before: "completedAt = Instant.now(),",
          after: "completedAt = Instant.now(),\n        source = \"guided-session\",",
          reloadTime: 380,
          narration: "Stamp the completed session before it reaches Room.",
        },
      ],
    },
  },
  {
    index: "04",
    featured: true,
    slug: "yoga",
    eyebrow: "Flutter · Video Player",
    title: "Yoga",
    description:
      "A calm Flutter practice space with animated tutorials, session timing, progress, personalized plans, and reminders.",
    year: "2025",
    status: "Project build",
    outcome: "A repeatable practice loop",
    url: "https://github.com/Ajaysingh76/Yoga",
    sourceLabel: "View repository",
    accent: "coral",
    metric: "Animated tutorials + session timer",
    study: {
      layout: "breath",
      headline: "A practice space should get quieter as it gets useful.",
      notes: ["lower the decision load", "let the breath lead", "leave a quiet trace"],
      illustration: {
        src: "/project-media/field-notes/yoga-breath.png",
        alt: "Hand-drawn breathing diagram annotating the practice pacing",
        className: "is-breath",
      },
    },
    role: "Cross-platform UI, media playback, navigation structure, and the course-to-session experience.",
    challenge:
      "A yoga app needs to make the next practice feel approachable, not turn a quiet ritual into a dashboard full of choices.",
    constraints:
      "The app is media-led: image assets, guided video, a timer, and repeatable course states all need to work together without making the experience feel busy.",
    process:
      "I organized the experience around courses, poses, and sessions, then used the timer and animated tutorials to make progress visible without interrupting the practice.",
    decisions:
      "Flutter keeps the visual language consistent; video_player and YouTube Player handle guided content; curved navigation makes the main areas easy to reach one-handed.",
    result:
      "A mobile practice loop that combines course discovery, animated guidance, timed sessions, progress tracking, and reminders.",
    stack: ["Flutter", "Dart", "video_player", "YouTube Player"],
    gallery: [
      {
        kind: "image",
        src: "/project-media/yoga-discover.jpeg",
        alt: "Yoga app home visual",
        label: "Discover / practice",
      },
      {
        kind: "image",
        src: "/project-media/yoga-course.jpg",
        alt: "Yoga course card",
        label: "Choose / course",
      },
      {
        kind: "image",
        src: "/project-media/yoga-pose.jpeg",
        alt: "Yoga pose visual",
        label: "Guide / pose",
      },
    ],
    code: {
      compileStamp: "✓ Compiling yoga · Flutter · Video Player · Timer",
      source: `// yoga/lib/breathing_widget.dart
class BreathingWidget extends StatefulWidget {
  final Course course;
  const BreathingWidget({super.key, required this.course});

  @override
  State<BreathingWidget> createState() => _BreathingWidgetState();
}

class _BreathingWidgetState extends State<BreathingWidget> {
  int _phase = 0; // 0 = Inhale, 1 = Exhale
  int _cycles = 0;
  late Timer _timer;

  void _startBreathing() {
    _timer = Timer.periodic(
      const Duration(milliseconds: 4000),
      (_) => setState(() {
        _phase = (_phase + 1) % 2;
        if (_phase == 0) _cycles++;
      }),
    );
  }

  void _finish() {
    _timer.cancel();
    _progress.log(widget.course.id, _cycles);
    setState(() => _state = SessionState.done);
  }

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        AnimatedContainer(
          duration: const Duration(seconds: 4),
          curve: Curves.easeInOut,
          width: _phase == 0 ? 120 : 80,
          height: _phase == 0 ? 120 : 80,
          decoration: const BoxDecoration(
            shape: BoxShape.circle,
            color: Color(0xFFFF6B4A),
          ),
        ),
        Text(_phase == 0 ? 'Inhale' : 'Exhale'),
        Text('\$_cycles breath cycles'),
        ElevatedButton(
          onPressed: _finish,
          child: const Text('Finish session'),
        ),
      ],
    );
  }
}`,
      edits: [
        {
          id: "breath-color",
          before: "Color(0xFFFF6B4A)",
          after: "Color(0xFFB9E3D1)",
          reloadTime: 300,
          narration: "Swap the breath circle to mint — calmer palette.",
        },
      ],
    },
  },
  {
    index: "05",
    featured: true,
    slug: "foodie-flow",
    eyebrow: "Flutter · BLoC · Clean Architecture",
    title: "Foodie Flow",
    description:
      "A scoped food-ordering workflow that makes restaurant browsing, cart state, checkout, failure, and retry feel like one path.",
    year: "2025",
    status: "Tested prototype",
    outcome: "A testable browse → order flow",
    url: "https://github.com/Ajaysingh76/food-order",
    sourceLabel: "View repository",
    accent: "mint",
    metric: "3 tested state boundaries",
    study: {
      layout: "recovery",
      headline: "A failed checkout should not erase the order you just made.",
      notes: ["keep the cart in context", "make failure recoverable", "let success feel earned"],
    },
    role: "Flutter architecture, BLoC/Cubit state, dependency injection, checkout motion, and test coverage.",
    challenge:
      "Ordering is more than a menu screen. Loading, simulated network failures, cart adjustments, payment failure, retry, and confirmation all need to preserve context.",
    constraints:
      "The repository deliberately uses fake repositories and simulated delays rather than a real backend, so the architecture and state transitions are the product lesson.",
    process:
      "I separated domain models and use cases from fake data sources, then let BLoCs own the restaurant, menu/cart, and order state so each transition could be tested independently.",
    decisions:
      "Flutter BLoC keeps state explicit; get_it wires dependencies; Material 3 provides the surface; Hero and an animated checkout button make the happy path feel tangible.",
    result:
      "A compile-ready single workflow with unit tests for restaurant load success/failure, cart totals, and order success/failure with retry.",
    stack: ["Flutter", "flutter_bloc", "get_it", "Material 3"],
    gallery: [
      {
        kind: "image",
        src: "/project-media/foodie-browse.jpeg",
        alt: "Foodie Flow restaurant list screen",
        label: "Browse / restaurants",
      },
      {
        kind: "image",
        src: "/project-media/foodie-menu.jpeg",
        alt: "Foodie Flow menu screen",
        label: "Choose / menu",
      },
      {
        kind: "image",
        src: "/project-media/foodie-cart.jpeg",
        alt: "Foodie Flow cart and checkout screen",
        label: "Review / checkout",
      },
    ],
    code: {
      compileStamp: "✓ Compiling foodie_flow · Flutter · BLoC · Clean Architecture",
      source: `// foodie/lib/bloc/cart_cubit.dart
class CartCubit extends Cubit<CartState> {
  final CartRepository _repo;
  final OrderRepository _orderRepo;

  CartCubit(this._repo, this._orderRepo) : super(CartEmpty());

  void addDish(Dish dish) {
    final current = state;
    if (current is CartLoaded) {
      final updated = current.copyWith(
        items: [...current.items, dish],
        total: current.total + dish.price,
      );
      emit(updated);
    }
  }

  Future<void> checkout() async {
    final current = state;
    if (current is! CartLoaded || current.items.isEmpty) return;
    emit(CartCheckingOut(current));
    final result = await _orderRepo.place(current.toOrder());
    result.fold(
      (failure) => emit(CartError(current, failure)),
      (order) => emit(CartSuccess(order)),
    );
  }

  Future<void> retry() async {
    final current = state;
    if (current is CartError) {
      emit(CartCheckingOut(current.previousCart));
      final result = await _orderRepo.place(current.previousCart.toOrder());
      result.fold(
        (f) => emit(CartError(current.previousCart, f)),
        (order) => emit(CartSuccess(order)),
      );
    }
  }
}`,
      edits: [
        {
          id: "cart-color",
          before: "emit(updated);",
          after: "emit(updated.copyWith(accent: Color(0xFF0E7A4E)));",
          reloadTime: 290,
          narration: "Theme the cart to mint green.",
        },
        {
          id: "retry-logic",
          before: "Future<void> retry() async {",
          after: "/// Retry preserves full cart context\n  Future<void> retry() async {",
          reloadTime: 350,
          narration: "Add retry with full cart state preservation.",
        },
      ],
    },
  },
  {
    index: "06",
    featured: false,
    slug: "tic-tac-toe",
    eyebrow: "Flutter · Custom Paint · Motion",
    title: "Tic Tac Toe",
    description:
      "A small game treated like a product: two modes, dynamic themes, undo, haptics, score memory, and a real celebration when you win.",
    year: "2025",
    status: "Playable build",
    outcome: "A polished interaction loop",
    url: "https://github.com/Ajaysingh76/mini-tic-tac-toe",
    sourceLabel: "View repository",
    accent: "lavender",
    metric: "2 play modes + undo",
    role: "Interaction design, Flutter state, custom particle painting, theme switching, and win/draw feedback.",
    challenge:
      "A tiny game exposes every rough edge. Moves need to feel instant, the board must explain itself, and the result needs to feel earned.",
    constraints:
      "The app stays local and self-contained, so the depth comes from state clarity, opponent behavior, feedback, and maintainable component boundaries.",
    process:
      "I started with the board and game model, then added two-player and AI modes, score tracking, undo rules, and visual feedback for each state change.",
    decisions:
      "Flutter keeps the game surface portable; custom painting drives the confetti effect; lifted state keeps theme and game mode changes predictable across the screen.",
    result:
      "A compact game that demonstrates state, animation, haptics, and UI polish without hiding behind a large feature list.",
    stack: ["Flutter", "Dart", "CustomPainter", "Haptics"],
    gallery: [
      {
        kind: "ui",
        alt: "Tic Tac Toe board preview",
        label: "Play / board",
      },
      {
        kind: "ui",
        alt: "Tic Tac Toe win state preview",
        label: "Celebrate / win",
      },
    ],
  },
  {
    index: "07",
    featured: false,
    slug: "mini-ecommerce",
    eyebrow: "Flutter · GetX",
    title: "Mini eCommerce",
    description:
      "A compact storefront prototype focused on the visual rhythm from product discovery to cart.",
    year: "Archive",
    status: "Archive study",
    outcome: "A catalog-to-cart interaction study",
    url: "https://github.com/Ajaysingh76",
    sourceLabel: "View GitHub profile",
    accent: "coral",
    metric: "Catalog → cart focus",
    role: "Flutter UI, product browsing, state management, and cart interaction design.",
    challenge:
      "A small storefront is a useful clarity exercise: fewer screens, fewer decisions, and a direct route from a product to a cart.",
    constraints:
      "This archived build does not have a public repository link in the current GitHub profile, so the case note stays intentionally scoped to the interaction work rather than inventing product metrics.",
    process:
      "I kept the catalog hierarchy tight, made product selection feel immediate, and used GetX to keep cart changes visible without a heavy navigation model.",
    decisions:
      "Flutter provides the cross-platform surface; GetX keeps the prototype quick to iterate; the interface prioritizes product hierarchy over extra commerce features.",
    result:
      "A focused storefront study that sharpened the browse, select, and cart states used in later product work.",
    stack: ["Flutter", "Dart", "GetX", "Cart state"],
    gallery: [
      {
        kind: "ui",
        alt: "Mini eCommerce storefront preview",
        label: "Browse / catalog",
      },
      {
        kind: "ui",
        alt: "Mini eCommerce cart preview",
        label: "Review / cart",
      },
    ],
  },
] satisfies readonly Chapter[];
