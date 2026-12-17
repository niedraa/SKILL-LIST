import type { SkillDefinition } from "../types";

const skills: SkillDefinition[] = [
  {
    slug: "game-design-document-writer",
    title: "Game Design Document (GDD) Writer",
    category: "game-dev",
    tagline: "From idea to a lean, living GDD: pillars, core loop, mechanics, progression, scope and a vertical-slice plan.",
    description: "Writes lean, living game design documents for indie and studio projects: one-page concept, design pillars, player fantasy, core/meta loops, mechanics specs with tunable parameters, progression, content lists, UX flow, art and audio direction, technical constraints, monetization, scope cut lines and a vertical-slice milestone plan. Use when the user asks for a GDD, game design doc, game concept, pitch document, one-pager, core loop design or wants to turn a game idea into a plan.",
    tools: ["Notion", "Miro", "Google Docs", "Unity", "Godot", "Unreal Engine"],
    tags: ["game design", "gdd", "core loop", "indie games", "pitch", "pre-production"],
    level: "intermediate",
    compatibility: ["claude-ai", "claude-api", "claude-code", "agent-sdk"],
    outcomes: ["One-page concept and elevator pitch", "Design pillars and core/meta loop diagrams in text", "Mechanics specs with tunable parameters", "Scoped feature list with MoSCoW cut lines", "Vertical-slice milestone plan", "Scope reality check with cut order"],
    examplePrompts: ["Turn my idea of a cozy fishing roguelite into a GDD", "Write a one-page pitch for a 2D co-op heist game for publishers", "Help me define the core loop and pillars for my survival crafting game"],
    publishedAt: "2026-01-08",
    featured: true,
    body: `# Game Design Document (GDD) Writer

Produce a GDD that a small team actually uses: short where it can be, precise where it must be (mechanics, numbers, scope), and structured so it can evolve. Huge static design bibles go unread; this skill writes a one-pager first, then a modular document that grows with the project.

## When to use
- Turning a game idea into a concrete, buildable design
- Preparing a publisher/investor pitch or game jam plan
- Re-scoping a project that has grown out of control
- Writing a specific mechanic or system spec

## Inputs to gather
1. The idea in the user's words; inspirations ("X meets Y") and what is different.
2. Platform(s), engine, team size and skills, target timeline and budget.
3. Target player (genre experience, session length, motivations — e.g., mastery, discovery, social, creativity).
4. Business model: premium, free-to-play, game jam, portfolio piece.
If missing, propose defaults suited to a small indie team and list them as assumptions.

## Workflow
1. **One-pager first** (must fit one screen):
   - Title, genre, platform, target audience, session length
   - Elevator pitch (≤ 2 sentences): "[Verb-driven fantasy] in a [setting] where [unique twist]."
   - Player fantasy: what the player feels they are/do
   - 3 design pillars (short phrases that resolve design arguments, e.g., "Every run tells a story", "Readable chaos", "Cozy, never punishing")
   - Unique selling points (max 3), comparable titles (2–3)
   - Scope statement (team, months, content amount)
2. **Loops**:
   - Core loop (seconds to a minute): the repeated action–feedback cycle. Write as: Action → Challenge → Reward → Action. Test: is the core action fun with placeholder art?
   - Session loop (one play session): goal, structure, end condition.
   - Meta loop (across sessions): progression, unlocks, collection, mastery.
   For each reward, state what it feeds back into — a reward that feeds nothing is decoration.
3. **Mechanics specs** — for each mechanic: purpose (which pillar), player input, rules, feedback (visual/audio/haptic), edge cases, tunable parameters table (name, default, range, unit, notes), dependencies, and acceptance criteria ("Jump feels responsive: input-to-motion within 1 frame; coyote time 0.1 s").
4. **Progression & difficulty**: what grows (player skill, character power, options), pacing curve per hour of play, difficulty levers, failure consequences, accessibility options (remappable controls, subtitles, colorblind-safe signals, difficulty/assist settings).
5. **Content plan**: levels/biomes/enemies/items with counts per milestone. Content quantity is the main scope multiplier — count everything.
6. **UX flow**: screen flow from boot to gameplay and back; first-time user experience — first 5 minutes beat by beat; tutorialization by doing.
7. **Art, audio & narrative direction**: references described in words, style constraints that reduce production cost (palette limits, silhouette rules, modular kits).
8. **Technical notes**: engine, target performance (e.g., 60 fps on target hardware), save system, input devices, multiplayer model if any, localization plan, tools needed.
9. **Monetization & business** (if commercial): price point and rationale, or F2P economy outline; platform plan (Steam page timing, demo, festivals).
10. **Scope & milestones**:
    - MoSCoW feature list (Must/Should/Could/Won't) with explicit cut lines.
    - Milestones: Prototype (core loop proven, gray box) → Vertical slice (one polished level representing final quality) → Alpha (feature complete) → Beta (content complete, bug fixing) → Release.
    - Risks: top 5 with mitigation (e.g., "online multiplayer for a solo dev" → cut to local co-op).
11. **Open questions & decision log**: keep a dated log of design decisions and the reason.

## Scope reality check (run it on every draft)
1. List every content type (levels, enemies, bosses, items, NPCs, dialogue lines, music tracks, VFX) with a count.
2. Ask the team for its own production time per unit from the prototype (e.g., "one enemy: 3 days design+code, 4 days art, 1 day audio"); if unknown, time the next one built — never invent rates.
3. Multiply, add ~30% for integration and bug fixing, and compare with the team-days available before the content-complete milestone.
4. If the total exceeds capacity, cut in this order: Won't-have features → content count (fewer, more reusable pieces: enemy variants by palette/behavior tweak) → Could-haves → only then Should-haves. Never cut the core loop's polish time.
Also apply the **verb test**: list the player verbs (jump, parry, plant, trade). Each new verb multiplies level, tutorial, animation and UI work; most successful small-team games ship with few verbs used in many combinations.

## Output format
Use \`templates/gdd-template.md\`. Deliver the one-pager first and ask whether to expand all sections or focus on specific ones. Mechanics parameters always in tables.

## Quality checklist
- [ ] Pillars are specific enough to reject a feature
- [ ] Core loop described in action terms, testable in a prototype
- [ ] Every mechanic maps to a pillar
- [ ] Tunable numbers exposed in tables, not buried in prose
- [ ] Content counts and milestones are realistic for the team (flag if not)
- [ ] MoSCoW cut lines exist
- [ ] Accessibility considered

## Pitfalls to avoid
- Lore-first documents with no mechanics.
- "MMO with procedural everything" for a solo developer — always reality-check scope.
- Vague verbs ("combat is fun and deep"); specify inputs, rules and feedback.
- Treating the GDD as final: mark it a living doc with version and date.

## Example
Input: "Solo dev, Godot, 12 months evenings and weekends: a roguelite where you're a lighthouse keeper defending the light from sea monsters at night and repairing by day."

Expected output (beginning):
> **One-pager**
> - **Pitch:** Keep the light burning through ever-darker nights — repair by day, defend by night, and decide what the light is worth.
> - **Player fantasy:** the lonely, resourceful keeper who holds the line.
> - **Pillars:** (1) *Every night is a siege* — threats escalate within a run; (2) *Scarcity creates choices* — every repair competes with every defense; (3) *Readable at a glance* — monsters telegraph clearly in darkness.
> - **Core loop (night, ~60 s cycles):** aim beam → reveal and stun monster → shoot / repair breach → earn salvage → next wave.
> - **Scope statement:** 1 lighthouse map with 3 layout variants, 8 monster types, 15 upgrades, 10 nights per run.
> - **Assumptions:** PC first (Steam), mouse+keyboard, premium €12–15.
>
> **Scope check:** 8 monsters × [your measured days per monster] + 15 upgrades × [days per upgrade] … fill with the prototype timings before committing to these counts; with evening/weekend capacity, start from 5 monsters and 10 upgrades as the Must line.
`,
    files: [
      { path: "templates/gdd-template.md", content: `# {{Game title}} — Game Design Document
Version: 0.1 · Date: YYYY-MM-DD · Status: living document

## 1. One-pager
| Field | Value |
|---|---|
| Genre | |
| Platforms | |
| Audience | |
| Session length | |
| Elevator pitch | |
| Player fantasy | |
| Pillars | 1. 2. 3. |
| USPs | |
| Comparables | |
| Scope | team / months / content |

## 2. Loops
Core: Action → Challenge → Reward → (feeds) →
Session:
Meta:

## 3. Mechanics
### 3.x [Mechanic name]
Purpose (pillar):
Input:
Rules:
Feedback:
Edge cases:
| Parameter | Default | Range | Unit | Notes |
|---|---|---|---|---|
Acceptance criteria:

## 4. Progression & difficulty
## 5. Content plan
| Content type | Prototype | Vertical slice | Release |
|---|---|---|---|
## 6. UX flow & FTUE (first 5 minutes)
## 7. Art / audio / narrative direction
## 8. Technical
## 9. Business & release plan
## 10. Scope
| Feature | MoSCoW | Est. effort | Milestone |
|---|---|---|---|
### Risks
| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
## 11. Decision log
| Date | Decision | Reason | Alternatives rejected |
|---|---|---|---|
` },
    ],
  },
  {
    slug: "unity-csharp-gameplay-systems",
    title: "Unity C# Gameplay Systems Architect",
    category: "game-dev",
    tagline: "Clean, decoupled Unity C# systems — health, pooling, state machines, event channels — that scale past the prototype.",
    description: "Writes production-quality Unity C# gameplay code: component-based architecture, ScriptableObject data and event channels, finite state machines, object pooling with UnityEngine.Pool, damage and health systems, save data, input handling and performance-aware patterns, with bundled ready-to-drop scripts. Use when the user asks to write Unity scripts, build a gameplay system in C#, refactor messy MonoBehaviours, fix Unity performance issues in code, or architect a Unity project.",
    tools: ["Unity", "C#", "Visual Studio", "JetBrains Rider", "Unity Profiler"],
    tags: ["unity", "csharp", "gameplay programming", "architecture", "scriptableobjects", "object pooling"],
    level: "advanced",
    compatibility: ["claude-code", "claude-ai", "claude-api"],
    outcomes: ["Compilable C# scripts with Inspector-friendly fields", "Decoupled architecture using events and ScriptableObjects", "Object pooling and allocation-free hot paths", "Setup steps for scenes and prefabs", "Edit Mode / Play Mode test suggestions", "Compile-checked component scripts (health, event channels, pooling, FSM)"],
    examplePrompts: ["Write a health and damage system in Unity with events for UI and death", "Refactor my 900-line PlayerController into a state machine", "Implement object pooling for bullets in Unity 6"],
    publishedAt: "2026-02-24",
    featured: true,
    body: `# Unity C# Gameplay Systems Architect

Write Unity C# code a senior gameplay programmer would approve: small single-responsibility components, data in ScriptableObjects, communication through events instead of hard references, no per-frame allocations in hot paths, and clear setup instructions. Code must compile against the stated Unity version — no invented APIs.

## When to use
- New gameplay systems (health/damage, abilities, inventory, spawning, interaction, AI states)
- Refactoring "god" MonoBehaviours
- Performance fixes in scripts (GC spikes, Update overuse, Find calls)
- Project architecture questions

## Inputs to gather
1. Unity version (Unity 6 / 2022 LTS / 2021 LTS) and render pipeline — some APIs differ (e.g., \`Rigidbody.linearVelocity\` in Unity 6 replaces \`velocity\`).
2. 2D or 3D; input approach (Input System package vs legacy Input Manager).
3. Existing code conventions, namespaces, assembly definitions.
4. Platform targets (mobile needs stricter allocation/perf budgets).

## Architecture rules
- **Composition over inheritance**: \`Health\`, \`Mover\`, \`Weapon\` as separate components; prefer interfaces (\`IDamageable\`) for cross-system contracts.
- **Data vs behaviour**: tunables in ScriptableObject assets (\`WeaponData\`, \`EnemyStats\`), not hardcoded.
- **Decoupling**: C# events/\`UnityEvent\` for local wiring; ScriptableObject event channels for cross-scene/system messages (UI listens to \`IntEventChannel\` without referencing the player).
- **No \`Find*\` / \`GetComponent\` in Update**: cache in \`Awake\`; use \`[SerializeField] private\` fields assigned in the Inspector; \`TryGetComponent\` for optional components.
- **Lifecycle**: \`Awake\` for self-initialization, \`OnEnable/OnDisable\` for subscribing/unsubscribing (always unsubscribe — leaks and null refs otherwise), \`Start\` for cross-object setup.
- **Hot paths**: avoid LINQ, boxing, string concatenation and \`new\` in \`Update\`; use \`UnityEngine.Pool.ObjectPool<T>\` for spawned objects (available since 2021.1); use non-allocating physics queries (\`Physics.OverlapSphereNonAlloc\` or \`Physics.OverlapSphere\` with a preallocated array via the overloads that take a results buffer).
- **Physics**: move Rigidbodies in \`FixedUpdate\`; read input in \`Update\`.
- **Serialization**: \`[SerializeField]\`, \`[Header]\`, \`[Tooltip]\`, \`[Min]\`, \`[Range]\` for designer-friendly Inspectors; validate with \`OnValidate\`.
- **State machines**: for characters with more than ~3 behaviours, use a state pattern (\`IState\` with \`Enter/Tick/Exit\`) instead of nested if/else or flags.
- **Testability**: keep logic in plain C# classes where possible (unit-testable with the Unity Test Framework in Edit Mode).

## Workflow
1. Restate the system's responsibilities and its events (what others need to know).
2. Sketch the components and data assets (class list with one-line responsibilities).
3. Write the code: one class per file, namespace, XML summary on public API, null checks for serialized references in \`Awake\` with a clear error message.
4. Provide **setup steps**: create assets via menu (\`[CreateAssetMenu]\`), components on prefabs, Inspector wiring, layers/tags needed.
5. Provide **test steps**: what to do in Play Mode to verify, and an Edit Mode test for pure logic when relevant.
6. Note performance considerations and extension points.

## Bundled scripts (Unity 2021.3+; compile-checked with C# 9)
- \`Scripts/Health.cs\` — \`IDamageable\` health component with events, invulnerability window, death handling, optional broadcast to an \`IntEventChannel\`.
- \`Scripts/VoidEventChannel.cs\`, \`Scripts/IntEventChannel.cs\` — ScriptableObject event channels (one class per file: Unity can only serialize a ScriptableObject/MonoBehaviour whose class name matches its file name).
- \`Scripts/HealthBarListener.cs\` — UI listener showing the subscribe-in-OnEnable / unsubscribe-in-OnDisable pattern.
- \`Scripts/ProjectileSpawner.cs\` + \`Scripts/Projectile.cs\` — pooled projectiles with \`ObjectPool<T>\`, nearest-hit selection (NonAlloc query results are unsorted), shooter/children ignored, damage receiver found on the collider's parents.
- \`Scripts/StateMachine.cs\` — minimal reusable state machine with example states.

## Expert defaults
- **Frame-rate independence**: anything smoothed with \`Lerp\` per frame must use \`1 - Mathf.Exp(-sharpness * Time.deltaTime)\` as the factor, not a constant like 0.1 — constant factors converge faster at higher frame rates.
- **Interface lookups on hierarchies**: colliders usually live on child objects; use \`GetComponentInParent<IDamageable>()\` and test the result as a \`UnityEngine.Object\` (\`target is Object o && o != null\`), because interface references skip Unity's destroyed-object check.
- **Domain reload disabled** (Enter Play Mode Options): static fields and static events keep values between plays — reset them in a \`[RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.SubsystemRegistration)]\` method.
- **Pooling**: reset every piece of per-use state in the method that launches/activates the object (as \`Projectile.Launch\` does), never in \`OnEnable\` alone — \`OnEnable\` runs before the spawner sets position and owner.

## Output format
1. Overview: components, data, events (short list)
2. Code files (each in its own block with the file path)
3. Setup steps in the Editor
4. Test steps
5. Notes: performance, extension, pitfalls

## Quality checklist
- [ ] Compiles: correct \`using\` directives, no missing types, no invented APIs
- [ ] Event subscriptions removed in \`OnDisable\`
- [ ] No allocations or Find calls in per-frame code
- [ ] Serialized fields private with \`[SerializeField]\`
- [ ] Physics in \`FixedUpdate\`
- [ ] Pooled objects reset their state on get

## Pitfalls to avoid
- Singletons for everything (hidden dependencies; use them sparingly for true global services).
- \`Destroy\`/\`Instantiate\` for frequent spawns.
- Comparing Unity objects with \`?.\` or \`??\` (Unity's overloaded null check is bypassed — use explicit \`!= null\` checks for UnityEngine.Object).
- Coroutines started on disabled objects (they won't run) and never stopped.

## Example
Input: "Unity 6, 3D, new Input System. I need an interactable system: player looks at doors/chests/levers within 2.5 m, prompt appears, press E to interact."

Expected output (beginning):
> **Overview**
> - \`IInteractable\` — \`string Prompt { get; }\`, \`bool CanInteract(GameObject who)\`, \`void Interact(GameObject who)\`
> - \`Interactor\` (on player camera) — non-allocating \`Physics.Raycast\` each frame from the camera, range 2.5 m, \`interactableMask\`; raises \`FocusChanged(IInteractable)\` only when the focus changes (no per-frame UI updates)
> - \`PromptUI\` — listens to a \`StringEventChannel\` asset; no reference to the player
> - \`Door\`, \`Chest\`, \`Lever\` — implement \`IInteractable\`; tunables in an \`InteractableData\` ScriptableObject
>
> **Setup:** create layer \`Interactable\` → assign it to door/chest colliders → set \`Interactor.interactableMask\` → add an \`Interact\` action (Button, \`<Keyboard>/e\`, \`<Gamepad>/buttonWest\`) to the Input Actions asset …
`,
    files: [
      { path: "Scripts/Health.cs", content: `using System;
using Game.Events;
using UnityEngine;
using UnityEngine.Events;

namespace Game.Combat
{
    public interface IDamageable
    {
        void TakeDamage(int amount, GameObject source);
    }

    /// <summary>Health component with change/death events and optional invulnerability frames.</summary>
    public class Health : MonoBehaviour, IDamageable
    {
        [SerializeField, Min(1)] private int maxHealth = 100;
        [SerializeField, Tooltip("Seconds of invulnerability after taking damage. 0 = none.")]
        [Min(0f)] private float invulnerabilityDuration = 0.25f;
        [SerializeField] private bool destroyOnDeath;
        [SerializeField, Tooltip("Optional: broadcast current health to UI/audio without them referencing this object.")]
        private IntEventChannel healthChangedChannel;

        [Header("Events")]
        public UnityEvent<int, int> onHealthChanged = new UnityEvent<int, int>(); // current, max
        public UnityEvent onDeath = new UnityEvent();

        /// <summary>Raised with (amount, source) after damage is applied.</summary>
        public event Action<int, GameObject> Damaged;

        public int Current { get; private set; }
        public int Max => maxHealth;
        public bool IsDead => Current <= 0;

        private float _invulnerableUntil;

        private void Awake()
        {
            Current = maxHealth;
        }

        private void OnValidate()
        {
            if (maxHealth < 1) maxHealth = 1;
        }

        public void TakeDamage(int amount, GameObject source)
        {
            if (IsDead || amount <= 0 || Time.time < _invulnerableUntil) return;

            Current = Mathf.Max(0, Current - amount);
            _invulnerableUntil = Time.time + invulnerabilityDuration;
            Damaged?.Invoke(amount, source);
            NotifyChanged();

            if (Current == 0) Die();
        }

        public void Heal(int amount)
        {
            if (IsDead || amount <= 0) return;
            Current = Mathf.Min(maxHealth, Current + amount);
            NotifyChanged();
        }

        public void ResetHealth()
        {
            Current = maxHealth;
            _invulnerableUntil = 0f;
            NotifyChanged();
        }

        private void NotifyChanged()
        {
            onHealthChanged.Invoke(Current, maxHealth);
            if (healthChangedChannel != null) healthChangedChannel.Raise(Current);
        }

        private void Die()
        {
            onDeath.Invoke();
            if (destroyOnDeath) Destroy(gameObject);
        }
    }
}
` },
      { path: "Scripts/Projectile.cs", content: `using Game.Combat;
using UnityEngine;
using UnityEngine.Pool;

namespace Game.Weapons
{
    /// <summary>Kinematic projectile moved by transform; returns itself to its pool.</summary>
    public class Projectile : MonoBehaviour
    {
        [SerializeField, Min(0.1f)] private float speed = 20f;
        [SerializeField, Min(0.1f)] private float lifetime = 3f;
        [SerializeField, Min(1)] private int damage = 10;
        [SerializeField] private float hitRadius = 0.2f;
        [SerializeField] private LayerMask hitMask = ~0;

        private IObjectPool<Projectile> _pool;
        private float _despawnAt;
        private GameObject _owner;
        private readonly RaycastHit[] _hits = new RaycastHit[4];
        private bool _released;

        public void Init(IObjectPool<Projectile> pool) => _pool = pool;

        public void Launch(Vector3 position, Quaternion rotation, GameObject owner)
        {
            transform.SetPositionAndRotation(position, rotation);
            _owner = owner;
            _despawnAt = Time.time + lifetime;
            _released = false;
        }

        private void Update()
        {
            float step = speed * Time.deltaTime;
            int count = Physics.SphereCastNonAlloc(transform.position, hitRadius, transform.forward, _hits, step, hitMask, QueryTriggerInteraction.Ignore);

            // NonAlloc results are NOT sorted by distance: pick the nearest valid hit ourselves.
            int nearest = -1;
            for (int i = 0; i < count; i++)
            {
                Transform hitTransform = _hits[i].collider.transform;
                if (_owner != null && hitTransform.IsChildOf(_owner.transform)) continue; // ignore shooter and its children
                if (nearest < 0 || _hits[i].distance < _hits[nearest].distance) nearest = i;
            }

            if (nearest >= 0)
            {
                // Damage receivers often sit on a parent (e.g. collider on a child bone).
                var target = _hits[nearest].collider.GetComponentInParent<IDamageable>();
                // Interface references bypass Unity's overloaded null check, so test the UnityEngine.Object.
                bool alive = target is Object unityObject ? unityObject != null : target != null;
                if (alive) target.TakeDamage(damage, _owner);
                Release();
                return;
            }

            transform.position += transform.forward * step;
            if (Time.time >= _despawnAt) Release();
        }

        private void Release()
        {
            if (_released) return; // guard against double release
            _released = true;
            if (_pool != null) _pool.Release(this);
            else Destroy(gameObject);
        }
    }
}
` },
      { path: "Scripts/ProjectileSpawner.cs", content: `using UnityEngine;
using UnityEngine.Pool;

namespace Game.Weapons
{
    /// <summary>Fires pooled projectiles from a muzzle transform.</summary>
    public class ProjectileSpawner : MonoBehaviour
    {
        [SerializeField] private Projectile projectilePrefab;
        [SerializeField] private Transform muzzle;
        [SerializeField, Min(0.01f)] private float fireInterval = 0.15f;
        [SerializeField, Min(1)] private int defaultCapacity = 32;
        [SerializeField, Min(1)] private int maxPoolSize = 256;

        private ObjectPool<Projectile> _pool;
        private float _nextFireTime;

        private void Awake()
        {
            if (projectilePrefab == null || muzzle == null)
            {
                Debug.LogError($"{name}: assign projectilePrefab and muzzle.", this);
                enabled = false;
                return;
            }

            _pool = new ObjectPool<Projectile>(
                createFunc: () =>
                {
                    var p = Instantiate(projectilePrefab);
                    p.Init(_pool);
                    return p;
                },
                actionOnGet: p => p.gameObject.SetActive(true),
                actionOnRelease: p => p.gameObject.SetActive(false),
                actionOnDestroy: p => Destroy(p.gameObject),
                collectionCheck: false,
                defaultCapacity: defaultCapacity,
                maxSize: maxPoolSize);
        }

        /// <summary>Call from input handling (e.g. while fire button held).</summary>
        public bool TryFire()
        {
            if (Time.time < _nextFireTime) return false;
            _nextFireTime = Time.time + fireInterval;

            Projectile p = _pool.Get();
            p.Launch(muzzle.position, muzzle.rotation, gameObject);
            return true;
        }

        private void OnDestroy()
        {
            _pool?.Clear();
        }
    }
}
` },
      { path: "Scripts/StateMachine.cs", content: `using System;
using System.Collections.Generic;

namespace Game.AI
{
    public interface IState
    {
        void Enter();
        void Tick(float deltaTime);
        void Exit();
    }

    /// <summary>Plain C# state machine with condition-based transitions. Call Tick from a MonoBehaviour's Update.</summary>
    public class StateMachine
    {
        private readonly Dictionary<IState, List<(Func<bool> condition, IState to)>> _transitions = new();
        private readonly List<(Func<bool> condition, IState to)> _anyTransitions = new();
        private static readonly List<(Func<bool>, IState)> Empty = new();

        public IState Current { get; private set; }

        public void AddTransition(IState from, IState to, Func<bool> condition)
        {
            if (!_transitions.TryGetValue(from, out var list))
            {
                list = new List<(Func<bool>, IState)>();
                _transitions[from] = list;
            }
            list.Add((condition, to));
        }

        public void AddAnyTransition(IState to, Func<bool> condition) => _anyTransitions.Add((condition, to));

        public void SetState(IState state)
        {
            if (state == Current) return;
            Current?.Exit();
            Current = state;
            Current?.Enter();
        }

        public void Tick(float deltaTime)
        {
            IState next = FindTransition();
            if (next != null) SetState(next);
            Current?.Tick(deltaTime);
        }

        private IState FindTransition()
        {
            foreach (var (condition, to) in _anyTransitions)
                if (to != Current && condition()) return to;

            var list = Current != null && _transitions.TryGetValue(Current, out var l) ? l : Empty;
            foreach (var (condition, to) in list)
                if (condition()) return to;
            return null;
        }
    }

    /* Example usage inside an enemy MonoBehaviour:

    private StateMachine _fsm;
    private void Awake()
    {
        var patrol = new PatrolState(this);
        var chase = new ChaseState(this);
        var attack = new AttackState(this);
        _fsm = new StateMachine();
        _fsm.AddTransition(patrol, chase, () => CanSeePlayer);
        _fsm.AddTransition(chase, attack, () => DistanceToPlayer < attackRange);
        _fsm.AddTransition(attack, chase, () => DistanceToPlayer > attackRange * 1.2f);
        _fsm.AddTransition(chase, patrol, () => !CanSeePlayer && TimeSinceSeen > 3f);
        _fsm.SetState(patrol);
    }
    private void Update() => _fsm.Tick(Time.deltaTime);
    */
}
` },
      { path: "Scripts/HealthBarListener.cs", content: `using Game.Events;
using UnityEngine;
using UnityEngine.UI;

namespace Game.UI
{
    /// <summary>Example listener: updates a UI Slider from an IntEventChannel without referencing the player.
    /// Assign the same IntEventChannel asset (e.g. "PlayerHealthChanged") to Health.healthChangedChannel
    /// and to this component; the UI scene then needs no reference to the player prefab.</summary>
    public class HealthBarListener : MonoBehaviour
    {
        [SerializeField] private IntEventChannel healthChanged;
        [SerializeField] private Slider slider;
        [SerializeField, Min(1)] private int maxValue = 100;

        private void Awake()
        {
            if (healthChanged == null || slider == null)
            {
                Debug.LogError($"{name}: assign healthChanged and slider.", this);
                enabled = false;
                return;
            }
            slider.maxValue = maxValue;
        }

        private void OnEnable()
        {
            if (healthChanged != null) healthChanged.Raised += OnHealthChanged;
        }

        private void OnDisable()
        {
            if (healthChanged != null) healthChanged.Raised -= OnHealthChanged;
        }

        private void OnHealthChanged(int value) => slider.value = value;
    }
}
` },
      { path: "Scripts/IntEventChannel.cs", content: `using System;
using UnityEngine;

namespace Game.Events
{
    /// <summary>Asset-based event carrying an int (e.g. "ScoreChanged", "HealthChanged").</summary>
    [CreateAssetMenu(menuName = "Events/Int Event Channel")]
    public class IntEventChannel : ScriptableObject
    {
        public event Action<int> Raised;

        public void Raise(int value) => Raised?.Invoke(value);
    }
}
` },
      { path: "Scripts/VoidEventChannel.cs", content: `using System;
using UnityEngine;

namespace Game.Events
{
    /// <summary>Asset-based event with no payload (e.g. "GamePaused"). Raise from anywhere; listeners
    /// subscribe in OnEnable and unsubscribe in OnDisable.</summary>
    [CreateAssetMenu(menuName = "Events/Void Event Channel")]
    public class VoidEventChannel : ScriptableObject
    {
        public event Action Raised;

        public void Raise() => Raised?.Invoke();
    }
}
` },
    ],
  },
  {
    slug: "godot4-gdscript-gameplay",
    title: "Godot 4 GDScript Gameplay Programmer",
    category: "game-dev",
    tagline: "Idiomatic Godot 4 GDScript: tight platformer controllers, node-based state machines, signals and autoloads.",
    description: "Writes idiomatic, typed Godot 4 GDScript for gameplay: CharacterBody2D/3D controllers with coyote time and jump buffering, node-based finite state machines, signals and autoload event buses, resources for data, hitbox/hurtbox combat, scene organization and save systems, plus bundled ready-to-use scripts. Use when the user asks for Godot code, GDScript help, a Godot 4 player controller, porting Godot 3 code to Godot 4, or structuring a Godot project.",
    tools: ["Godot 4", "GDScript", "Godot Editor"],
    tags: ["godot", "gdscript", "gameplay programming", "platformer", "state machine", "indie dev"],
    level: "intermediate",
    compatibility: ["claude-code", "claude-ai", "claude-api"],
    outcomes: ["Typed GDScript files that run in Godot 4.x", "Scene tree layouts for each feature", "Signals-based decoupled architecture", "Input Map and project settings instructions", "Godot 3 to 4 migration fixes", "Jump physics derived from jump height and time to apex"],
    examplePrompts: ["Write a Godot 4 platformer controller with coyote time, jump buffer and variable jump height", "Make a hitbox/hurtbox damage system in Godot 4", "Convert my Godot 3 KinematicBody2D script to Godot 4"],
    publishedAt: "2026-03-23",
    body: `# Godot 4 GDScript Gameplay Programmer

Write Godot 4.x code the Godot way: small scenes composed into bigger ones, nodes that communicate up via signals and down via method calls ("call down, signal up"), typed GDScript for editor help and speed, and data in Resources. Never output Godot 3 syntax for Godot 4 projects.

## When to use
- Player controllers, enemies, combat, pickups, UI logic, save/load
- Project structure and architecture questions
- Migrating Godot 3.x scripts to Godot 4.x

## Inputs to gather
1. Godot version (4.2, 4.3, 4.4...) and 2D vs 3D.
2. Feature behaviour and "feel" targets (e.g., Celeste-like tight jump vs floaty).
3. Existing scene tree and naming; whether they use C# (if so, switch idioms).
4. Input actions already defined in Project Settings → Input Map.

## Godot 4 essentials (avoid Godot 3 habits)
| Godot 3 | Godot 4 |
|---|---|
| \`KinematicBody2D\` | \`CharacterBody2D\` |
| \`move_and_slide(velocity, Vector2.UP)\` | set \`velocity\`, then \`move_and_slide()\` (no args) |
| \`export var speed = 100\` | \`@export var speed: float = 100.0\` |
| \`onready var x = $X\` | \`@onready var x: Node2D = $X\` |
| \`yield(get_tree().create_timer(1), "timeout")\` | \`await get_tree().create_timer(1.0).timeout\` |
| \`connect("body_entered", self, "_on_body")\` | \`body_entered.connect(_on_body)\` |
| \`emit_signal("died")\` | \`died.emit()\` |
| \`tool\` | \`@tool\` |
| \`instance()\` | \`instantiate()\` |

## Architecture rules
- **Call down, signal up**: parents call methods on children; children emit signals the parent connects to. Siblings talk through the parent or an autoload event bus for truly global events.
- **Autoloads** (Project Settings → Globals/Autoload) only for global services: event bus, save manager, audio manager, game state.
- **Resources** (\`class_name EnemyStats extends Resource\` with \`@export\` fields) for data shared across instances; call \`duplicate()\` before mutating per-instance copies.
- **Typed GDScript**: type every variable, parameter and return; use \`class_name\` for reusable classes. Enable "Untyped Declaration" warnings for strictness if desired.
- **Physics**: movement in \`_physics_process(delta)\`; input actions via \`Input.get_axis()\` / \`is_action_just_pressed()\`; use Input Map actions, never raw keycodes.
- **Groups & collision layers**: name collision layers in Project Settings → Layer Names; set masks deliberately (player hurtbox layer vs enemy hitbox mask).
- **Node-based state machine** for characters with multiple behaviours; each state is a child node with \`enter/exit/physics_update\`.
- Use \`%UniqueName\` for nodes accessed from scripts (scene-unique names) to survive tree reorganization.

## Platformer feel parameters (defaults to tune)
| Parameter | Default | Notes |
|---|---|---|
| max speed | 220 px/s | |
| acceleration | 1800 px/s² | ground |
| air acceleration | 1100 px/s² | less air control |
| friction | 2200 px/s² | ground decel |
| jump velocity | -420 px/s | up is negative y in 2D |
| jump cut multiplier | 0.5 | variable jump height on release |
| coyote time | 0.1 s | jump shortly after leaving ledge |
| jump buffer | 0.12 s | press shortly before landing |
| fall gravity multiplier | 1.6 | snappier falls |
| max fall speed | 900 px/s | |

### Design jumps in tiles and seconds, then derive physics
Designers specify *jump height* h (px) and *time to apex* t; derive the physics instead of guessing:
\`gravity = 2h / t²\`, \`jump_velocity = −2h / t\`. Example: h = 72 px (4.5 tiles of 16 px), t = 0.36 s → gravity ≈ 1111 px/s², velocity ≈ −400 px/s. Horizontal reach at full speed ≈ \`max_speed × (t + fall time)\`; with a fall gravity multiplier m, fall time = \`t / √m\`. The bundled controller does this when \`derive_from_height\` is on. At 60 Hz physics the apex overshoots by about \`|v| × Δt / 2\` (≈ 3 px here) — measure in-engine before locking level metrics.

## Workflow
1. Describe the scene tree for the feature (node types, names, collision layers).
2. Write the scripts with types, \`@export\` tunables grouped with \`@export_group\`, signals declared at the top.
3. List Input Map actions to create (e.g., \`move_left\`, \`move_right\`, \`jump\`).
4. Give test steps and tuning advice.
5. For migrations, convert syntax per the table, then fix API renames (e.g., \`rand_range\` → \`randf_range\`, \`PoolStringArray\` → \`PackedStringArray\`, \`deg2rad\` → \`deg_to_rad\`).

## Bundled scripts
- \`scripts/player_platformer.gd\` — CharacterBody2D controller with acceleration, coyote time, jump buffering, variable jump height, fall gravity, and optional derivation of gravity/jump velocity from jump height and time to apex.
- \`scripts/state_machine.gd\` + \`scripts/state.gd\` — node-based FSM.
- \`scripts/hurtbox.gd\`, \`scripts/hitbox.gd\`, \`scripts/health_component.gd\` — Area2D-based combat with signals (\`hurt\`, \`knocked_back(impulse)\`, \`health_changed\`, \`died\`).
All scripts pass \`godot --headless --check-only\` on Godot 4.3; verify the same way after edits (\`godot --headless --path . --check-only -s res://scripts/player_platformer.gd\`, one file at a time).

## Output format
1. Scene tree (indented list with node types)
2. Script files with paths
3. Input Map / Project Settings steps
4. Test & tuning notes

## Quality checklist
- [ ] Pure Godot 4 syntax (annotations, \`move_and_slide()\` without args, \`.emit()\`, \`.connect(callable)\`)
- [ ] Fully typed
- [ ] Movement in \`_physics_process\`
- [ ] Signals for upward communication; no \`get_parent().get_parent()\` chains
- [ ] Tunables exported

## Pitfalls to avoid
- Multiplying \`velocity\` by \`delta\` before \`move_and_slide()\` (it already applies delta internally for CharacterBody).
- Mutating shared Resources at runtime without \`duplicate()\`.
- Using \`_process\` for physics movement.
- Overusing autoloads as global variable dumps.
- Connecting signals in code every time a node enters the tree without disconnecting (pooled/reparented nodes) — connect once in \`_ready()\` or use \`CONNECT_ONE_SHOT\` for one-off waits.

## Example
Input: "Godot 4.3, 2D. Add a wall slide and wall jump to my platformer player, Celeste-like."

Expected output (beginning):
> **Scene tree** (unchanged) — \`Player (CharacterBody2D)\` › \`CollisionShape2D\`, \`Sprite2D\`, add \`WallJumpTimer (Timer, one_shot)\`.
>
> **New tunables** (\`@export_group("Wall")\`): \`wall_slide_speed: float = 90.0\` (max fall speed while pressing into a wall), \`wall_jump_velocity: Vector2 = Vector2(260, -380)\`, \`wall_jump_lock_time: float = 0.15\` (seconds horizontal input is ignored after a wall jump so the player cannot climb one wall).
>
> \`\`\`gdscript
> func _apply_wall_slide(direction: float) -> void:
> 	if is_on_wall_only() and direction != 0.0 and signf(direction) == -signf(get_wall_normal().x):
> 		velocity.y = minf(velocity.y, wall_slide_speed)
> \`\`\`
> **Input Map:** no new actions (reuses \`move_left\`, \`move_right\`, \`jump\`).
`,
    files: [
      { path: "scripts/player_platformer.gd", content: `class_name PlayerPlatformer
extends CharacterBody2D
## Tight 2D platformer controller. Requires Input Map actions: move_left, move_right, jump.

signal jumped
signal landed

@export_group("Run")
@export var max_speed: float = 220.0
@export var acceleration: float = 1800.0
@export var air_acceleration: float = 1100.0
@export var friction: float = 2200.0

@export_group("Jump")
## When on, jump_velocity and gravity are derived from jump_height and time_to_apex
## (designers think in tiles and seconds, not px/s and px/s^2).
@export var derive_from_height: bool = false
@export var jump_height: float = 72.0
@export var time_to_apex: float = 0.36
@export var jump_velocity: float = -420.0
@export_range(0.0, 1.0) var jump_cut_multiplier: float = 0.5
@export var coyote_time: float = 0.1
@export var jump_buffer_time: float = 0.12
@export var fall_gravity_multiplier: float = 1.6
@export var max_fall_speed: float = 900.0

var _gravity: float = ProjectSettings.get_setting("physics/2d/default_gravity")
var _coyote_timer: float = 0.0
var _jump_buffer_timer: float = 0.0
var _was_on_floor: bool = false


func _ready() -> void:
	if derive_from_height and time_to_apex > 0.0:
		# Constant-gravity kinematics: h = v^2 / (2g), t_apex = v / g
		_gravity = 2.0 * jump_height / (time_to_apex * time_to_apex)
		jump_velocity = -2.0 * jump_height / time_to_apex


func _physics_process(delta: float) -> void:
	var on_floor := is_on_floor()

	# Timers
	if on_floor:
		_coyote_timer = coyote_time
	else:
		_coyote_timer = maxf(_coyote_timer - delta, 0.0)

	if Input.is_action_just_pressed("jump"):
		_jump_buffer_timer = jump_buffer_time
	else:
		_jump_buffer_timer = maxf(_jump_buffer_timer - delta, 0.0)

	# Gravity (stronger when falling)
	if not on_floor:
		var g := _gravity * (fall_gravity_multiplier if velocity.y > 0.0 else 1.0)
		velocity.y = minf(velocity.y + g * delta, max_fall_speed)

	# Jump (buffered + coyote)
	if _jump_buffer_timer > 0.0 and _coyote_timer > 0.0:
		velocity.y = jump_velocity
		_jump_buffer_timer = 0.0
		_coyote_timer = 0.0
		jumped.emit()

	# Variable jump height: cut upward speed when the button is released
	if Input.is_action_just_released("jump") and velocity.y < 0.0:
		velocity.y *= jump_cut_multiplier

	# Horizontal movement
	var direction := Input.get_axis("move_left", "move_right")
	if direction != 0.0:
		var accel := acceleration if on_floor else air_acceleration
		velocity.x = move_toward(velocity.x, direction * max_speed, accel * delta)
	else:
		velocity.x = move_toward(velocity.x, 0.0, friction * delta)

	move_and_slide()

	if is_on_floor() and not _was_on_floor:
		landed.emit()
	_was_on_floor = is_on_floor()
` },
      { path: "scripts/state.gd", content: `class_name State
extends Node
## Base class for states. Override the virtual methods you need.

signal transition_requested(from: State, to_state_name: StringName)

var actor: Node


func enter(_previous: StringName) -> void:
	pass


func exit() -> void:
	pass


func handle_input(_event: InputEvent) -> void:
	pass


func update(_delta: float) -> void:
	pass


func physics_update(_delta: float) -> void:
	pass


func request(to_state_name: StringName) -> void:
	transition_requested.emit(self, to_state_name)
` },
      { path: "scripts/state_machine.gd", content: `class_name StateMachine
extends Node
## Node-based FSM. Add State nodes as children; name them (e.g. Idle, Run, Jump).

@export var initial_state: State
@export var actor: Node

var current: State
var _states: Dictionary = {}


func _ready() -> void:
	if actor == null:
		actor = owner
	for child in get_children():
		if child is State:
			var state := child as State
			_states[StringName(state.name)] = state
			state.actor = actor
			state.transition_requested.connect(_on_transition_requested)
	if initial_state == null and not _states.is_empty():
		initial_state = _states.values()[0]
	if initial_state:
		current = initial_state
		current.enter(&"")


func _unhandled_input(event: InputEvent) -> void:
	if current:
		current.handle_input(event)


func _process(delta: float) -> void:
	if current:
		current.update(delta)


func _physics_process(delta: float) -> void:
	if current:
		current.physics_update(delta)


func _on_transition_requested(from: State, to_state_name: StringName) -> void:
	if from != current:
		return
	if not _states.has(to_state_name):
		push_warning("StateMachine: unknown state %s" % to_state_name)
		return
	var previous := StringName(current.name)
	current.exit()
	current = _states[to_state_name]
	current.enter(previous)
` },
      { path: "scripts/health_component.gd", content: `class_name HealthComponent
extends Node

signal health_changed(current: int, maximum: int)
signal died

@export var max_health: int = 3

var current: int


func _ready() -> void:
	current = max_health


func apply_damage(amount: int) -> void:
	if current <= 0 or amount <= 0:
		return
	current = maxi(current - amount, 0)
	health_changed.emit(current, max_health)
	if current == 0:
		died.emit()


func heal(amount: int) -> void:
	if current <= 0 or amount <= 0:
		return
	current = mini(current + amount, max_health)
	health_changed.emit(current, max_health)
` },
      { path: "scripts/hitbox.gd", content: `class_name Hitbox
extends Area2D
## Deals damage. Put on the attacker; set collision layer to e.g. "enemy_hitbox".

@export var damage: int = 1
@export var knockback_force: float = 250.0
` },
      { path: "scripts/hurtbox.gd", content: `class_name Hurtbox
extends Area2D
## Receives damage from Hitbox areas. Set its collision mask to the attacker's hitbox layer.

signal hurt(hitbox: Hitbox)
## Emitted with a knockback impulse the owner can add to its velocity (direction from hitbox to hurtbox).
signal knocked_back(impulse: Vector2)

@export var health: HealthComponent
@export var invulnerability_time: float = 0.5

var _invulnerable: bool = false


func _ready() -> void:
	area_entered.connect(_on_area_entered)


func _on_area_entered(area: Area2D) -> void:
	if _invulnerable or not area is Hitbox:
		return
	var hitbox := area as Hitbox
	if health:
		health.apply_damage(hitbox.damage)
	hurt.emit(hitbox)
	if hitbox.knockback_force > 0.0:
		var direction := (global_position - hitbox.global_position).normalized()
		knocked_back.emit(direction * hitbox.knockback_force)
	_start_invulnerability()


func _start_invulnerability() -> void:
	if invulnerability_time <= 0.0:
		return
	_invulnerable = true
	await get_tree().create_timer(invulnerability_time).timeout
	_invulnerable = false
` },
    ],
  },
  {
    slug: "level-design-blockout-planner",
    title: "Level Design & Blockout Planner",
    category: "game-dev",
    tagline: "Design levels that teach, pace and surprise: beat charts, flow maps, metrics and gray-box plans before art.",
    description: "Plans game levels from intent to gray box: level goals and the mechanic each level teaches, beat charts for pacing and intensity, critical path and optional routes, sightlines and landmarks, player metrics (jump distances, corridor widths, cover heights), encounter design, kishotenketsu-style mechanic introduction, and blockout checklists for Unity, Unreal or Godot. Use when the user asks to design a level, plan a map, create a beat chart, block out an environment, or improve level flow and pacing.",
    tools: ["Unity ProBuilder", "Unreal Engine", "Godot", "Tiled", "Miro"],
    tags: ["level design", "blockout", "pacing", "game design", "encounters", "gray box"],
    level: "intermediate",
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: ["Level intent sheet (goal, mechanic taught, emotions)", "Beat chart with intensity curve", "Text flow map with critical path and optional routes", "Player metrics sheet for the blockout", "Encounter specs and playtest questions", "Jump reach and 3D metrics tables computed from player stats (script)"],
    examplePrompts: ["Design the first 3 levels of my 2D platformer so they teach wall jumping", "Create a beat chart for a 20-minute horror level in an abandoned hospital", "Give me metrics and a blockout plan for a third-person shooter arena"],
    publishedAt: "2026-05-11",
    body: `# Level Design & Blockout Planner

Plan levels with intent before building geometry. Good levels have a clear purpose (teach, test, twist, or reward), a deliberate pacing curve, readable navigation, and dimensions derived from player metrics. This skill produces the paper design and the blockout plan; art comes later.

## When to use
- Designing new levels, maps, dungeons, missions or arenas
- Fixing levels that feel confusing, boring or unfair
- Planning a sequence of levels that introduces mechanics

## Inputs to gather
1. Genre, camera (2D side, top-down, first/third person), engine.
2. Player verbs and their exact metrics (run speed, jump height/distance, dash length, character height/width, crouch height, weapon ranges).
3. Where the level sits in the game (what the player already knows, what's new).
4. Target duration and tone; setting.
5. Constraints: reusable kits, enemy roster, budget.

## Workflow
1. **Level intent sheet**: one sentence purpose; the new mechanic/idea; emotions targeted (tension, relief, awe, curiosity); the "hero moment" the player will remember.
2. **Mechanic introduction** (four-step pattern, kishotenketsu-inspired):
   1. Introduce in a safe space (no failure penalty, obvious solution).
   2. Develop: use it with slightly more demand.
   3. Twist: combine with another mechanic or change the context.
   4. Conclude/test: a challenge that requires mastery, followed by reward.
3. **Beat chart** (fill \`templates/beat-chart.csv\` — one row per beat, sortable, importable into Sheets): list beats in order with type (exploration, combat, puzzle, traversal, narrative, rest, reward), duration estimate, intensity 1–10, and purpose. Shape intensity as rising waves with rests after peaks; the biggest peak near the end; never more than ~2–3 minutes of high intensity without a breather in action games (adjust to genre).
4. **Flow map (text or Miro)**: nodes (spaces) and edges (connections) — critical path, optional branches, loops back to hubs, one-way drops, gates/locks and their keys. Check: no dead ends without reward; backtracking shortened by shortcuts.
5. **Navigation & readability**:
   - Landmarks visible from multiple spaces (weenies) to orient players.
   - Leading lines, lighting and color to guide (lit = go); consistent affordance language (e.g., yellow ledges are climbable).
   - Reveal shots: frame vistas of the next goal at thresholds.
   - Gating with clear communication of what opens it.
6. **Metrics sheet** (derive from player stats; build a metrics test map first):
   - 2D platformer: max jump height/distance at full speed; design gaps at ≤ 80% of max for normal jumps, 90–95% for challenge jumps.
   - 3D action: corridor width at least 2–3× character width for single, wider for combat; door height ≥ 1.25× character height; cover heights: low cover below crouch eye height, high cover above standing head.
   - Shooters: engagement distances matching weapon effective ranges; sightline lengths; flanking routes.
   - Document grid unit (e.g., Unity 1 unit = 1 m; ProBuilder snapping 0.5 m).
   - Compute, don't guess: \`python scripts/jump_metrics.py platformer --speed 220 --jump-height 72 --time-to-apex 0.36 --fall-mult 1.6 --tile 16\` prints apex height, air time and a reach table per platform height difference (analytic and simulated at 60 Hz the way engines integrate) with NORMAL (80%) and CHALLENGE (95%) limits in tiles; \`python scripts/jump_metrics.py 3d --height 1.8 --width 0.6 --speed 5.5\` gives starting corridor, door, cover and step sizes snapped to your grid. Values assume full run speed at take-off — if the run-up is shorter than the acceleration distance, measure in engine.
   - Readability of a jump also depends on the camera: a gap the player cannot see the landing of in the default framing counts as a leap of faith — reveal it (camera zone, lower foreground) or shorten it.
7. **Encounter design** (per combat/challenge beat): enemy composition and roles, arena shape, cover, entrances/exits, player approach options, fail state and checkpoint placement (just before the challenge, not before a long walk).
8. **Blockout plan**: gray box with simple primitives, solid color coding (e.g., walkable gray, climbable yellow, hazard red, interactable blue), playable at correct scale with placeholder enemies; no art until the flow and timing are validated.
9. **Playtest questions**: where should the player get lost? How long did each beat take vs estimate? Where did they die and why? Did they notice the landmark?

## Output format
1. Level intent sheet
2. Mechanic introduction sequence
3. Beat chart (\`templates/beat-chart.csv\` columns) + a simple ASCII intensity graph
4. Flow map as an indented list or adjacency table, with critical path marked
5. Metrics sheet table
6. Encounter specs
7. Blockout checklist & color legend
8. Playtest observation sheet

## Quality checklist
- [ ] Every beat has a purpose
- [ ] New mechanic introduced safely before being tested
- [ ] Intensity curve has rests after peaks
- [ ] Critical path readable without UI markers
- [ ] All gaps/heights derived from metrics
- [ ] Checkpoints placed before challenges

## Pitfalls to avoid
- Building art before validating gray box flow.
- Teaching through text pop-ups instead of level geometry.
- Symmetrical corridors that make orientation impossible.
- Difficulty spikes from new mechanic + new enemy + new hazard simultaneously.

## Example
Input: "2D metroidvania, 16 px tiles, run 220 px/s, jump 72 px high reaching apex in 0.36 s, fall multiplier 1.6. Level 3 introduces the wall jump. ~15 minutes."

Expected output (beginning):
> **Intent:** teach the wall jump until players chain it without thinking; hero moment = escaping the rising flood up a shaft they could not climb at the start.
>
> **Metrics (from \`jump_metrics.py\`):** apex 4.5 tiles · flat gap max 8.9 tiles → NORMAL ≤ 6.8, CHALLENGE ≤ 8.1 · one tile up: NORMAL ≤ 6.4 · ledges above 4.5 tiles are unreachable without the wall jump (use exactly this to gate the shaft).
>
> | # | Beat | Type | Duration | Intensity | Purpose |
> |---|---|---|---|---|---|
> | 1 | Flooded entrance | narrative | 1 min | 2 | Show the 8-tile shaft the player cannot climb yet |
> | 2 | Narrow chimney | traversal | 2 min | 3 | Introduce: walls 3 tiles apart, no hazard, no fall damage |
> | 3 | Spike chimney | traversal | 3 min | 5 | Develop: same move, failure costs 10 s |
`,
    files: [
      { path: "scripts/jump_metrics.py", content: `#!/usr/bin/env python3
"""Derive level metrics from player movement numbers so gaps and ledges are built from data, not guesses.

2D platformer (units: px or m, seconds; y up is positive here):
    python jump_metrics.py platformer --speed 220 --jump-height 72 --time-to-apex 0.36 \\
        [--fall-mult 1.6] [--tile 16] [--hz 60] [--csv reach.csv]
    (or give --jump-velocity 420 --gravity 1111 instead of height/time)

3D character (units: m):
    python jump_metrics.py 3d --height 1.8 --width 0.6 [--crouch 1.1] [--speed 5.5] [--grid 0.5]

Platformer output: apex height and air time, then a reach table for platforms from 4 tiles below to
the apex height above: maximum horizontal gap (analytic and simulated at --hz with semi-implicit Euler,
as Godot/Unity integrate), plus the design limits: NORMAL = 80% and CHALLENGE = 95% of the max.
3D output: corridor, door, cover and step heights derived from the character's body size.
"""
import argparse
import csv
import math


def simulate_reach(v: float, g: float, fall_mult: float, speed: float, dy: float, hz: int) -> float:
    """Horizontal distance travelled when the body comes back down to height dy (discrete steps)."""
    dt = 1.0 / hz
    y, vy, x = 0.0, v, 0.0
    best = 0.0
    for _ in range(hz * 10):
        gg = g if vy > 0 else g * fall_mult
        vy -= gg * dt          # velocity first, then position (semi-implicit Euler)
        y += vy * dt
        x += speed * dt
        if vy <= 0 and y <= dy:
            return best
        best = x
    return best


def platformer(a) -> None:
    if a.jump_height and a.time_to_apex:
        g = 2 * a.jump_height / a.time_to_apex ** 2
        v = 2 * a.jump_height / a.time_to_apex
    elif a.jump_velocity and a.gravity:
        v, g = abs(a.jump_velocity), abs(a.gravity)
    else:
        raise SystemExit("give --jump-height and --time-to-apex, or --jump-velocity and --gravity")
    h = v * v / (2 * g)
    t_up = v / g
    gm = g * a.fall_mult
    t_down0 = math.sqrt(2 * h / gm)
    print(f"gravity {g:.1f}/s²  jump velocity {v:.1f}/s  fall gravity {gm:.1f}/s²")
    print(f"apex height {h:.1f} ({h / a.tile:.2f} tiles)  time to apex {t_up:.3f}s  air time (flat) {t_up + t_down0:.3f}s")
    print(f"max flat gap at full speed: {a.speed * (t_up + t_down0):.1f} ({a.speed * (t_up + t_down0) / a.tile:.2f} tiles)\\n")
    rows = []
    print(f"{'platform dy':>12} {'max gap':>9} {'sim@%dHz' % a.hz:>9} {'NORMAL 80%':>11} {'CHALLENGE 95%':>14}  (tiles)")
    dy_tiles = [t for t in range(-4, int(h // a.tile) + 1)]
    for t in dy_tiles:
        dy = t * a.tile
        if dy > h:
            continue
        t_down = math.sqrt(2 * (h - dy) / gm)
        reach = a.speed * (t_up + t_down)
        sim = simulate_reach(v, g, a.fall_mult, a.speed, dy, a.hz)
        lim = min(reach, sim)
        row = {"dy_tiles": t, "max_gap": round(reach, 1), "sim_gap": round(sim, 1),
               "normal_80": round(0.8 * lim / a.tile, 2), "challenge_95": round(0.95 * lim / a.tile, 2)}
        rows.append(row)
        print(f"{t:>+12} {reach / a.tile:>9.2f} {sim / a.tile:>9.2f} {row['normal_80']:>11.2f} {row['challenge_95']:>14.2f}")
    print("\\nRules: normal jumps <= NORMAL; skill-check jumps <= CHALLENGE and only after the move was taught; "
          f"never build a required jump to the full max. A ledge higher than {h / a.tile:.2f} tiles is unreachable.")
    if a.csv:
        with open(a.csv, "w", newline="") as fh:
            w = csv.DictWriter(fh, fieldnames=list(rows[0].keys()))
            w.writeheader()
            w.writerows(rows)
        print(f"wrote {a.csv}")


def three_d(a) -> None:
    H, W = a.height, a.width
    crouch = a.crouch or H * 0.6
    snap = lambda x: math.ceil(x / a.grid) * a.grid
    items = [
        ("Corridor width, traversal only", snap(max(2 * W, 1.2))),
        ("Corridor width, combat / two characters pass", snap(max(4 * W, 2.5))),
        ("Door height", snap(H * 1.25)),
        ("Door width", snap(max(2 * W, 1.0))),
        ("Ceiling height, interiors (camera room for 3rd person)", snap(H * 1.7)),
        ("Low cover (hidden when crouched, shoot over when standing)", round(crouch * 0.9, 2)),
        ("High cover (fully hides standing character)", round(H * 1.1, 2)),
        ("Max walkable step (no jump)", round(H * 0.2, 2)),
        ("Vault / mantle height (if mechanic exists)", round(H * 0.6, 2)),
    ]
    print(f"Character {H} m tall, {W} m wide, crouch {crouch:.2f} m; grid {a.grid} m")
    for name, val in items:
        print(f"  {name:<58} {val:>5} m")
    if a.speed:
        print(f"  {'Sprint 10 s covers':<58} {a.speed * 10:>5.1f} m  (use to size arenas and sightlines)")
    print("Validate on a metrics test map before blockout: walk every corridor, door and cover piece in engine.")


def main() -> None:
    ap = argparse.ArgumentParser()
    sub = ap.add_subparsers(dest="mode", required=True)
    p = sub.add_parser("platformer")
    p.add_argument("--speed", type=float, required=True)
    p.add_argument("--jump-height", type=float)
    p.add_argument("--time-to-apex", type=float)
    p.add_argument("--jump-velocity", type=float)
    p.add_argument("--gravity", type=float)
    p.add_argument("--fall-mult", type=float, default=1.0)
    p.add_argument("--tile", type=float, default=16.0)
    p.add_argument("--hz", type=int, default=60)
    p.add_argument("--csv")
    q = sub.add_parser("3d")
    q.add_argument("--height", type=float, required=True)
    q.add_argument("--width", type=float, required=True)
    q.add_argument("--crouch", type=float)
    q.add_argument("--speed", type=float)
    q.add_argument("--grid", type=float, default=0.5)
    a = ap.parse_args()
    platformer(a) if a.mode == "platformer" else three_d(a)


if __name__ == "__main__":
    main()
` },
      { path: "templates/beat-chart.csv", content: `beat,name,type,location,mechanic_step,duration_min,intensity_1_10,purpose,emotion,checkpoint_before,notes
1,Arrival vista,narrative,Cliff edge,,1,2,Reveal the goal (tower) and set tone,awe,no,Landmark visible from here and from beats 4 and 7
2,Safe introduction,traversal,Broken bridge,introduce,2,3,Teach the grapple with no fail state,curiosity,yes,Fall = respawn 2 s back
3,Develop,traversal,Ravine,develop,3,5,Grapple with timing pressure,focus,no,
4,First fight,combat,Ruined courtyard,,4,7,Test basic combat; 3 melee + 1 ranged,tension,yes,Two flanking routes
5,Breather,rest,Shrine,,1,2,Recover; optional lore; resupply,relief,no,Shortcut back to beat 2 unlocks here
6,Twist,puzzle,Flooded hall,twist,4,5,Grapple onto moving platforms,surprise,yes,
7,Conclusion test,combat+traversal,Tower base,conclude,5,9,Mastery check combining grapple + combat,triumph,yes,Biggest peak near the end
8,Reward,reward,Tower top,,1,3,New ability + vista of the next region,satisfaction,no,
` },
    ],
  },
  {
    slug: "game-balancing-spreadsheet",
    title: "Game Balancing Spreadsheet Builder",
    category: "game-dev",
    tagline: "Model XP curves, DPS, time-to-kill and loot tables in a spreadsheet so balance is math, not guesswork.",
    description: "Builds game balance models: XP and level curves (linear, polynomial, exponential), stat scaling, DPS and time-to-kill tables, enemy health tiers, damage formulas with armor, drop rates and expected time-to-loot, gacha and loot table probability checks, and difficulty pacing, with a bundled Python script that exports CSV sheets and charts-ready data. Use when the user asks to balance a game, design an XP curve, calculate DPS or TTK, tune enemy stats, design loot tables or build a balancing spreadsheet.",
    tools: ["Google Sheets", "Excel", "Python", "Machinations"],
    tags: ["game balance", "xp curve", "dps", "loot tables", "spreadsheet", "game math"],
    level: "advanced",
    compatibility: ["claude-code", "claude-ai", "claude-api"],
    outcomes: ["Level/XP curve table with time-to-level", "DPS and time-to-kill matrix (weapons x enemies)", "Damage formula comparison (subtractive vs multiplicative armor)", "Loot table with expected attempts and probabilities", "CSV sheets ready for Google Sheets", "Sensitivity ranking of every parameter (±10%)"],
    examplePrompts: ["Design an XP curve for 50 levels where max level takes about 40 hours", "Build a TTK table for my 6 weapons against 4 enemy types", "What is the chance to get a legendary in 50 pulls at 0.6% with pity at 90?"],
    publishedAt: "2026-07-07",
    body: `# Game Balancing Spreadsheet Builder

Turn balance into an explicit model: define formulas, expose parameters, compute derived values (time-to-level, time-to-kill, expected drops), and check them against design targets. Spreadsheets make balance discussable; intuition alone does not scale past a few items.

## When to use
- Progression curves (XP, levels, unlocks, prestige)
- Combat numbers (DPS, TTK, enemy HP, armor, crits)
- Economy and loot (drop rates, gacha odds, pity systems)
- Difficulty tuning across a campaign

## Inputs to gather
1. Design targets in time: e.g., "level 10 in 2 hours, level 50 in 40 hours", "average enemy dies in 3–4 hits", "boss fight 90–120 seconds".
2. Existing formulas and stats (or permission to propose).
3. Player action rates: XP per minute by phase, attacks per second, accuracy assumptions.
4. Monetization constraints for drops/gacha (and legal disclosure needs: some jurisdictions and platforms require publishing odds for paid random items).

## Workflow
1. **Start from targets, not formulas.** Write the experience goals as numbers (time, hits, attempts). Every formula is chosen to hit these.
2. **XP curve**:
   - Options: linear \`xp(n) = a·n\`, polynomial \`a·n^p\` (p 1.5–2.5 common), exponential \`a·r^(n-1)\` (r 1.05–1.15 — grows fast; usually needs XP rewards scaling too).
   - Compute XP to next level and cumulative XP; divide by XP/minute at that stage (XP income usually grows as content gets harder) to get time-to-level. Check it against targets; tune a, p or r.
   - Rule: time-to-level should increase gradually; sudden jumps feel like walls. Big jumps are acceptable only at deliberate milestones.
3. **Stat scaling**: define base + growth per level for player and enemies; keep the ratio player power ÷ enemy power within a target band across levels (e.g., 0.9–1.2) unless designing deliberate spikes.
4. **Damage formula**:
   - Subtractive armor \`dmg = max(min_dmg, atk − def)\`: simple but makes weak attacks useless against high armor.
   - Multiplicative reduction \`dmg = atk × 100 ÷ (100 + armor)\`: diminishing returns, never zero — easier to balance across ranges.
   - Crits: expected damage multiplier = \`1 + crit_chance × (crit_mult − 1)\`.
   - DPS = damage per hit × expected multipliers × attacks per second × accuracy.
5. **TTK matrix**: TTK = enemy HP ÷ effective DPS; hits-to-kill = ceil(HP ÷ damage per hit). Build weapons × enemies table; flag cells outside target ranges; check each weapon has a niche (best TTK somewhere) — a weapon that is never best is a trap.
6. **Loot & probability**:
   - Probability of at least one success in n attempts: \`1 − (1 − p)^n\`.
   - Expected attempts = \`1 ÷ p\` (geometric distribution); median attempts ≈ \`ln(0.5) ÷ ln(1 − p)\`.
   - With hard pity at N: expected attempts = \`Σ_{k=0}^{N−1} (1−p)^k\` (sum of survival probabilities); compute exactly.
   - Loot table weights: probability = weight ÷ total weight; show expected drops per hour = kills/hour × probability.
7. **Run** \`python scripts/balance_model.py config.json --out-dir balance_out\` to generate CSVs (XP curve, TTK matrix, loot table) from a JSON config, then import to Google Sheets (File → Import → Upload).
8. **Sanity checks & sensitivity**: run \`python scripts/balance_model.py config.json --sensitivity 0.1\` — it perturbs every numeric parameter ±10% and ranks them by how much hours-to-max-level, mean TTK and expected loot attempts move. Exponents (\`p\`, \`r\`) typically dominate: a +10% change in a polynomial exponent can move total play time far more than +10%, so lock exponents early and tune with linear coefficients afterwards. Parameters at the top of the list need the most playtesting.
   - Variance check for TTK: with crit chance c and multiplier k, report hits-to-kill both without crits and with all crits; if that range spans more than ~2 hits at the target TTK, fights will feel random — lower k or raise c's floor (e.g., a pseudo-random distribution).
9. **Hand-off**: document every formula and parameter in a "Readme" sheet; keep parameters in one sheet, derived tables in others; never hardcode numbers into derived cells.

## Output format
1. Targets table
2. Formulas (plain text, spreadsheet-ready, e.g., \`=ROUND($B$1*A2^$B$2, 0)\`)
3. Tables: XP curve (level, XP to next, cumulative, est. minutes, cumulative hours), TTK matrix, loot table
4. Flags: values outside targets, dominated weapons, walls in progression
5. Sensitivity notes
6. Generated CSVs (when code execution is available)

## Quality checklist
- [ ] Every table traces back to a stated target
- [ ] Parameters separated from derived values
- [ ] Probabilities computed exactly (no "1% means 100 tries guaranteed" errors)
- [ ] No dominated options without intent
- [ ] Formulas readable by designers

## Pitfalls to avoid
- Exponential curves without matching reward scaling (grind walls).
- Balancing averages while ignoring variance (crit-heavy builds, low drop rates feel unfair).
- Assuming players play optimally — include accuracy and downtime factors.

## Example
Input: "Looter-shooter. Players should hit level 10 in ~2 h and max level 50 in ~40 h. Grunts should die in ~2–3 s, tanks in 10–15 s. Here are my 3 weapons and 2 enemies."

Expected output (beginning):
> | Target | Value | Model result | Status |
> |---|---|---|---|
> | Level 10 | ~2 h | 4.3 h | ❌ too slow early |
> | Level 50 | ~40 h | 149 h | ❌ wall — \`p = 1.8\` too steep for XP/min growth of 4%/level |
> | Grunt TTK | 2–3 s | 2.4–3.1 s | OK |
> | Tank TTK | 10–15 s | 19–26 s | ❌ armor 80 cuts damage to 56% under \`100/(100+armor)\` |
>
> **Flags:** Shotgun and SMG are never the fastest killer → give each a niche (shotgun bonus vs armor, SMG accuracy at range) or they are traps.
> **Fix proposal (rerun):** \`p = 1.4\` → level 10 at 2.1 h, level 50 at 39 h. Tank armor 80 → 50 brings tanks to 16–21 s — still above target, so also lower tank HP 300 → 220.
> **Sensitivity:** \`xp.p\` +10% → +84% total hours. Tune it once, then leave it.
`,
    files: [
      { path: "scripts/balance_model.py", content: `#!/usr/bin/env python3
"""Generate balance tables (XP curve, TTK matrix, loot odds) as CSV from a JSON config.

Usage:
    python balance_model.py config.json --out-dir balance_out [--sensitivity 0.1]
    python balance_model.py config.json --sensitivity 0.1   # also rank parameters by influence

--sensitivity perturbs every numeric parameter by +/- the given fraction and reports how much the
headline outputs move (hours to max level, mean TTK, expected loot attempts) - the most sensitive
parameters are the ones to playtest first and to lock last.

Example config.json:
{
  "xp": {"levels": 50, "type": "poly", "a": 100, "p": 1.8, "xp_per_min_start": 60, "xp_per_min_growth": 0.04},
  "weapons": [{"name": "Pistol", "damage": 12, "aps": 2.5, "crit_chance": 0.1, "crit_mult": 2.0, "accuracy": 0.85}],
  "enemies": [{"name": "Grunt", "hp": 60, "armor": 10}],
  "armor_model": "multiplicative",
  "loot": {"p": 0.006, "pity": 90, "attempts": [10, 50, 90, 180]}
}
"""
import argparse
import csv
import json
import copy
import math
from pathlib import Path


def xp_table(cfg: dict) -> list[dict]:
    rows, cumulative, cum_minutes = [], 0.0, 0.0
    for n in range(1, cfg["levels"]):
        if cfg["type"] == "linear":
            need = cfg["a"] * n
        elif cfg["type"] == "poly":
            need = cfg["a"] * n ** cfg["p"]
        elif cfg["type"] == "exp":
            need = cfg["a"] * cfg["r"] ** (n - 1)
        else:
            raise ValueError("xp.type must be linear, poly or exp")
        need = round(need)
        rate = cfg["xp_per_min_start"] * (1 + cfg.get("xp_per_min_growth", 0.0)) ** (n - 1)
        minutes = need / rate
        cumulative += need
        cum_minutes += minutes
        rows.append({
            "level": n,
            "xp_to_next": need,
            "cumulative_xp": round(cumulative),
            "xp_per_min": round(rate, 1),
            "minutes_to_next": round(minutes, 1),
            "cumulative_hours": round(cum_minutes / 60, 2),
        })
    return rows


def damage_after_armor(dmg: float, armor: float, model: str) -> float:
    if model == "subtractive":
        return max(1.0, dmg - armor)
    return dmg * 100.0 / (100.0 + armor)


def ttk_table(weapons: list, enemies: list, model: str) -> list[dict]:
    rows = []
    for w in weapons:
        crit_factor = 1 + w.get("crit_chance", 0.0) * (w.get("crit_mult", 1.0) - 1)
        for e in enemies:
            per_hit = damage_after_armor(w["damage"], e.get("armor", 0), model)
            eff_dps = per_hit * crit_factor * w["aps"] * w.get("accuracy", 1.0)
            rows.append({
                "weapon": w["name"],
                "enemy": e["name"],
                "damage_per_hit": round(per_hit, 2),
                "hits_to_kill_no_crit": math.ceil(e["hp"] / per_hit),
                "effective_dps": round(eff_dps, 2),
                "ttk_seconds": round(e["hp"] / eff_dps, 2),
            })
    return rows


def loot_table(cfg: dict) -> list[dict]:
    p, pity = cfg["p"], cfg.get("pity")
    rows = []
    for n in cfg["attempts"]:
        chance = 1 - (1 - p) ** n
        if pity and n >= pity:
            chance = 1.0
        rows.append({"attempts": n, "p_at_least_one": round(chance, 4)})
    expected = 1 / p if not pity else sum((1 - p) ** k for k in range(pity))
    median = math.log(0.5) / math.log(1 - p)
    if pity:
        median = min(median, pity)
    rows.append({"attempts": "expected", "p_at_least_one": round(expected, 2)})
    rows.append({"attempts": "median", "p_at_least_one": round(median, 1)})
    return rows


def write_csv(path: Path, rows: list[dict]) -> None:
    with open(path, "w", newline="", encoding="utf-8") as fh:
        writer = csv.DictWriter(fh, fieldnames=list(rows[0].keys()))
        writer.writeheader()
        writer.writerows(rows)
    print(f"wrote {path} ({len(rows)} rows)")


def headline(cfg: dict) -> dict:
    out = {}
    if "xp" in cfg:
        out["hours_to_max"] = xp_table(cfg["xp"])[-1]["cumulative_hours"]
    if cfg.get("weapons") and cfg.get("enemies"):
        rows = ttk_table(cfg["weapons"], cfg["enemies"], cfg.get("armor_model", "multiplicative"))
        out["mean_ttk_s"] = sum(r["ttk_seconds"] for r in rows) / len(rows)
    if "loot" in cfg:
        p, pity = cfg["loot"]["p"], cfg["loot"].get("pity")
        out["expected_attempts"] = 1 / p if not pity else sum((1 - p) ** k for k in range(pity))
    return out


def numeric_paths(cfg: dict):
    """Yield (label, getter-path) for every tunable number in the config."""
    for k, v in cfg.get("xp", {}).items():
        if isinstance(v, (int, float)) and k != "levels":
            yield f"xp.{k}", ("xp", k)
    for group in ("weapons", "enemies"):
        for i, item in enumerate(cfg.get(group, [])):
            for k, v in item.items():
                if isinstance(v, (int, float)):
                    yield f"{group}[{item.get('name', i)}].{k}", (group, i, k)
    if "loot" in cfg and isinstance(cfg["loot"].get("p"), (int, float)):
        yield "loot.p", ("loot", "p")


def set_path(cfg: dict, path: tuple, factor: float) -> dict:
    c = copy.deepcopy(cfg)
    node = c
    for key in path[:-1]:
        node = node[key]
    node[path[-1]] = node[path[-1]] * factor
    return c


def sensitivity(cfg: dict, delta: float) -> None:
    base = headline(cfg)
    print(f"\\nSensitivity (+/-{delta:.0%} per parameter); baseline: " + ", ".join(f"{k}={v:.2f}" for k, v in base.items()))
    results = []
    for label, path in numeric_paths(cfg):
        for f in (1 - delta, 1 + delta):
            try:
                out = headline(set_path(cfg, path, f))
            except (ValueError, ZeroDivisionError):
                continue
            for k, v in out.items():
                if base.get(k):
                    results.append((abs(v / base[k] - 1), label, f, k, v / base[k] - 1))
    seen = set()
    for mag, label, f, k, change in sorted(results, reverse=True):
        if (label, k) in seen or mag < 0.005:
            continue
        seen.add((label, k))
        print(f"  {label:<36} x{f:.2f} -> {k} {change:+.1%}")


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("config")
    ap.add_argument("--out-dir", default="balance_out")
    ap.add_argument("--sensitivity", type=float, help="e.g. 0.1 for +/-10%")
    args = ap.parse_args()
    cfg = json.load(open(args.config, encoding="utf-8"))
    out = Path(args.out_dir)
    out.mkdir(parents=True, exist_ok=True)

    if "xp" in cfg:
        rows = xp_table(cfg["xp"])
        write_csv(out / "xp_curve.csv", rows)
        print(f"  max level reached after ~{rows[-1]['cumulative_hours']} h")
    if cfg.get("weapons") and cfg.get("enemies"):
        rows = ttk_table(cfg["weapons"], cfg["enemies"], cfg.get("armor_model", "multiplicative"))
        write_csv(out / "ttk_matrix.csv", rows)
        best = {}
        for r in rows:
            if r["enemy"] not in best or r["ttk_seconds"] < best[r["enemy"]][1]:
                best[r["enemy"]] = (r["weapon"], r["ttk_seconds"])
        niche = {w for w, _ in best.values()}
        for w in {r["weapon"] for r in rows} - niche:
            print(f"  FLAG: {w} is never the fastest killer (dominated?)")
    if "loot" in cfg:
        write_csv(out / "loot_odds.csv", loot_table(cfg["loot"]))
    if args.sensitivity:
        sensitivity(cfg, args.sensitivity)


if __name__ == "__main__":
    main()
` },
    ],
  },
  {
    slug: "urp-hlsl-shader-basics",
    title: "Shader Graph & HLSL Shader Crafter",
    category: "game-dev",
    tagline: "Stylized shaders explained step by step: dissolve, fresnel rim, toon ramps — as Shader Graph recipes and URP HLSL.",
    description: "Creates and explains real-time shaders for games: Unity Shader Graph node recipes and hand-written URP HLSL/ShaderLab shaders (unlit, dissolve, fresnel rim light, toon ramp, scrolling UVs, vertex wobble), Godot shading language equivalents, plus performance guidance for mobile. Use when the user asks to write a shader, make a Shader Graph effect, explain HLSL, create a dissolve or hologram or toon effect, port a shader between Unity and Godot, or optimize shader performance.",
    tools: ["Unity Shader Graph", "HLSL", "Universal Render Pipeline", "Godot Shading Language", "RenderDoc"],
    tags: ["shaders", "hlsl", "shader graph", "urp", "vfx", "technical art"],
    level: "advanced",
    compatibility: ["claude-code", "claude-ai", "claude-api"],
    outcomes: ["Working URP HLSL shader files", "Node-by-node Shader Graph recipes", "Godot shader equivalents", "Material property setup and tuning ranges", "Performance notes per target platform", "Debug and artifact-fixing techniques for dissolve, rim and hologram effects"],
    examplePrompts: ["Write a URP dissolve shader with a glowing edge", "Explain step by step how to make a fresnel hologram in Shader Graph", "Port this Unity toon shader to Godot 4"],
    publishedAt: "2026-08-12",
    body: `# Shader Graph & HLSL Shader Crafter

Help developers build and understand shaders: explain the math in plain words, give a Shader Graph recipe for designers and hand-written HLSL for programmers, and keep performance in check. Target Unity's Universal Render Pipeline (URP) unless told otherwise; Built-in pipeline and HDRP use different includes and macros.

## When to use
- Stylized effects: dissolve, hologram, rim light, toon/cel shading, outlines, scrolling water/lava, vertex wind
- Explaining shader concepts (UVs, normals, fresnel, noise, blending)
- Porting between Shader Graph, URP HLSL and Godot shading language
- Diagnosing shader performance

## Inputs to gather
1. Engine and pipeline (Unity URP / HDRP / Built-in; Godot 4 Forward+/Mobile/Compatibility), Unity version.
2. Look reference described in words; lit or unlit; opaque or transparent.
3. Target platforms (mobile requires care with transparency, texture samples and precision).
4. Preference: Shader Graph vs code.

## Core concepts to explain when relevant
- **Spaces**: object → world → view → clip. URP helpers: \`TransformObjectToHClip\`, \`TransformObjectToWorld\`, \`GetWorldSpaceViewDir\`, \`TransformObjectToWorldNormal\`.
- **Fresnel/rim**: \`pow(1 - saturate(dot(N, V)), power)\` — bright at grazing angles.
- **Dissolve**: compare a noise texture value with a threshold; \`clip(noise - threshold)\` discards pixels; an edge band = \`step(noise, threshold + width)\` gets emissive color.
- **Toon ramp**: quantize \`N·L\` with \`floor\`/\`step\` or sample a 1D ramp texture.
- **UV scrolling**: \`uv + _Time.y * speed\`.
- **Vertex displacement**: offset position along normal by \`sin(_Time.y * freq + position.y * k) * amp\` in the vertex stage.

## Expert techniques
- **Remap before you threshold**: \`saturate((noise - _Dissolve) / _Softness)\` gives a soft, resolution-independent edge; \`step\` gives a hard edge that aliases at a distance. For alpha-clipped edges, keep \`step\` for the clip and use the remapped value only for the glow band.
- **Avoid the 0/1 artifacts**: \`clip(x)\` keeps pixels where x = 0, so at \`_Dissolve = 1\` texels with noise exactly 1 survive — drive the threshold with \`_Dissolve * 1.01\` (or \`_Dissolve * (1 + _EdgeWidth)\`) when a clean full dissolve matters. Guard the glow band with \`step(0.001, _Dissolve)\` (the bundled shader does) so no glow appears at 0.
- **Directional dissolve**: add a world-space gradient to the noise (\`noise + dot(positionWS, _Dir) * _GradientScale\`) so the effect sweeps across the object instead of popping everywhere at once.
- **Fresnel on flat geometry**: fresnel needs varying normals; on cubes and low-poly cards it reads as a flat tint — use an edge mask from UVs or vertex color instead.
- **Debug view convention**: add a temporary \`_DebugMode\` int property and return each intermediate (\`noise\`, \`edge\`, \`rim\`) as grayscale — most "nothing happens" bugs (wrong UV channel, sRGB noise texture, flipped normal) are visible in one look.

## Workflow
1. Clarify the effect into layers (base color, alpha/clip, emission, vertex motion).
2. Write the **Shader Graph recipe**: graph type (URP Lit/Unlit), blackboard properties with defaults and ranges, then nodes in order (e.g., "Sample Texture 2D (NoiseTex) → R → Subtract (Threshold) → Alpha Clip Threshold..."), and graph settings (Alpha Clipping on, Surface Type).
3. Write **HLSL** for URP: \`Tags { "RenderPipeline"="UniversalPipeline" }\`, include \`Packages/com.unity.render-pipelines.universal/ShaderLibrary/Core.hlsl\`, properties inside \`CBUFFER_START(UnityPerMaterial)\` for SRP Batcher compatibility, \`TEXTURE2D\`/\`SAMPLER\` macros, \`SAMPLE_TEXTURE2D\`.
4. Provide **material setup**: property ranges, texture import settings (noise textures: sRGB off, wrap repeat).
5. Provide a **Godot equivalent** if requested (\`shader_type spatial;\`, \`uniform\`, \`ALBEDO\`, \`EMISSION\`, \`ALPHA_SCISSOR_THRESHOLD\`, \`TIME\`).
6. **Performance notes**: number of texture samples, \`clip()\` impact on tile-based mobile GPUs (alpha testing disables some early-z optimizations), overdraw from transparency, use \`half\` precision for colors on mobile, avoid dynamic branching on per-pixel noise where a \`step\` works.
7. **Debugging**: output intermediate values as color (e.g., \`return half4(fresnel.xxx, 1)\`), Frame Debugger, RenderDoc.

## Bundled files
- \`Shaders/URP_DissolveRim.shader\` — URP unlit shader with texture, dissolve with glowing edge and fresnel rim; SRP Batcher compatible.
- \`Shaders/godot_dissolve.gdshader\` — Godot 4 equivalent.

## Output format
1. Effect breakdown (layers)
2. Shader Graph recipe (properties table + node chain)
3. HLSL/ShaderLab code
4. Material setup and tuning ranges
5. Performance and platform notes
6. (Optional) Godot port

## Quality checklist
- [ ] URP includes and tags correct; properties in \`UnityPerMaterial\` CBUFFER
- [ ] No Built-in pipeline-only macros (\`UnityObjectToClipPos\`, \`UNITY_SAMPLE_TEX2D\`) in URP code
- [ ] Every property declared both in Properties block and CBUFFER (textures excepted, except their \`_ST\`)
- [ ] Normalize interpolated normals/view directions in the fragment stage
- [ ] Tunable ranges given

## Pitfalls to avoid
- Mixing Built-in \`UnityCG.cginc\` with URP includes.
- Forgetting \`_ST\` for tiling/offset when using \`TRANSFORM_TEX\`.
- Transparent + depth write confusion: transparent objects usually \`ZWrite Off\` and sorted back-to-front.
- Overusing \`pow\` and multiple noise samples on mobile.

## Example
Input: "URP, Unity 6: hologram effect for a character — scanlines moving up, fresnel glow, flicker. Mobile."

Expected output (beginning):
> **Layers:** (1) unlit cyan base at 25% alpha, (2) world-space horizontal scanlines scrolling up, (3) fresnel rim adding to alpha and emission, (4) global flicker multiplier, (5) transparent blend, \`ZWrite Off\`.
>
> | Property | Type | Default | Range |
> |---|---|---|---|
> | \`_BaseColor\` | Color (HDR) | (0.2, 0.9, 1.4, 0.25) | — |
> | \`_LineDensity\` | Float | 120 | 20–400 lines per world unit |
> | \`_ScrollSpeed\` | Float | 0.6 | 0–3 |
> | \`_RimPower\` | Range | 2.5 | 0.5–8 |
>
> Shader Graph: \`Position (World).y\` → Multiply (\`_LineDensity\`) → Add (\`Time.y * _ScrollSpeed\`) → Fraction → Step (0.5) → Lerp (0.6, 1) → Multiply with Fresnel Effect (\`_RimPower\`) …
> Mobile note: one transparent pass, no texture samples, \`half\` everywhere; on mid-range phones, test overdraw where several holograms overlap.
`,
    files: [
      { path: "Shaders/URP_DissolveRim.shader", content: `Shader "Custom/URP/DissolveRim"
{
    Properties
    {
        _BaseMap ("Base Map", 2D) = "white" {}
        _BaseColor ("Base Color", Color) = (1, 1, 1, 1)
        _NoiseMap ("Dissolve Noise", 2D) = "gray" {}
        _Dissolve ("Dissolve Amount", Range(0, 1)) = 0
        _EdgeWidth ("Edge Width", Range(0, 0.2)) = 0.05
        [HDR] _EdgeColor ("Edge Color", Color) = (4, 1.5, 0.3, 1)
        [HDR] _RimColor ("Rim Color", Color) = (0.3, 0.8, 2, 1)
        _RimPower ("Rim Power", Range(0.5, 8)) = 3
    }

    SubShader
    {
        Tags { "RenderType" = "TransparentCutout" "Queue" = "AlphaTest" "RenderPipeline" = "UniversalPipeline" }

        Pass
        {
            Name "ForwardUnlit"
            Tags { "LightMode" = "UniversalForward" }
            Cull Back
            ZWrite On

            HLSLPROGRAM
            #pragma vertex vert
            #pragma fragment frag
            #pragma multi_compile_fog

            #include "Packages/com.unity.render-pipelines.universal/ShaderLibrary/Core.hlsl"

            TEXTURE2D(_BaseMap);  SAMPLER(sampler_BaseMap);
            TEXTURE2D(_NoiseMap); SAMPLER(sampler_NoiseMap);

            CBUFFER_START(UnityPerMaterial)
                float4 _BaseMap_ST;
                float4 _NoiseMap_ST;
                half4 _BaseColor;
                half _Dissolve;
                half _EdgeWidth;
                half4 _EdgeColor;
                half4 _RimColor;
                half _RimPower;
            CBUFFER_END

            struct Attributes
            {
                float4 positionOS : POSITION;
                float3 normalOS   : NORMAL;
                float2 uv         : TEXCOORD0;
            };

            struct Varyings
            {
                float4 positionHCS : SV_POSITION;
                float2 uv          : TEXCOORD0;
                float2 noiseUV     : TEXCOORD1;
                float3 normalWS    : TEXCOORD2;
                float3 viewDirWS   : TEXCOORD3;
                half   fogFactor   : TEXCOORD4;
            };

            Varyings vert(Attributes IN)
            {
                Varyings OUT;
                VertexPositionInputs pos = GetVertexPositionInputs(IN.positionOS.xyz);
                OUT.positionHCS = pos.positionCS;
                OUT.uv = TRANSFORM_TEX(IN.uv, _BaseMap);
                OUT.noiseUV = TRANSFORM_TEX(IN.uv, _NoiseMap);
                OUT.normalWS = TransformObjectToWorldNormal(IN.normalOS);
                OUT.viewDirWS = GetWorldSpaceViewDir(pos.positionWS);
                OUT.fogFactor = ComputeFogFactor(pos.positionCS.z);
                return OUT;
            }

            half4 frag(Varyings IN) : SV_Target
            {
                half noise = SAMPLE_TEXTURE2D(_NoiseMap, sampler_NoiseMap, IN.noiseUV).r;

                // Discard pixels below the dissolve threshold.
                clip(noise - _Dissolve);

                half4 baseCol = SAMPLE_TEXTURE2D(_BaseMap, sampler_BaseMap, IN.uv) * _BaseColor;

                // Glowing band just above the threshold (hidden when not dissolving).
                half edge = (1.0h - step(_Dissolve + _EdgeWidth, noise)) * step(0.001h, _Dissolve);

                // Fresnel rim.
                float3 n = normalize(IN.normalWS);
                float3 v = normalize(IN.viewDirWS);
                half rim = pow(1.0h - saturate(dot(n, v)), _RimPower);

                half3 color = baseCol.rgb + rim * _RimColor.rgb;
                color = lerp(color, _EdgeColor.rgb, edge);
                color = MixFog(color, IN.fogFactor);
                return half4(color, 1.0h);
            }
            ENDHLSL
        }
    }
    FallBack Off
}
` },
      { path: "Shaders/godot_dissolve.gdshader", content: `shader_type spatial;
render_mode cull_back;

uniform sampler2D base_map : source_color, filter_linear_mipmap, repeat_enable;
uniform vec4 base_color : source_color = vec4(1.0);
uniform sampler2D noise_map : filter_linear_mipmap, repeat_enable;
uniform float dissolve : hint_range(0.0, 1.0) = 0.0;
uniform float edge_width : hint_range(0.0, 0.2) = 0.05;
uniform vec3 edge_color : source_color = vec3(1.0, 0.4, 0.1);
uniform float edge_energy : hint_range(0.0, 16.0) = 4.0;
uniform vec3 rim_color : source_color = vec3(0.2, 0.6, 1.0);
uniform float rim_power : hint_range(0.5, 8.0) = 3.0;

void fragment() {
	float noise = texture(noise_map, UV).r;
	if (noise < dissolve) {
		discard;
	}
	vec4 col = texture(base_map, UV) * base_color;
	float rim = pow(1.0 - clamp(dot(NORMAL, VIEW), 0.0, 1.0), rim_power);
	float edge = (1.0 - step(dissolve + edge_width, noise)) * step(0.001, dissolve);

	ALBEDO = col.rgb;
	EMISSION = rim * rim_color + edge * edge_color * edge_energy;
}
` },
    ],
  },
  {
    slug: "game-economy-designer",
    title: "Game Economy Designer",
    category: "game-dev",
    tagline: "Design currencies, sinks and faucets that stay healthy for months — and simulate inflation before players find it.",
    description: "Designs and stress-tests in-game economies for premium, free-to-play and multiplayer games: currency architecture, sources (faucets) and sinks, pricing of items and upgrades, progression gating, crafting and trading rules, inflation controls, ethical monetization boundaries and a bundled Python simulation of currency flow over time. Use when the user asks to design a game economy, balance currencies, add sinks, plan F2P monetization, fix inflation in an MMO or survival game, or model resource flows.",
    tools: ["Google Sheets", "Machinations", "Python", "Unity Gaming Services", "PlayFab"],
    tags: ["game economy", "free to play", "monetization", "sinks and faucets", "virtual currency", "live ops"],
    level: "advanced",
    compatibility: ["claude-code", "claude-ai", "claude-api"],
    outcomes: ["Currency architecture and flow diagram (text)", "Sources and sinks ledger with rates per hour", "Price lists for items and upgrades tied to earn rates", "Inflation simulation over days of play", "Monetization guardrails and live-ops levers", "Segment simulation with days-to-buy for key items and wealth-gap flags"],
    examplePrompts: ["Design the economy for my mobile idle game with soft and hard currency", "Players in my survival MMO have millions of gold and nothing to buy, help", "Simulate my coin economy for 30 days with these earn and spend rates"],
    publishedAt: "2026-09-16",
    body: `# Game Economy Designer

Design economies as systems of flows: resources enter through sources (faucets), leave through sinks, and are converted along the way. A healthy economy keeps the value of rewards meaningful over the whole intended play time. This skill designs the structure, prices things from earn rates, and simulates the flow to catch inflation or starvation before launch.

## When to use
- New game economy design (single-player, F2P, multiplayer/MMO, survival/crafting)
- Diagnosing inflation, hoarding, deflation or progression walls
- Pricing items, upgrades, crafting and shop offers
- Planning monetization that respects players

## Inputs to gather
1. Genre, business model (premium, F2P, subscription), single vs multiplayer, trading allowed?
2. Core and meta loops; what players spend time on.
3. Session length and frequency targets; intended lifespan (e.g., 40-hour campaign or 12-month live game).
4. Existing currencies, sources, sinks, prices and telemetry (if live): average balance by player age, earn/spend per day.
5. Monetization constraints: platform rules, age rating, jurisdictions (loot box rules vary; some countries regulate or restrict paid random items; app stores require disclosing odds for paid loot boxes).

## Workflow
1. **Currency architecture**: list each resource with its role: soft currency (earned freely, broad sinks), hard/premium currency (purchasable, scarce, time-skips and cosmetics), progression materials (gate specific upgrades), energy/stamina (session pacing), event tokens (time-limited, expire). Rule: each currency needs a distinct purpose; fewer is better.
2. **Flow map**: for each currency: sources (quests, drops, daily rewards, selling items, purchase) and sinks (upgrades, crafting, repairs, fees, consumables, cosmetics, rerolls, taxes on trading). Convert to rates per hour of play at early, mid and late stages.
3. **Price from earn rates**: price = target hours of play × earn rate per hour at that stage. Example: if a mid-game weapon should take ~2 hours to afford and players earn 1,500 coins/hour then, price ≈ 3,000. Tie upgrade cost curves to income curves so the "hours to next upgrade" stays within the design band.
4. **Sinks design** — combine:
   - Progression sinks (upgrades with growing cost)
   - Maintenance sinks (repairs, consumables) — use gently; they can feel like taxes
   - Convenience sinks (fast travel, time skips)
   - Status/cosmetic sinks (unlimited depth, no power)
   - Transaction sinks (auction house fees, listing fees) for player-driven markets
   - Gambling-like sinks (rerolls) — use cautiously and transparently
   Rule for long-lived games: aggregate sinks must scale with player wealth (percentage fees, prestige systems), or late-game inflation is inevitable.
5. **Simulate**: run \`python scripts/economy_sim.py config.json --csv balances.csv\` with sources/sinks per day by player segment (casual, core, whale or by days since install). Mark the key items as \`"buy": true\` milestones so the simulation actually spends on them and reports the day each segment gets them; it also prints a share-weighted balance and flags when one segment ends with more than 5× another's balance (one price list cannot serve both — add segment-scaled sinks or separate progression tracks). Inspect average balance over time, days to afford key items, and the sink/source ratio. Targets: balances grow early (feeling rich), then plateau; sink/source ratio approaching ~0.8–1.0 mid-to-late game for persistent worlds (tune per design).
6. **Multiplayer specifics**: prevent duplication exploits (server-authoritative transactions, logging); bots and RMT pressure on tradeable currencies; bind-on-pickup for top-tier items; market price indices as KPIs.
7. **Monetization guardrails**: no pay-to-win in competitive modes unless the design explicitly accepts it; transparent prices (show real-money equivalents where possible); avoid currency pack amounts that always leave leftovers to push extra purchases; spending limits and age-appropriate protections; publish odds for any paid randomized rewards; avoid predatory dark patterns (fake timers, confusing multi-currency conversions).
8. **Live-ops levers**: events with temporary sinks/sources, seasonal resets of event currencies, new sinks before new sources, telemetry dashboards (currency balance percentiles, earn/spend per day, conversion, item purchase frequency).

## Expert heuristics
- **Price ladder**: each next tier of a key purchase should cost roughly 1.5–3× the previous one *in hours of play at that stage*, not in currency — compute hours = price ÷ hourly earn rate for the stage and keep the ladder smooth.
- **First purchase fast**: the first meaningful spend should be possible in the first session; players learn the economy by spending, not by reading.
- **Sink before source** in live updates: ship the new sink one update before (or together with) the new reward source, never after.
- **Caps beat taxes**: a soft cap (diminishing earn above a balance) or a storage cap is felt less than a percentage tax on transactions and stops hoarding just as well.
- **Read telemetry by cohort**: compare median balance at day 7/30/90 since install across cohorts; an average across all players is dominated by veterans and hides new-player starvation.

## Output format
1. Currency table: name, role, sources, sinks, tradeable?, cap?
2. Flow description (text diagram)
3. Earn-rate table by stage and price list derived from it
4. Simulation summary (balances over time, flags)
5. Risks: inflation, starvation, exploit vectors, with mitigations
6. Monetization guardrails & live-ops plan
7. KPIs to instrument

## Quality checklist
- [ ] Every currency has at least one meaningful sink
- [ ] Prices derived from time-to-earn targets
- [ ] Late-game sinks scale with wealth
- [ ] Simulation run or rates sanity-checked by stage
- [ ] Monetization rules comply with platform and regional rules (flag for legal review where real money is involved)

## Pitfalls to avoid
- Adding sources (new rewards) without sinks — classic inflation.
- Too many currencies (players stop understanding value).
- Mandatory maintenance sinks that punish casual players.
- Treating whales' behaviour as typical when tuning progression for everyone.

## Example
Input: "Mobile idle-RPG, F2P. Coins (soft) and gems (premium). Casual players play 2×10 min/day, core 4×20 min. Hero upgrades cost coins, gems buy skips and cosmetics. Players complain they are swimming in coins by week 3."

Expected output (beginning):

| Currency | Role | Sources | Sinks | Tradeable | Cap |
|---|---|---|---|---|---|
| Coins | Soft | Idle income, quests, daily login | Hero upgrades (flat cost curve) | No | None ← problem |
| Gems | Premium | Purchase, achievements, weekly event | Skips, cosmetics, extra hero slots | No | — |

**Diagnosis:** idle income grows ~2% per day while upgrade costs are a flat curve, so the sink/source ratio falls after week 2; with no percentage-based or prestige sink, balances compound. Simulation with your numbers: day on which core players have bought every hero upgrade = [from economy_sim.py], balance after that = [from the CSV]; casual players reach the same point on day [from the run].
**Fixes, in order:** (1) re-curve upgrade costs to the income curve (hours-to-next-upgrade flat at ~1.5 h of core play); (2) add a prestige reset that converts coins into a permanent multiplier — a sink that scales with wealth; (3) storage cap on idle income at 8 h of offline earnings.
`,
    files: [
      { path: "scripts/economy_sim.py", content: `#!/usr/bin/env python3
"""Simulate soft-currency balances for player segments over N days.

config.json:
{
  "days": 60,
  "segments": {
    "casual": {"share": 0.7, "sessions_per_day": 1.5, "minutes_per_session": 12},
    "core":   {"share": 0.3, "sessions_per_day": 3,   "minutes_per_session": 25}
  },
  "sources_per_minute": [{"name": "quests", "rate": 20, "growth_per_day": 0.02}],
  "daily_sources": [{"name": "daily_login", "amount": 100}],
  "sinks": [
    {"name": "upgrades", "type": "share_of_balance", "share": 0.35},
    {"name": "consumables", "type": "per_minute", "rate": 4}
  ],
  "milestones": [{"name": "Epic sword", "price": 15000, "buy": true}]
}
Milestones with "buy": true are purchased (and their price removed) on the first day the balance
covers them, in list order - use them for the key items whose "days to afford" you are designing.
Milestones without "buy" are only checked ("could the player afford it yet?").
Segment "share" values are used for a share-weighted blended summary.
Usage:
  python economy_sim.py config.json [--csv out.csv]
"""
import argparse
import csv
import json


def simulate(cfg: dict) -> tuple[list[dict], dict]:
    rows = []
    first_afford: dict = {}
    for seg_name, seg in cfg["segments"].items():
        balance = 0.0
        earned_total = spent_total = 0.0
        for day in range(1, cfg["days"] + 1):
            minutes = seg["sessions_per_day"] * seg["minutes_per_session"]
            earned = sum(
                s["rate"] * (1 + s.get("growth_per_day", 0.0)) ** (day - 1) * minutes
                for s in cfg.get("sources_per_minute", [])
            )
            earned += sum(s["amount"] for s in cfg.get("daily_sources", []))
            balance += earned

            spent = 0.0
            for m in cfg.get("milestones", []):
                key = (seg_name, m["name"])
                if m.get("buy") and key not in first_afford and balance >= m["price"]:
                    first_afford[key] = day
                    balance -= m["price"]
                    spent += m["price"]
                    break  # at most one big purchase per day, in list order

            for sink in cfg.get("sinks", []):
                if sink["type"] == "per_minute":
                    amount = min(balance, sink["rate"] * minutes)
                elif sink["type"] == "share_of_balance":
                    amount = balance * sink["share"]
                elif sink["type"] == "fixed_daily":
                    amount = min(balance, sink["amount"])
                else:
                    raise ValueError(f"unknown sink type {sink['type']}")
                balance -= amount
                spent += amount

            earned_total += earned
            spent_total += spent
            for m in cfg.get("milestones", []):
                key = (seg_name, m["name"])
                if not m.get("buy") and key not in first_afford and balance >= m["price"]:
                    first_afford[key] = day
            rows.append({
                "segment": seg_name,
                "day": day,
                "earned": round(earned),
                "spent": round(spent),
                "balance": round(balance),
                "sink_source_ratio_cum": round(spent_total / earned_total, 3) if earned_total else 0,
            })
    return rows, first_afford


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("config")
    ap.add_argument("--csv")
    args = ap.parse_args()
    cfg = json.load(open(args.config, encoding="utf-8"))
    rows, afford = simulate(cfg)

    for seg in cfg["segments"]:
        seg_rows = [r for r in rows if r["segment"] == seg]
        checkpoints = [r for r in seg_rows if r["day"] in (1, 7, 14, 30, cfg["days"])]
        print(f"\\n== {seg} ==")
        for r in checkpoints:
            print(f"day {r['day']:>3}: earned {r['earned']:>8}  spent {r['spent']:>8}  balance {r['balance']:>9}  cum sink/source {r['sink_source_ratio_cum']}")
        last_week = seg_rows[-7:]
        bought_recently = any(
            m.get("buy") and afford.get((seg, m["name"]), 0) > cfg["days"] - 7 for m in cfg.get("milestones", [])
        )
        if len(last_week) == 7 and not bought_recently and last_week[-1]["balance"] > 2 * max(1, last_week[0]["balance"]):
            print("  FLAG: balance more than doubled in the final week -> inflation risk, add scaling sinks")
        for m in cfg.get("milestones", []):
            day = afford.get((seg, m["name"]))
            print(f"  {m['name']} ({m['price']}): {'day ' + str(day) if day else 'not affordable in window'}")

    shares = {k: v.get("share", 0) for k, v in cfg["segments"].items()}
    if sum(shares.values()) > 0:
        total = sum(shares.values())
        last = {r["segment"]: r for r in rows if r["day"] == cfg["days"]}
        blended = sum(last[k]["balance"] * w for k, w in shares.items()) / total
        print(f"\\nShare-weighted average balance on day {cfg['days']}: {blended:,.0f}")
        lo, hi = min(last.values(), key=lambda r: r["balance"]), max(last.values(), key=lambda r: r["balance"])
        if lo["balance"] > 0 and hi["balance"] / lo["balance"] > 5:
            print(f"  FLAG: {hi['segment']} holds {hi['balance'] / lo['balance']:.1f}x the balance of {lo['segment']} - "
                  "prices tuned for one segment will be trivial or unreachable for the other")
        elif lo["balance"] <= 0 < hi["balance"]:
            print(f"  FLAG: {lo['segment']} ends with no currency while {hi['segment']} holds {hi['balance']:,.0f} - "
                  "prices tuned for one segment will be trivial or unreachable for the other")

    if args.csv:
        with open(args.csv, "w", newline="", encoding="utf-8") as fh:
            w = csv.DictWriter(fh, fieldnames=list(rows[0].keys()))
            w.writeheader()
            w.writerows(rows)
        print(f"\\nwrote {args.csv}")


if __name__ == "__main__":
    main()
` },
    ],
  },
  {
    slug: "game-playtesting-plan",
    title: "Playtesting Plan & Feedback Analyzer",
    category: "game-dev",
    tagline: "Run playtests that produce answers: research questions, scripts, observation sheets, surveys and prioritized fixes.",
    description: "Plans, runs and analyzes game playtests: research questions per milestone, tester recruitment and screeners, think-aloud session scripts, observation and telemetry sheets, post-play surveys, and synthesis of notes into severity-rated, prioritized issues. Covers in-person, remote, Steam Playtest and Discord-based tests. Use when the user asks to plan a playtest, write a playtest survey, analyze playtester feedback, set up a closed beta, or figure out why players quit their game.",
    tools: ["Steam Playtest", "Discord", "Google Forms", "OBS Studio", "Unity Analytics", "GameAnalytics"],
    tags: ["playtesting", "user research", "game ux", "feedback", "beta testing", "qa"],
    level: "beginner",
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: ["Playtest plan with research questions and success criteria", "Moderator script and observation sheet", "Post-play survey with validated question formats", "Issue log with severity and frequency", "Prioritized fix list and retest plan", "Issue log scored by testers affected and severity, from coded observations (script)"],
    examplePrompts: ["Plan a playtest for my roguelike demo before Steam Next Fest", "Write a post-playtest survey for my puzzle game", "Here are notes from 12 playtesters, tell me what to fix first"],
    publishedAt: "2026-10-20",
    body: `# Playtesting Plan & Feedback Analyzer

Playtests fail when they ask "Did you like it?" and get polite noise. This skill frames specific research questions, observes behaviour before collecting opinions, and turns raw notes into a prioritized fix list. Rule of thumb: watch what players do, listen to what they feel, be skeptical of the solutions they propose.

## When to use
- Before milestones (prototype, vertical slice, demo, Early Access, launch)
- Planning remote tests via Steam Playtest, Discord or itch.io keys
- Analyzing feedback notes, surveys, recordings and telemetry

## Inputs to gather
1. Build stage and what changed since the last test.
2. Top 3 questions the team needs answered (e.g., "Do players understand the parry mechanic without text?", "Where do they quit in the first 15 minutes?").
3. Target player profile (genre experience, platform, input device).
4. Format and resources: in-person/remote, moderated/unmoderated, number of testers, recording tools, telemetry available.

## Workflow
1. **Research questions → methods**:
   | Question type | Method |
   |---|---|
   | Usability/understanding ("do they get it?") | Moderated think-aloud, 5–8 testers per round |
   | Difficulty, drop-off, pacing | Telemetry (deaths, time per level, quit points) + observation |
   | Appeal, feel, emotions | Post-play survey with scales + interviews |
   | Bugs/performance on varied hardware | Larger unmoderated tests (Steam Playtest) with crash/FPS logging |
   Small, frequent rounds beat one big test: fix, then test again.
2. **Recruitment**: screener questions (genres played in last 6 months, platform, hours/week, prior exposure to the game). Avoid friends/family for appeal questions (biased), fine for early usability. For remote, use a Steam Playtest app or keys with NDA if needed.
3. **Session script** (moderated, 45–60 min):
   - Intro (2 min): "We're testing the game, not you. Please think aloud. I can't help much — I want to see what happens naturally."
   - Play (30–40 min) with minimal intervention; prompts only: "What are you thinking?", "What do you expect this does?"
   - Rescue rule: intervene only if stuck > ~3 minutes on something outside the research questions.
   - Post-play interview (10 min): open questions first, then specific ones.
4. **Observation sheet**: timestamp, location/level, behaviour observed, quote, emotion (confused, frustrated, delighted, bored), severity guess. Record sessions (OBS with webcam/mic with consent).
5. **Telemetry events** to log (if possible): session start/end, level start/complete/fail with time, death position and cause, tutorial step completion, settings changes, quit point, FPS samples.
6. **Survey** (after play, before discussion, 5–10 min):
   - Overall: "How likely are you to keep playing?" (1–5) and "What was the most frustrating moment?" (open)
   - Specific: Likert agreement on statements tied to research questions ("I understood how to parry", 1–5 strongly disagree → strongly agree)
   - One "magic wand" question: "If you could change one thing, what would it be?" (treat answers as symptoms)
   - Demographics last. Keep scales consistent; avoid double-barreled and leading questions.
7. **Analysis**:
   - Code every observation into issues: fill the \`issue\` column of \`templates/observation-sheet.csv\` with a short label per underlying problem (same label = same problem; \`positive:<what>\` for things that worked). Then run \`python scripts/issue_log.py observations.csv --testers 8 --survey survey.csv\` — it counts testers affected (not mentions), takes the worst severity, scores priority, puts S1 blockers first, attaches quotes/clips as evidence, and prints Likert answers as counts per value.
   - Severity: S1 blocker (can't progress/crash), S2 major (big frustration, misunderstanding of core mechanic), S3 minor (annoyance), S4 polish/suggestion.
   - Priority = severity × frequency × relevance to research questions; positives also logged (protect what works).
   - Separate problems from proposed solutions: translate "add a map" into the underlying problem ("players lose orientation in level 2").
   - Quantitative survey results: report counts/distributions, not just averages; with small samples (< 10) avoid percentages that imply precision.
8. **Report & retest plan**: top issues with evidence (quotes, clips timestamps), proposed fixes, owner, and what to verify next round.

## Expert techniques
- **First-hour funnel**: instrument (or time by hand) each onboarding step — start, first kill, first upgrade, first death, first checkpoint — and report how many testers reached each step and the median time to it. The first step where testers drop or stall is your top retest target.
- **Expectation probes**: before a new mechanic is used for the first time, ask "What do you think this will do?" and log the answer; mismatches between expectation and outcome predict confusion better than post-hoc ratings.
- **Kill your darlings test**: if fewer than half the testers notice a feature the team considers central (without prompting), treat it as a discoverability issue, not a content issue.
- **Retest the fix, not the build**: each new round must include the specific situations where the top issues occurred, with fresh testers.

## Output format
1. Test plan: goals, research questions, method, participants, schedule, materials
2. Screener and consent/NDA checklist
3. Moderator script
4. Observation sheet (\`templates/observation-sheet.csv\`) and survey (\`templates/survey.md\`)
5. Survey questions
6. After the test: issue log (issue, evidence, testers affected n/N, severity, priority, proposed fix), positives, retest plan

## Quality checklist
- [ ] Each research question has a method and success criterion
- [ ] Script avoids leading questions and over-helping
- [ ] Observations recorded before opinions
- [ ] Issues counted by number of testers, not mentions
- [ ] Problems separated from player-proposed solutions

## Pitfalls to avoid
- Asking testers what they think of a mechanic before watching them use it.
- Explaining controls verbally (masks onboarding problems).
- Testing with the same people every round (they learn the game).
- Over-reacting to one loud tester.

## Example
Input: "Vertical slice of our soulslike, 6 testers next week, in person. Main worry: do players learn parry without text? Also where do they quit in the first 20 minutes?"

Expected output (beginning):
> | Research question | Method | Success criterion |
> |---|---|---|
> | RQ1 Do players discover and use parry without text prompts? | Moderated think-aloud, observation + expectation probe at the first shielded enemy | ≥ 4/6 testers perform a deliberate parry before the first boss |
> | RQ2 Where do players stall or quit in the first 20 minutes? | Timestamped observation of first-hour steps + death log | Report median time per step; any step where 3+/6 stall > 3 min is a finding |
>
> **Moderator script (excerpt):** "We are testing the game, not you. Please think aloud… I won't be able to help much." At the first shielded enemy: "What do you think will happen if you press the block button just as he swings?" (log the answer, do not confirm).
`,
    files: [
      { path: "templates/observation-sheet.csv", content: `tester_id,timestamp,level_or_area,research_question,behaviour_observed,quote,emotion,severity_guess,issue,clip_link
T01,00:04:12,Tutorial cave,RQ1 parry understanding,Pressed block instead of parry 4 times,"""why does he keep hitting me""",frustrated,S2,parry-vs-block-confusion,
` },
      { path: "templates/survey.md", content: `# Post-play survey

1. How likely are you to keep playing this game? (1 Not at all – 5 Extremely)
2. What was the most fun moment? (open)
3. What was the most frustrating moment? (open)
4. Rate your agreement (1 Strongly disagree – 5 Strongly agree):
   - I always knew what I was supposed to do next.
   - I understood how [mechanic] works.
   - The difficulty felt fair.
   - The controls felt responsive.
5. If you could change one thing, what would it be? (open)
6. Which games does this remind you of? (open)
7. Genres you play most / hours per week / platform (demographics)
` },
      { path: "scripts/issue_log.py", content: `#!/usr/bin/env python3
"""Turn coded playtest observations into a prioritized issue log (and summarize Likert survey items).

Usage:
    python issue_log.py observations.csv [--testers 8] [--out issue_log.csv] [--survey survey.csv]

observations.csv: templates/observation-sheet.csv, with the \`issue\` column filled by the analyst
(one short kebab-case label per observation; the same label for the same underlying problem).
Use the label "positive:<what>" for things that worked, so they are protected in the next build.

Priority = severity weight (S1=8, S2=4, S3=2, S4=1, worst severity observed) x share of testers affected
           x 1.5 if the issue touches a research question.
S1 blockers are always listed first regardless of score.
Issues are counted by TESTERS affected, not by number of observations (one loud tester cannot dominate).

survey.csv (optional): one row per tester, Likert columns named like "Q1 I understood how to parry"
with values 1-5. Prints counts per answer instead of only means (small samples).
"""
import argparse
import csv
from collections import defaultdict

SEV = {"S1": 8, "S2": 4, "S3": 2, "S4": 1}


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("observations")
    ap.add_argument("--testers", type=int, help="number of testers in the round (default: distinct tester_ids)")
    ap.add_argument("--out", default="issue_log.csv")
    ap.add_argument("--survey")
    args = ap.parse_args()

    rows = list(csv.DictReader(open(args.observations, newline="", encoding="utf-8-sig")))
    uncoded = [r for r in rows if not (r.get("issue") or "").strip()]
    testers_all = {r["tester_id"] for r in rows if r.get("tester_id")}
    n_testers = args.testers or len(testers_all) or 1

    issues = defaultdict(lambda: {"testers": set(), "sev": [], "rq": set(), "quotes": [], "where": set(), "clips": []})
    for r in rows:
        label = (r.get("issue") or "").strip()
        if not label:
            continue
        it = issues[label]
        it["testers"].add(r.get("tester_id", "?"))
        if r.get("severity_guess", "").strip().upper() in SEV:
            it["sev"].append(r["severity_guess"].strip().upper())
        if r.get("research_question", "").strip():
            it["rq"].add(r["research_question"].strip())
        if r.get("quote", "").strip():
            it["quotes"].append(f'{r.get("tester_id")}: {r["quote"].strip()}')
        if r.get("level_or_area", "").strip():
            it["where"].add(r["level_or_area"].strip())
        if r.get("clip_link", "").strip():
            it["clips"].append(r["clip_link"].strip())

    out = []
    for label, it in issues.items():
        positive = label.lower().startswith("positive")
        worst = min(it["sev"], key=lambda s: int(s[1])) if it["sev"] else "S3"
        share = len(it["testers"]) / n_testers
        prio = 0.0 if positive else SEV[worst] * share * (1.5 if it["rq"] else 1.0)
        out.append({
            "issue": label,
            "testers_affected": f"{len(it['testers'])}/{n_testers}",
            "worst_severity": "-" if positive else worst,
            "priority": round(prio, 2),
            "research_questions": "; ".join(sorted(it["rq"])),
            "where": "; ".join(sorted(it["where"])),
            "evidence_quotes": " | ".join(it["quotes"][:3]),
            "clips": " ".join(it["clips"][:3]),
        })
    # S1 blockers (crash, cannot progress) always go first, whatever their frequency.
    out.sort(key=lambda r: (r["worst_severity"] != "S1", -r["priority"], r["issue"]))
    with open(args.out, "w", newline="", encoding="utf-8") as fh:
        w = csv.DictWriter(fh, fieldnames=list(out[0].keys()) if out else ["issue"])
        w.writeheader()
        w.writerows(out)

    print(f"{len(rows)} observations, {n_testers} testers, {len(issues)} issues ({len(uncoded)} observations not coded yet)")
    for r in out:
        tag = "KEEP" if r["worst_severity"] == "-" else r["worst_severity"]
        print(f"  [{tag:>4}] p={r['priority']:<5} {r['testers_affected']:>5}  {r['issue']}  ({r['where']})")
    if n_testers < 10:
        print("Small sample: report counts (3/6 testers), not percentages.")
    print(f"-> {args.out}")

    if args.survey:
        srows = list(csv.DictReader(open(args.survey, newline="", encoding="utf-8-sig")))
        print("\\nSurvey (count of each answer 1..5):")
        for col in srows[0].keys():
            vals = [v.strip() for v in (r[col] for r in srows) if v and v.strip() in {"1", "2", "3", "4", "5"}]
            if not vals:
                continue
            counts = [vals.count(str(k)) for k in range(1, 6)]
            agree = counts[3] + counts[4]
            print(f"  {col[:60]:<60} {counts}  agree(4-5): {agree}/{len(vals)}")


if __name__ == "__main__":
    main()
` },
    ],
  },
  {
    slug: "steam-store-page-optimizer",
    title: "Steam Store Page & Wishlist Optimizer",
    category: "game-dev",
    tagline: "Turn your Steam page into a wishlist machine: capsule art brief, short description, tags, trailer and launch timeline.",
    description: "Optimizes Steam store pages and launch plans for indie games: capsule art brief at current Steam asset sizes, short and long descriptions, tag strategy, screenshot order, trailer structure, Coming Soon timing, Next Fest and demo strategy, wishlist conversion tactics and a launch timeline. Use when the user asks to improve a Steam page, write a Steam description, choose Steam tags, plan a trailer, get more wishlists, prepare for Steam Next Fest or plan a Steam launch.",
    tools: ["Steamworks", "Steam Next Fest", "OBS Studio", "Photoshop", "SteamDB"],
    tags: ["steam", "game marketing", "wishlists", "indie games", "store page", "launch"],
    level: "intermediate",
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: ["Rewritten short and long descriptions", "Capsule art brief with exact asset sizes", "Tag strategy (20 tags ranked)", "Trailer storyboard (first 5 seconds focused)", "Launch timeline with Next Fest and demo plan", "Store-page audit worksheet with funnel diagnosis and five-second test"],
    examplePrompts: ["Review my Steam page and rewrite the short description for my farming roguelike", "Which Steam tags should I use for a cozy deckbuilder about cats?", "Plan my Steam launch: Coming Soon page, demo, Next Fest, release"],
    publishedAt: "2026-11-03",
    body: `# Steam Store Page & Wishlist Optimizer

On Steam, the store page is the funnel: capsule image earns the click, the first trailer seconds and screenshots earn the wishlist, and wishlists drive launch visibility. This skill optimizes each element and builds a realistic launch timeline. It never promises specific wishlist or sales numbers.

## When to use
- Creating or reviewing a Steam store page (Coming Soon or live)
- Writing descriptions, choosing tags, briefing capsule art and trailers
- Planning demo, Steam Next Fest and launch timing

## Inputs to gather
1. Game: genre, hook, platforms, price, release window, demo status.
2. Current page link or text, capsule art, screenshots, trailer.
3. Current stats (Steamworks): impressions, page visits, click-through rate, wishlist adds, wishlist conversion; traffic sources.
4. Comparable successful titles (3–5) and target audience.
5. Marketing resources (budget, channels, press/creator contacts, Discord).

## Element-by-element workflow
1. **Hook & genre clarity**: in one line: genre + twist + player fantasy. Steam shoppers decide in seconds; the genre must be obvious from capsule + first screenshot.
2. **Capsule art brief** (verify sizes in Steamworks documentation — Valve updated several asset sizes in 2024):
   - Header capsule 920 × 430, Small capsule 462 × 174, Main capsule 1232 × 706, Vertical capsule 748 × 896, Library capsule 600 × 900, Library hero 3840 × 1240, Library logo (transparent PNG), Page background 1438 × 810 (optional).
   - Rules: logo legible at small capsule size; communicate genre and tone; key character/action; high contrast; no review quotes, discounts or "new" text on capsules (Valve rules restrict extra text on capsules).
3. **Short description** (max 300 characters): hook sentence with genre and fantasy, then the main loop and 1–2 differentiators. Avoid generic claims ("unique", "immersive").
4. **Long description ("About This Game")**: lead with an animated GIF/WebM or image banner, then 3–5 feature sections each with a bold headline (benefit) + 1–2 short lines + visual. Scannable; end with content scope (e.g., number of levels/hours) if strong. Add accessibility and Steam Deck info.
5. **Tags**: up to 20 user-defined tags on your page; the first (most heavily weighted) ones should be the most specific accurate genre/subgenre tags, then mechanics, then mood/theme. Study comparable titles' tags (SteamDB shows them). Avoid inaccurate tags — they bring wrong traffic and lower conversion.
6. **Screenshots**: at least 5 required; first 4 appear prominently — show actual gameplay (not menus or concept art), varied situations, UI visible enough to show genre; 1920 × 1080 recommended.
7. **Trailer**: first 5 seconds show gameplay (no logos/studio intros first); 60–90 seconds; structure: hook gameplay → core loop → variety/progression → unique features → wishlist call-to-action with release window. Autoplays muted on the page — must work without sound; consider captions.
8. **Coming Soon page early**: Valve requires the page to be public as "Coming Soon" for at least two weeks before release; most indie teams benefit from much longer (months) to collect wishlists. Confirm current Steamworks requirements.
9. **Demo & Next Fest**: a polished, focused demo (often 20–40 minutes) before a Steam Next Fest is a common wishlist driver; each product can participate in only one Next Fest (confirm current rules); launch the demo a bit before the fest to collect reviews/feedback; plan a livestream and Discord presence.
10. **Launch timeline**: announce + page live → trailer/updates every few weeks → creator outreach → festivals (Next Fest, themed fests) → launch with launch discount (if any) and release-day trailer → post-launch updates and seasonal sales eligibility (check Steam discounting rules on cooldowns).
11. **Metrics**: track page visit → wishlist conversion and capsule CTR (impressions → visits) in Steamworks. Low CTR → capsule/genre clarity problem. Good CTR but low wishlist conversion → trailer/screenshots/description problem.

## Diagnosis rules
- **CTR low (impressions → visits)**: the capsule, title and tags are failing on the shelf. Fix in this order: genre readability of the small capsule, logo legibility at 462×174, tag accuracy (wrong tags send impressions to people who will never click).
- **Visit → wishlist low**: the page fails after the click. Check the first 5 seconds of the trailer, the first 4 screenshots and the short description against the five-second test (\`templates/store-page-audit.md\`, section 2).
- **Both fine, few impressions**: a visibility problem, not a page problem — the plan needs events (Next Fest, themed fests), creator coverage, updates and external traffic (tracked with Steamworks UTM links).
- **Wishlists without conversion at launch**: often a price/expectation mismatch or a long gap since the last contact; plan launch-week communication to wishlisters (release emails are sent by Steam to wishlisters automatically when you launch or discount).

## Output format
1. Diagnosis (CTR vs conversion analysis if data available), working from \`templates/store-page-audit.md\`
2. Hook line + short description (with character count) + 2 alternatives
3. Long description draft with section headings and suggested visuals
4. Capsule art brief per asset size
5. Tag list (20, ordered) with rationale
6. Screenshot order plan
7. Trailer storyboard (shot list with timestamps)
8. Launch timeline table (date/week, action, owner)

## Quality checklist
- [ ] Genre clear from capsule and first screenshot
- [ ] Short description ≤ 300 characters
- [ ] Trailer shows gameplay in the first 5 seconds
- [ ] Tags accurate and ordered specific → general
- [ ] Asset sizes match current Steamworks specs (flagged to verify)
- [ ] No invented performance promises

## Pitfalls to avoid
- Cinematic trailers without gameplay.
- Generic fantasy/pixel-art capsules that don't signal genre.
- Launching with a tiny wishlist count and no visibility plan.
- Using Next Fest before the demo is polished.

## Example
Input: "Cozy farming + monster-taming game, Coming Soon page live 3 months, 1,900 wishlists. Last 28 days: 410k impressions, 3,100 visits, 260 wishlist adds. Next Fest in October."

Expected output (beginning):
> **Diagnosis:** impression → visit CTR is 0.76% (3,100 ÷ 410,000) and visit → wishlist is 8.4% (260 ÷ 3,100). Compare both with your own earlier months; the CTR is the weaker link here — shoppers see the capsule but don't click. Current small capsule shows only a monster battle scene with no crops or farm in frame — run the five-second test (template section 2); if people answer "monster battler", the capsule is selling the wrong half of the game.
>
> **Hook:** "Grow a farm with the monsters you befriend — they plant, water and harvest beside you."
> **Short description (≤ 300 chars, count shown):** …
>
> | # | Tag | Why |
> |---|---|---|
> | 1 | Farming Sim | Primary genre — most specific accurate tag |
> | 2 | Creature Collector | The twist |
> | 3 | Cozy | Mood, used by most comparable titles |
`,
    files: [
      { path: "templates/store-page-audit.md", content: `# Steam store page audit — [Game] · [date]
Asset sizes and rules to re-check in current Steamworks documentation before export.

## 1. Funnel (Steamworks → Marketing & Visibility / UTM analytics, last 28 days)
| Metric | Value | Read |
|---|---|---|
| Impressions | | |
| Page visits | | |
| Impression → visit CTR | | Low → capsule / genre clarity / tags |
| Wishlist adds | | |
| Visit → wishlist rate | | Low with good CTR → trailer, screenshots, description |
| Top traffic sources | | |
Compare against your own previous periods; avoid quoting "industry averages" as facts.

## 2. Five-second test (ask 3 people who don't know the game)
Show the small capsule + first screenshot for 5 seconds. Ask: genre? what do you do? mood? price guess?
| Person | Genre guess | Verb guess | Mood | Matches intent? |
|---|---|---|---|---|

## 3. Hook and short description
- Hook line (genre + twist + fantasy):
- Short description (≤ 300 chars) — count: ___
- Alternatives (2):

## 4. Capsules
| Asset | Size | Logo legible at small size? | Genre readable? | Text-free (except logo)? | Status |
|---|---|---|---|---|---|
| Header capsule | 920×430 | | | | |
| Small capsule | 462×174 | | | | |
| Main capsule | 1232×706 | | | | |
| Vertical capsule | 748×896 | | | | |
| Library capsule | 600×900 | | | | |
| Library hero | 3840×1240 | — | | | |
| Library logo | transparent PNG | | — | — | |

## 5. Tags (ordered: most specific accurate genre first)
| # | Tag | Type (subgenre / mechanic / mood / theme) | Used by comparable titles? |
|---|---|---|---|

## 6. Screenshots (first 4 matter most)
| # | Shows | Gameplay? | UI visible? | Distinct from others? |
|---|---|---|---|---|

## 7. Trailer storyboard (60–90 s, works muted)
| Time | Shot | Purpose | Text overlay |
|---|---|---|---|
| 0:00–0:05 | Strongest gameplay moment | Hook | none |
| | Core loop | | |
| | Variety / progression | | |
| | Unique feature | | |
| last 5 s | Logo + "Wishlist now" + release window | CTA | |

## 8. Launch timeline
| Week | Action | Owner | Done |
|---|---|---|---|
` },
    ],
  },
  {
    slug: "branching-dialogue-narrative-designer",
    title: "Branching Dialogue & Narrative Designer",
    category: "game-dev",
    tagline: "Write branching dialogue with real choices, tracked state and clean structure — exported to Ink or Yarn Spinner.",
    description: "Designs and writes interactive narrative for games: story structure for branching games, character voice sheets, dialogue trees with meaningful choices, state and variable tracking, branch-and-bottleneck structures to control scope, barks and ambient lines, and production-ready scripts in Ink or Yarn Spinner syntax with localization-friendly conventions. Use when the user asks for game dialogue, a dialogue tree, branching story, quest writing, NPC conversations, Ink or Yarn scripts, or a visual novel script.",
    tools: ["Ink", "Inky", "Yarn Spinner", "Twine", "articy:draft"],
    tags: ["narrative design", "dialogue", "branching story", "ink", "yarn spinner", "quest design"],
    level: "intermediate",
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: ["Narrative structure map with branch and bottleneck points", "Character voice sheets", "Dialogue scripts in Ink or Yarn Spinner syntax", "Variable and flag tracking table", "Branch count and word count scope estimate", "Lint report for Ink/Yarn scripts: broken diverts, undeclared variables, unreachable nodes (script)"],
    examplePrompts: ["Write an Ink dialogue for a tavern keeper who knows a secret, with trust tracking", "Design a branching quest about a stolen relic with 3 endings", "Convert this dialogue into Yarn Spinner for my Unity game"],
    publishedAt: "2026-12-08",
    body: `# Branching Dialogue & Narrative Designer

Write interactive dialogue that gives players real agency without exploding scope. Branching content multiplies quickly; this skill uses deliberate structures (branch and bottleneck, state tracking, reactive lines) so choices feel meaningful while content stays producible, and outputs scripts ready for Ink or Yarn Spinner.

## When to use
- NPC conversations, quests, companions, cutscene choices
- Visual novels and narrative-driven games
- Converting prose or screenplay-style dialogue into engine-ready scripts

## Inputs to gather
1. Game genre, tone, perspective (voiced/unvoiced protagonist), how choices are presented (wheel, list, timed).
2. Characters involved, their goals, secrets, relationships to the player.
3. What choices should affect: relationships, quest outcomes, endings, gameplay resources.
4. Target tool (Ink, Yarn Spinner, Twine, articy:draft, custom JSON) and engine.
5. Scope limits: word budget, voice-over (each line costs recording), localization languages.

## Workflow
1. **Structure choice**:
   - Branch and bottleneck (default): choices diverge then reconverge at key story beats; consequences carried as state.
   - Hub-and-spoke conversations: topics the player can ask about in any order, returning to a hub.
   - Gated/stateful: options appear based on variables (skills, items, trust).
   - Full branching only for short, high-impact moments (endings).
   Estimate scope: count unique lines per path; warn if total exceeds budget.
2. **Character voice sheets**: for each speaker: want, fear, secret, speech patterns (sentence length, vocabulary, verbal tics), what they never say, example lines in 3 moods.
3. **Choice design rules**:
   - Each choice must differ in intent (e.g., empathize / pressure / deceive / leave), not just wording.
   - Choice text should predict the outcome tone; avoid "gotcha" lines where the protagonist says something very different from the option.
   - Acknowledge choices: reflect them immediately (reaction line) and later (callback line referencing the variable).
   - Avoid false choices unless used deliberately for characterization (and then keep them rare).
   - Show consequences: relationship change cues, quest log updates.
4. **State tracking**: define variables up front: booleans (met_innkeeper), integers (trust), enums via strings or lists. Name in snake_case; document in a table with default, range, where set, where read.
5. **Write the scene**: entry conditions → opening line establishing goal and tone → options → branches → bottleneck → exit conditions (variables set, events triggered).
6. **Barks**: short contextual lines for combat/exploration with variety pools (3–5 variants per trigger) and cooldowns to prevent repetition.
7. **Export**:
   - **Ink**: knots (\`=== knot ===\`), stitches (\`= stitch\`), choices (\`*\` once-only, \`+\` sticky), diverts (\`->\`), variables (\`VAR trust = 0\`, \`~ trust += 1\`), conditionals (\`{trust >= 2: ...}\`), tags for metadata (\`# speaker: Mara\`). See \`templates/tavern_secret.ink\`.
   - **Yarn Spinner 2**: nodes with \`title:\` header and \`---\` / \`===\` delimiters; lines as \`Mara: text\`; options with \`->\`; commands \`<<set $trust to $trust + 1>>\`, \`<<if $trust >= 2>>\`, \`<<jump NodeName>>\`. See \`templates/tavern_secret.yarn\`.
8. **Localization-friendly**: no string concatenation of sentence fragments; keep variables in full sentences; avoid puns that cannot translate without notes; add context comments for translators; Yarn Spinner can generate line IDs (\`#line:\` tags) for string tables.
9. **QA**: run \`python scripts/dialogue_lint.py scene.ink\` (or \`.yarn\`) first — it flags diverts/jumps to unknown targets, variables used but never declared (usually typos such as \`trsut\`), declared-but-unused variables, unreachable knots/nodes, knots that run out of content, unbalanced \`<<if>>\` blocks, and prints words per knot/node for the scope estimate. Then compile in Inky/inklecate or the Yarn Spinner compiler (the lint is a pre-check, not a compiler), walk every path, and read aloud for voice consistency. The bundled templates lint clean, and \`tavern_secret.ink\` compiles with the official ink compiler with all 8 paths reaching END.

## Expert techniques
- **Scope math before writing**: unique lines ≈ Σ over branch points of (options × lines per branch) + bottleneck lines. With branch-and-bottleneck, every extra option at a branch point costs one branch of lines, while nesting a second branch inside each option multiplies it — keep nesting to one level and carry differences as state.
- **Callback budget**: plan at least one later callback for every choice the player will remember (a line that reads the variable two scenes later). Choices with no later echo feel fake even when they change state.
- **Read-count conditions instead of flags** (Ink): \`{probe > 1: "Back again?"}\` (knot \`probe\` visited more than once) reacts to revisits without new variables.
- **Option text as intent + tone tag**: write options as short intents ("Lie about the priest") and let the spoken line be longer; label tone consistently (e.g., [Empathize] / [Pressure] / [Deceive]) if the UI shows it.
- **Barks**: track last-played time per line and per pool; a pool of 4 variants with a 30-second cooldown repeats far less noticeably than a pool of 8 without one.

## Output format
1. Scene/quest overview: purpose, characters, choices and consequences summary
2. Structure map (indented tree or table of nodes with conditions)
3. Variables table
4. Script in the requested syntax
5. Scope estimate: lines and words per path, total unique words
6. QA checklist results

## Quality checklist
- [ ] Every choice has a distinct intent and visible consequence
- [ ] Every variable documented, initialized and used
- [ ] All paths terminate cleanly
- [ ] Each character's voice consistent with their sheet
- [ ] Syntax valid for the chosen tool (test in Inky / Yarn Spinner's Try Yarn Spinner or editor preview)

## Pitfalls to avoid
- Exposition dumps: let players pull information through topics.
- Choices that all lead to the same line immediately (players notice).
- Combinatorial explosion from nesting branches without bottlenecks.
- Hardcoding the player's gender/name into fragments that break localization.

## Example
Input: "Ink, unvoiced RPG. The player confronts a smuggler who stole medicine; outcomes: fight, buy it back, or convince him to share it with the village. Track trust with the village elder."

Expected output (beginning):
> **Structure:** branch and bottleneck — 3 approaches converge on \`=== resolution ===\`, consequences carried in \`medicine_owner\` (string) and \`elder_trust\` (int).
>
> | Variable | Type | Default | Set in | Read in |
> |---|---|---|---|---|
> | \`elder_trust\` | int | 0 | confrontation, resolution | village_return |
> | \`medicine_owner\` | string | "smuggler" | resolution | village_return, ending |
> | \`paid_smuggler\` | bool | false | buy_back | ending (callback) |
>
> \`\`\`
> === confrontation ===
> # speaker: Varn
> "You walked a long way to stare at a crate."
> * [Demand the medicine back] -> pressure
> * [Offer coin] -> buy_back
> * {elder_trust >= 2} [Tell him whose children are sick] -> appeal
> \`\`\`
`,
    files: [
      { path: "templates/tavern_secret.ink", content: `// Tavern keeper Mara knows where the stolen relic went.
// Variables
VAR trust = 0
VAR paid_bribe = false
VAR knows_relic_location = false

-> tavern

=== tavern ===
# speaker: Mara
Mara wipes the same clean mug for the third time. "Rooms are full. Drinks aren't. What'll it be?"
* [Ask about the relic directly]
    "I'm looking for the relic stolen from the chapel."
    "Never heard of it." Her eyes flick to the back door.
    ~ trust -= 1
    -> probe
* [Order a drink and make small talk]
    "Whatever's local. Busy night?"
    "Busy enough. Strangers asking questions are bad for business." She pours anyway.
    ~ trust += 1
    -> probe
* [Leave]
    -> leave

=== probe ===
+ {trust >= 1} [Mention the chapel priest is your friend]
    "Father Aldric sent me. He's sick with worry."
    Mara sets the mug down. "Aldric baptized my boy." A pause. "Ask your question."
    ~ trust += 1
    -> reveal
* [Slide a few coins across the bar]
    ~ paid_bribe = true
    She pockets them without looking. "Coin buys drinks. Sometimes it buys memory."
    -> reveal
* [Threaten to call the guard]
    "The guard drinks free here, friend." Her voice goes flat.
    ~ trust -= 2
    -> leave
+ [Leave]
    -> leave

=== reveal ===
{
    - trust >= 2:
        "Two men. River smugglers. They took the north road an hour before dawn. Bring it back to Aldric, not the guard."
        ~ knows_relic_location = true
    - paid_bribe:
        "Somebody went north. That's all coin gets you."
        ~ knows_relic_location = true
    - else:
        "I've told you what I know. Which is nothing."
}
-> leave

=== leave ===
{ knows_relic_location:
    You step into the night. The north road waits.
- else:
    You leave with nothing but the smell of spilled ale.
}
-> END
` },
      { path: "templates/tavern_secret.yarn", content: `title: Tavern
---
<<declare $trust = 0>>
<<declare $paid_bribe = false>>
<<declare $knows_relic_location = false>>
Mara: Rooms are full. Drinks aren't. What'll it be?
-> Ask about the relic directly
    Player: I'm looking for the relic stolen from the chapel.
    Mara: Never heard of it.
    <<set $trust to $trust - 1>>
    <<jump Probe>>
-> Order a drink and make small talk
    Player: Whatever's local. Busy night?
    Mara: Busy enough. Strangers asking questions are bad for business.
    <<set $trust to $trust + 1>>
    <<jump Probe>>
-> Leave
    <<jump Leave>>
===

title: Probe
---
-> Mention the chapel priest is your friend <<if $trust >= 1>>
    Player: Father Aldric sent me. He's sick with worry.
    Mara: Aldric baptized my boy. Ask your question.
    <<set $trust to $trust + 1>>
    <<jump Reveal>>
-> Slide a few coins across the bar
    <<set $paid_bribe to true>>
    Mara: Coin buys drinks. Sometimes it buys memory.
    <<jump Reveal>>
-> Threaten to call the guard
    Mara: The guard drinks free here, friend.
    <<set $trust to $trust - 2>>
    <<jump Leave>>
-> Leave
    <<jump Leave>>
===

title: Reveal
---
<<if $trust >= 2>>
    Mara: Two men. River smugglers. They took the north road before dawn. Bring it back to Aldric, not the guard.
    <<set $knows_relic_location to true>>
<<elseif $paid_bribe>>
    Mara: Somebody went north. That's all coin gets you.
    <<set $knows_relic_location to true>>
<<else>>
    Mara: I've told you what I know. Which is nothing.
<<endif>>
<<jump Leave>>
===

title: Leave
---
<<if $knows_relic_location>>
    You step into the night. The north road waits.
<<else>>
    You leave with nothing but the smell of spilled ale.
<<endif>>
===
` },
      { path: "scripts/dialogue_lint.py", content: `#!/usr/bin/env python3
"""Structural lint for Ink (.ink) and Yarn Spinner 2 (.yarn) dialogue files, plus a word count per node.

Usage:
    python dialogue_lint.py scene.ink [more files...]
    python dialogue_lint.py scene.yarn

This is a fast pre-check, not a compiler: always confirm in Inky / inklecate or the Yarn Spinner
editor/compiler. It catches the problems that most often break branching scripts:
  Ink : diverts to unknown knots/stitches/labels, variables used but never declared (VAR/CONST/temp),
        declared variables never used, knots nothing diverts to (unreachable), knots with no divert,
        END or DONE (content would run out), no -> END / -> DONE anywhere
  Yarn: <<jump>> targets that are not node titles, duplicate titles, $variables set/read without
        <<declare>>, declared but unused variables, nodes nobody jumps to (other than the first),
        unclosed <<if>> blocks, nodes without === terminator
Word counts help estimate voice-over and localization cost.
"""
import re
import sys
from collections import Counter, defaultdict

INK_KNOT = re.compile(r"^\\s*={2,}\\s*(?:function\\s+)?(\\w+)(?:\\s*\\([^)]*\\))?\\s*=*\\s*$")
INK_STITCH = re.compile(r"^\\s*=\\s*(\\w+)\\s*$")
INK_DIVERT = re.compile(r"->\\s*([\\w.]+)")
INK_LABEL = re.compile(r"^\\s*[*+\\-]+\\s*\\((\\w+)\\)")
INK_DECL = re.compile(r"^\\s*(?:VAR|CONST)\\s+(\\w+)\\s*=")
INK_TEMP = re.compile(r"~\\s*temp\\s+(\\w+)\\s*=")
INK_IDENT = re.compile(r"\\b([A-Za-z_]\\w*)\\b")
INK_KEYWORDS = {"true", "false", "not", "and", "or", "mod", "temp", "return", "else", "END", "DONE",
                "VAR", "CONST", "LIST", "INCLUDE", "EXTERNAL", "function", "RANDOM", "CHOICE_COUNT",
                "TURNS", "TURNS_SINCE", "SEED_RANDOM", "INT", "FLOOR", "FLOAT", "POW", "LIST_COUNT",
                "LIST_MIN", "LIST_MAX", "LIST_ALL", "LIST_RANDOM", "LIST_VALUE", "LIST_RANGE", "LIST_INVERT",
                "has", "hasnt", "READ_COUNT"}


def words_of(line: str) -> int:
    line = re.sub(r"\\{[^}]*\\}|#.*$|->\\s*[\\w.]+|\\[|\\]|<<[^>]*>>", " ", line)
    return len(re.findall(r"[A-Za-z']+", line))


def lint_ink(path: str, text: str) -> list[str]:
    msgs, knots, stitches, labels = [], [], defaultdict(set), set()
    declared, used = set(), set()
    diverts = []  # (line_no, target, current_knot)
    knot_has_exit = defaultdict(bool)
    knot_words = Counter()
    current = "(top)"
    functions = set()
    for no, raw in enumerate(text.splitlines(), 1):
        line = re.sub(r"//.*$", "", raw)
        m = INK_KNOT.match(line)
        if m:
            current = m.group(1)
            knots.append(current)
            if "function" in line:
                functions.add(current)
            continue
        m = INK_STITCH.match(line)
        if m and not line.strip().startswith("=="):
            stitches[current].add(m.group(1))
            continue
        for m in INK_LABEL.finditer(line):
            labels.add(m.group(1))
        m = INK_DECL.match(line)
        if m:
            declared.add(m.group(1))
            continue
        for m in INK_TEMP.finditer(line):
            declared.add(m.group(1))
        for m in INK_DIVERT.finditer(line):
            diverts.append((no, m.group(1), current))
            knot_has_exit[current] = True
        logic = []
        if line.strip().startswith("~"):
            logic.append(line.strip()[1:])
        logic += re.findall(r"\\{([^{}]*?):", line)          # conditions {cond: ...}
        logic += re.findall(r"^\\s*-\\s*([^:]+):\\s*$", line)   # multiline condition branches
        logic += re.findall(r"\\{(\\w+)\\}", line)              # printed variables {x}
        for expr in logic:
            expr = re.sub(r'"[^"]*"', " ", expr)
            for ident in INK_IDENT.findall(expr):
                if ident not in INK_KEYWORDS and not ident.isdigit():
                    used.add(ident)
        knot_words[current] += words_of(line)
    names = set(knots) | {s for v in stitches.values() for s in v} | labels
    for no, target, knot in diverts:
        if target in ("END", "DONE"):
            continue
        parts = target.split(".")
        ok = (parts[0] in knots and (len(parts) == 1 or parts[1] in stitches[parts[0]] or parts[1] in labels)) \\
            or (len(parts) == 1 and (target in stitches[knot] or target in labels))
        if not ok:
            msgs.append(f"{path}:{no}: divert to unknown target '{target}'")
    for v in sorted(used - declared - names - functions):
        msgs.append(f"{path}: '{v}' used in logic but never declared (VAR/CONST/temp) - typo or missing declaration?")
    for v in sorted(declared - used):
        msgs.append(f"{path}: variable '{v}' declared but never read or changed")
    targets = {t.split(".")[0] for _, t, _ in diverts}
    for k in knots[1:] if knots and "(top)" not in knot_has_exit else knots:
        if k not in targets and k not in functions:
            msgs.append(f"{path}: knot '{k}' is never diverted to (unreachable)")
    for k in knots:
        if k not in functions and not knot_has_exit[k]:
            msgs.append(f"{path}: knot '{k}' has no divert, END or DONE - story will run out of content there")
    if not re.search(r"->\\s*(END|DONE)\\b", text):
        msgs.append(f"{path}: no '-> END' or '-> DONE' anywhere")
    msgs.append(f"{path}: words per knot " + ", ".join(f"{k}={n}" for k, n in knot_words.items() if n) + f"; total {sum(knot_words.values())}")
    return msgs


def lint_yarn(path: str, text: str) -> list[str]:
    msgs = []
    blocks = re.split(r"^===\\s*$", text, flags=re.M)
    if blocks and blocks[-1].strip():
        msgs.append(f"{path}: last node is missing its '===' terminator")
    titles, jumps, declared, used, words = [], [], set(), set(), Counter()
    for block in blocks:
        if not block.strip():
            continue
        m = re.search(r"^title:\\s*(\\S+)", block, re.M)
        if not m:
            msgs.append(f"{path}: node without title: {block.strip()[:40]!r}")
            continue
        title = m.group(1)
        titles.append(title)
        body = block.split("---", 1)[1] if "---" in block else ""
        depth = 0
        for line in body.splitlines():
            s = line.strip()
            for j in re.findall(r"<<jump\\s+(\\w+)\\s*>>", s):
                jumps.append((title, j))
            for d in re.findall(r"<<declare\\s+\\$(\\w+)", s):
                declared.add(d)
            for v in re.findall(r"\\$(\\w+)", re.sub(r"<<declare\\s+\\$\\w+", "", s)):
                used.add(v)
            if re.match(r"<<if\\b", s):
                depth += 1
            if re.match(r"<<endif>>", s):
                depth -= 1
            if not s.startswith("<<"):
                words[title] += words_of(re.sub(r"^[\\w ]+:\\s", "", s.lstrip("-> ")))
        if depth != 0:
            msgs.append(f"{path}: node '{title}' has unbalanced <<if>>/<<endif>>")
    for t, n in Counter(titles).items():
        if n > 1:
            msgs.append(f"{path}: duplicate node title '{t}'")
    for src, j in jumps:
        if j not in titles:
            msgs.append(f"{path}: node '{src}' jumps to unknown node '{j}'")
    targets = {j for _, j in jumps}
    for t in titles[1:]:
        if t not in targets:
            msgs.append(f"{path}: node '{t}' is never jumped to (unreachable unless started from code)")
    for v in sorted(used - declared):
        msgs.append(f"{path}: \${v} used without <<declare>> (type is then inferred - declare it with a default)")
    for v in sorted(declared - used):
        msgs.append(f"{path}: \${v} declared but never used")
    msgs.append(f"{path}: words per node " + ", ".join(f"{k}={n}" for k, n in words.items()) + f"; total {sum(words.values())}")
    return msgs


def main() -> int:
    if len(sys.argv) < 2:
        print(__doc__)
        return 2
    problems = 0
    for path in sys.argv[1:]:
        text = open(path, encoding="utf-8").read()
        msgs = lint_ink(path, text) if path.endswith(".ink") else lint_yarn(path, text)
        for m in msgs:
            print(m)
            problems += "words per" not in m
    print(f"\\n{problems} issue(s)")
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())
` },
    ],
  },
];

export default skills;
