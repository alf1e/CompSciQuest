# Graph Report - docs  (2026-12-17)

## Corpus Check
- 72 files · ~315,848 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: (none) 1)

## Summary
- 1327 nodes · 2096 edges · 102 communities (97 shown, 5 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 97 edges (avg confidence: 0.82)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Assistance Ward
- Relay Tower
- Logical Operators
- NPCs and Conversation
- Design Principles
- The Market Lane
- Relay Deck
- The Boole Study
- Network Hardware
- Character Registrar
- The AI
- The House of Wisdom
- The Study
- World Design
- The Network Hub
- Grape Stall
- Legal and Ethical Considerations
- Program Construction
- NOT Operator
- Assistance Intake
- Narrative Principles
- Rogue Value
- Shared Rule Spine
- Lemonade Seller
- Bread Stall
- OR Operator
- XOR Operator
- Spec Topics Catalogue
- 1.1.1 Components
- The Signal Vault
- Areas Rooms and Items
- Validation Gates
- Authoring Format
- Developer Documentation Index
- 1.4 Algorithms
- Game Window
- Shady Office
- The Back Stairs
- The Servants' Hall
- Difficulty and Fairness
- Canonical Command Union
- Content Toolchain
- 1.2.1 Data Representation
- The Switch Gallery
- The Relay Hall
- Walkthrough Trace
- Player-facing Mode
- Conversation Screen
- The Mark Racks
- Bread Seller
- Lemonade Stall
- AND Operator
- Notation Press
- Ordered Path
- Area 1.1 Parked Design
- Quests Card
- Von Neumann Architecture
- Primary Storage
- The Archive Loft
- The Lexicon Dome
- Market Duck
- Markdown Affordances
- Content Bundle
- Condition Entailment
- Room First Writing
- Quiz Combat
- Puzzles and PDG
- Storage Schema
- 1.7.1 Operating Systems
- World Specification
- The Prompt Press
- Card Format
- 1.4.1 Algorithms Spec
- Unit 1 Assessment
- 1.3.1 Networks and Infrastructure
- The Counting Deck
- The Rule Machine
- Agent Config Sync
- Exits and Items
- Hints and Ladders
- Writer Skill
- 1.3.2 Cybersecurity
- Computer Components
- Operating Systems
- Title Screen
- Teachable Interaction
- CI and Pages Deploy
- Coverage Rules
- Testing Strategy
- 1.2.1 Data Types
- 1.2.3 Automated Systems
- Protecting Against Threats
- Relay Graphics Quiz
- Compilation Process
- Computer Architecture
- Area Completion Life Restore
- NameResolver and Tokenizer
- 1.2.2 Data and File Structures
- Unit 1 Assessment Weightings
- 1.6 Logical Operations
- Curriculum for Wales
- Save Load Flow

## God Nodes (most connected - your core abstractions)
1. `npc-the-ai` - 41 edges
2. `NPCs and conversation` - 29 edges
3. `room-network-hub (The Network Hub)` - 26 edges
4. `The Servants' Hall (room-servants-hall)` - 22 edges
5. `logical-operators topic` - 22 edges
6. `room-assistance-intake` - 22 edges
7. `The Relay Hall` - 21 edges
8. `quest-relay-tower` - 21 edges
9. `The Back Stairs (room-back-stairs)` - 19 edges
10. `npc-boole (the professor / George Boole persona)` - 19 edges

## Surprising Connections (you probably didn't know these)
- `room-1-4-concourse (The House of Wisdom)` --semantically_similar_to--> `room-1-4-concourse (The House of Wisdom)`  [INFERRED] [semantically similar]
  content/topics/1-4-algorithms.md → content/1-4-concourse/rooms.yaml
- `Teach to the guidance depth` --conceptually_related_to--> `Spec topics catalogue`  [INFERRED]
  content/teachable-interactions.md → content/spec-topics.yaml
- `Cross room concept links` --conceptually_related_to--> `Spec topics catalogue`  [INFERRED]
  content/pattern-log.md → content/spec-topics.yaml
- `P-e Oversight matters` --references--> `Spec topics catalogue`  [EXTRACTED]
  content/world-design.md → content/spec-topics.yaml
- `Growth rule (zones and routes)` --references--> `Spec topics catalogue`  [EXTRACTED]
  content/world-design.md → content/spec-topics.yaml

## Hyperedges (group relationships)
- **Player-facing prose quality rules** — content_narrative_principles_prime_directive, content_narrative_principles_register_and_voice, content_narrative_principles_readability_check, content_narrative_principles_tonal_modes, content_narrative_principles_harm_floor, content_narrative_principles_fourth_wall [EXTRACTED 1.00]
- **Covered spec topics with evidence** — content_spec_topics_switch_to_bit, content_spec_topics_data_types, content_spec_topics_number_conversion, content_spec_topics_character_representation, content_spec_topics_graphics_representation, content_spec_topics_sound_representation, content_spec_topics_data_storage_units, content_spec_topics_data_compression, content_spec_topics_programming_constructs, content_spec_topics_logical_operators [EXTRACTED 1.00]
- **Playability and fairness principles** — content_difficulty_and_fairness_ground_rules, content_difficulty_and_fairness_balance_challenge, content_difficulty_and_fairness_logical_fairness, content_difficulty_and_fairness_interface_difficulty, content_difficulty_and_fairness_hints_design, content_difficulty_and_fairness_reward_partial_progress, content_difficulty_and_fairness_combat_readable, content_difficulty_and_fairness_failure_informative [EXTRACTED 1.00]
- **House of Wisdom AI tour topics, node and room** — content_1_4_concourse_npcs_node_ai_1_4_concourse_tour, content_1_4_concourse_npcs_topic_ai_1_4_concourse_greeting, content_1_4_concourse_npcs_topic_ai_1_4_concourse_khwarizmi, content_1_4_concourse_npcs_topic_ai_1_4_concourse_archways, content_1_4_concourse_rooms_room_1_4_concourse, content_1_4_concourse_rooms_item_1_4_sealed_archways [EXTRACTED 1.00]
- **Network Hub Custodian dialogue and room fixtures** — content_network_hub_npcs_npc_custodian, content_network_hub_npcs_topic_custodian_hub, content_network_hub_npcs_topic_custodian_help, content_network_hub_rooms_room_network_hub, content_network_hub_rooms_item_change_form, content_network_hub_rooms_item_tenancy_agreement [EXTRACTED 1.00]
- **1.4 Rule Machine unbuilt zones and slop cousin arc** — content_topics_1_4_algorithms_npc_slop_cousin, content_topics_1_4_algorithms_zone_b_searching_and_sorting, content_topics_1_4_algorithms_zone_c_maintainable_programs, content_topics_1_4_algorithms_zone_d_validation_and_verification, content_1_4_concourse_rooms_item_1_4_sealed_archways [INFERRED 0.85]
- **Relay Tower hub-and-spoke room graph** — content_1_2_1_data_representation_rooms_room_relay_dock, content_1_2_1_data_representation_rooms_room_switch_gallery, content_1_2_1_data_representation_rooms_room_relay_hall, content_1_2_1_data_representation_rooms_room_counting_deck, content_1_2_1_data_representation_rooms_room_mark_racks, content_1_2_1_data_representation_rooms_room_signal_vault, content_1_2_1_data_representation_rooms_room_archive_loft [EXTRACTED 1.00]
- **Relay Tower puzzle item chain** — content_1_2_1_data_representation_rooms_item_clock_key, content_1_2_1_data_representation_rooms_item_type_legend, content_1_2_1_data_representation_rooms_item_tally_rod, content_1_2_1_data_representation_rooms_item_glyph_tile, content_1_2_1_data_representation_rooms_item_capacity_rule, content_1_2_1_data_representation_rooms_item_tone_wedge, content_1_2_1_data_representation_rooms_item_bale_cord [EXTRACTED 1.00]
- **Data representation topic quizzes** — content_1_2_1_data_representation_quizzes_quiz_relay_prologue, content_1_2_1_data_representation_quizzes_quiz_relay_types, content_1_2_1_data_representation_quizzes_quiz_relay_conversion, content_1_2_1_data_representation_quizzes_quiz_relay_characters, content_1_2_1_data_representation_quizzes_quiz_relay_graphics, content_1_2_1_data_representation_quizzes_quiz_relay_sound, content_1_2_1_data_representation_quizzes_quiz_relay_capacity, content_1_2_1_data_representation_quizzes_quiz_relay_compression [EXTRACTED 1.00]
- **Relay Tower teaching actors** — content_1_2_1_data_representation_npcs_npc_relay_engineer, content_1_2_1_data_representation_npcs_npc_bin_warden, content_1_2_1_data_representation_npcs_npc_carry_surveyor, content_1_2_1_data_representation_npcs_npc_character_registrar, content_1_2_1_data_representation_npcs_npc_mosaic_framer, content_1_2_1_data_representation_npcs_npc_wave_sampler, content_1_2_1_data_representation_npcs_npc_capacity_auditor, content_1_2_1_data_representation_npcs_npc_archive_packer, content_1_2_1_data_representation_npcs_npc_predecessor [EXTRACTED 1.00]
- **Relay Tower linear puzzle chain** — content_1_2_1_data_representation_puzzles_puzzle_bin_the_values, content_1_2_1_data_representation_puzzles_puzzle_tally_the_carries, content_1_2_1_data_representation_puzzles_puzzle_shift_the_tally, content_1_2_1_data_representation_puzzles_puzzle_verify_the_glyphs, content_1_2_1_data_representation_puzzles_puzzle_frame_the_mosaic, content_1_2_1_data_representation_puzzles_puzzle_sample_the_wave, content_1_2_1_data_representation_puzzles_puzzle_climb_the_ladder, content_1_2_1_data_representation_puzzles_puzzle_bale_the_archive [EXTRACTED 1.00]
- **Relay Tower hazards** — content_1_2_1_data_representation_hazards_hazard_relay_overheat, content_1_2_1_data_representation_hazards_hazard_carry_surge, content_1_2_1_data_representation_hazards_hazard_bit_rot, content_1_2_1_data_representation_hazards_hazard_relay_overheat_warning, content_1_2_1_data_representation_hazards_hazard_carry_surge_warning, content_1_2_1_data_representation_hazards_hazard_bit_rot_warning, content_1_2_1_data_representation_hazards_hazard_glyph_flake, content_1_2_1_data_representation_hazards_hazard_detention_bell [EXTRACTED 1.00]
- **Programming Construct Stall Tasks** — content_1_4_1_programming_constructs_rooms_concept_sequence, content_1_4_1_programming_constructs_rooms_concept_selection, content_1_4_1_programming_constructs_rooms_concept_iteration, content_1_4_1_programming_constructs_rooms_room_bread_stall, content_1_4_1_programming_constructs_rooms_room_lemonade_stall, content_1_4_1_programming_constructs_rooms_room_grape_stall [EXTRACTED 1.00]
- **Market Duck Demand and Walk Away Loop** — content_1_4_1_programming_constructs_npcs_npc_market_duck, content_1_4_1_programming_constructs_npcs_node_duck_demand, content_1_4_1_programming_constructs_npcs_topic_duck_demand_one, content_1_4_1_programming_constructs_npcs_topic_duck_demand_two, content_1_4_1_programming_constructs_npcs_topic_duck_demand_three, content_1_4_1_programming_constructs_npcs_topic_duck_frustration_final, content_1_4_1_programming_constructs_npcs_topic_duck_walk_away [EXTRACTED 1.00]
- **Rogue Value Lesson Ladder and Handover** — content_1_4_1_programming_constructs_npcs_npc_rogue_value, content_1_4_1_programming_constructs_npcs_topic_rogue_value_iteration, content_1_4_1_programming_constructs_npcs_topic_rogue_value_count, content_1_4_1_programming_constructs_npcs_topic_rogue_value_meaning, content_1_4_1_programming_constructs_npcs_topic_rogue_value_final_quiz, content_1_4_1_programming_constructs_npcs_topic_rogue_value_give_bunch [EXTRACTED 1.00]
- **Programming Constructs Puzzle Chain** — content_1_4_1_programming_constructs_puzzles_puzzle_bread_peg_order, content_1_4_1_programming_constructs_puzzles_puzzle_lemonade_variation, content_1_4_1_programming_constructs_puzzles_puzzle_grape_sample_count, content_1_4_1_programming_constructs_puzzles_puzzle_market_count_route, content_1_4_1_programming_constructs_puzzles_puzzle_rogue_handover [EXTRACTED 1.00]
- **Programming Constructs Hint Ladders** — content_1_4_1_programming_constructs_hints_hint_bread_peg_order, content_1_4_1_programming_constructs_hints_hint_lemonade_variation, content_1_4_1_programming_constructs_hints_hint_grape_sample_count, content_1_4_1_programming_constructs_hints_hint_market_count_route, content_1_4_1_programming_constructs_hints_hint_bread_early_quiz, content_1_4_1_programming_constructs_hints_hint_rogue_final_quiz, content_1_4_1_programming_constructs_hints_hint_rogue_handover [EXTRACTED 1.00]
- **Four-sigil notation gate and notation press** — content_1_6_logical_operators_rooms_item_sigil_dot, content_1_6_logical_operators_rooms_item_sigil_plus, content_1_6_logical_operators_rooms_item_sigil_negation, content_1_6_logical_operators_rooms_item_sigil_xor, content_1_6_logical_operators_rooms_item_notation_press, content_1_6_logical_operators_rooms_item_notation_ledger [EXTRACTED 1.00]
- **Boole confession topic ladder** — content_1_6_logical_operators_npcs_topic_boole_confession, content_1_6_logical_operators_npcs_topic_boole_prompt_defined, content_1_6_logical_operators_npcs_topic_boole_who_was_boole, content_1_6_logical_operators_npcs_topic_boole_what_now, content_1_6_logical_operators_npcs_node_boole_confession [EXTRACTED 1.00]
- **Four operator trials of the Boole household** — content_1_6_logical_operators_npcs_npc_and_operator, content_1_6_logical_operators_npcs_npc_or_operator, content_1_6_logical_operators_npcs_npc_xor_operator, content_1_6_logical_operators_npcs_npc_not_operator, content_1_6_logical_operators_rooms_item_truth_table [EXTRACTED 1.00]
- **Four operator trials paired with their operator quizzes** — content_1_6_logical_operators_puzzles_puzzle_and_trial, content_1_6_logical_operators_puzzles_puzzle_or_trial, content_1_6_logical_operators_puzzles_puzzle_not_trial, content_1_6_logical_operators_puzzles_puzzle_xor_trial, content_1_6_logical_operators_quizzes_quiz_and, content_1_6_logical_operators_quizzes_quiz_or, content_1_6_logical_operators_quizzes_quiz_not, content_1_6_logical_operators_quizzes_quiz_xor [EXTRACTED 1.00]
- **Five household record puzzles gating puzzle-press-system-prompt** — content_1_6_logical_operators_puzzles_puzzle_stamp_notation, content_1_6_logical_operators_puzzles_puzzle_testimony_table, content_1_6_logical_operators_puzzles_puzzle_pantry_row, content_1_6_logical_operators_puzzles_puzzle_operator_portraits, content_1_6_logical_operators_puzzles_puzzle_compound_rows, content_1_6_logical_operators_puzzles_puzzle_press_system_prompt [EXTRACTED 1.00]
- **Bounded, telegraphed household hazards with close counterplay** — content_1_6_logical_operators_hazards_hazard_boiler_overheat, content_1_6_logical_operators_hazards_hazard_pop_quiz, content_1_6_logical_operators_hazards_hazard_rubbish_chute, content_1_6_logical_operators_hazards_once_cap, content_1_6_logical_operators_hazards_telegraph_and_counterplay [EXTRACTED 1.00]
- **Assistance Ward pupil recovery records** — content_assistance_ward_npcs_npc_nia, content_assistance_ward_npcs_npc_mateo, content_assistance_ward_npcs_npc_priya, content_assistance_ward_npcs_npc_kofi, content_assistance_ward_npcs_topic_nia_observation, content_assistance_ward_npcs_topic_mateo_refresh, content_assistance_ward_npcs_topic_priya_choice_start, content_assistance_ward_npcs_node_kofi_desktop [INFERRED 0.85]
- **Assistance Ward completion requirements** — content_assistance_ward_quizzes_quiz_assistance_orientation, content_assistance_ward_puzzles_puzzle_calibrate_assistance, content_assistance_ward_rooms_item_assistance_recovery_board, content_assistance_ward_rooms_item_assistance_calibration_dial, content_assistance_ward_hints_hint_assistance_orientation [EXTRACTED 1.00]
- **Assistance Ward bench practice lesson flow** — content_assistance_ward_rooms_item_assistance_closet_cat, content_assistance_ward_rooms_item_assistance_striped_hat, content_assistance_ward_rooms_item_assistance_practice_key, content_assistance_ward_rooms_item_assistance_practice_cabinet, content_assistance_ward_rooms_item_assistance_practice_block, content_assistance_ward_npcs_topic_ai_ward_demonstration [EXTRACTED 1.00]
- **Content authoring contracts and coverage rules** — developer_hazards_hazards, developer_puzzles_puzzles, developer_combat_quiz_combat, developer_hints_hints, developer_coverage_rules_coverage_rules [INFERRED 0.85]
- **Shared rule spine primitives** — developer_shared_rules_condition, developer_shared_rules_trigger, developer_shared_rules_effect_and_effectapplier, developer_shared_rules_scheduler [EXTRACTED 1.00]
- **Save, validation, quarantine and restore pipeline** — developer_storage_schema_savedto_envelope, developer_storage_schema_validation_contract, developer_storage_schema_restore_time_derivation, developer_storage_schema_quarantine, developer_storage_schema_flow [EXTRACTED 1.00]
- **Core engine layer modules** — developer_architecture_gamestate, developer_architecture_world, developer_architecture_ruleengine, developer_architecture_eventbus, developer_architecture_scoretracker, developer_architecture_session [INFERRED 0.75]
- **Content validation gates** — developer_content_toolchain_gate_content_ids, developer_content_toolchain_gate_quiz_content, developer_content_toolchain_gate_puzzle_graph, developer_content_toolchain_gate_world_graph, developer_content_toolchain_gate_hint_content, developer_content_toolchain_gate_hazard_content, developer_content_toolchain_gate_npc_content, developer_content_toolchain_gate_score_content, developer_content_toolchain_gate_flag_graph, developer_content_toolchain_gate_quest_content [EXTRACTED 1.00]
- **NPC conversation runtime model** — developer_npcs_dialoguesystem, developer_npcs_actorstate, developer_npcs_topicmatch, developer_npcs_responsestrategy, developer_npcs_conversationtopic, developer_npcs_conversationnode, developer_npcs_npcstatedto [EXTRACTED 1.00]
- **Quest authoring and validation pipeline** — developer_quests_quests_yaml, developer_quests_quest_model, developer_quests_quest_content_gate, developer_quests_renderer, developer_quests_authoring_workflow [INFERRED 0.85]
- **Item verb resolution and refusal flow** — developer_application_and_ui_command_union, developer_application_and_ui_door_container_verbs, developer_application_and_ui_targeted_use_rows, developer_application_and_ui_protected_items, developer_application_and_ui_fixed_replies [INFERRED 0.85]
- **Boot, turn and event rendering pipeline** — developer_application_and_ui_boot, developer_application_and_ui_game_facade, developer_application_and_ui_event_rendering, developer_application_and_ui_format_event, developer_application_and_ui_effect_event_mapping [INFERRED 0.85]
- **Von Neumann CPU Architecture Components** — exam_specs_wjec_unit1_von_neumann_architecture, exam_specs_wjec_unit1_cpu, exam_specs_wjec_unit1_control_unit, exam_specs_wjec_unit1_alu, exam_specs_wjec_unit1_registers, exam_specs_wjec_unit1_cache_memory, exam_specs_wjec_unit1_system_buses, exam_specs_wjec_unit1_ram [EXTRACTED 1.00]
- **Cybersecurity Threats and Protection Methods** — exam_specs_wjec_unit1_cybersecurity_privacy, exam_specs_wjec_unit1_security_protection_methods, exam_specs_wjec_unit1_firewalls, exam_specs_wjec_unit1_encryption, exam_specs_wjec_unit1_mfa, exam_specs_wjec_unit1_secure_by_design, exam_specs_wjec_unit1_penetration_testing, exam_specs_wjec_unit1_network_forensics [EXTRACTED 1.00]
- **Systems Development Lifecycle Models** — exam_specs_wjec_unit1_systems_development_lifecycle, exam_specs_wjec_unit1_waterfall_model, exam_specs_wjec_unit1_agile_model, exam_specs_wjec_unit1_iterative_model, exam_specs_wjec_unit1_spiral_model [EXTRACTED 1.00]
- **Unit 1 Topic Sections 1.1 to 1.8** — exam_specs_gcse_unit_1_computer_science_section_1_1_computer_architecture, exam_specs_gcse_unit_1_computer_science_section_1_2_how_systems_are_structured_and_function, exam_specs_gcse_unit_1_computer_science_section_1_3_how_systems_communicate, exam_specs_gcse_unit_1_computer_science_section_1_4_algorithms, exam_specs_gcse_unit_1_computer_science_section_1_5_software, exam_specs_gcse_unit_1_computer_science_section_1_6_logical_operations, exam_specs_gcse_unit_1_computer_science_section_1_7_operating_systems, exam_specs_gcse_unit_1_computer_science_section_1_8_systems_development_lifecycle [EXTRACTED 1.00]
- **Storage Technology Family** — exam_specs_gcse_unit_1_computer_science_primary_storage_technologies, exam_specs_gcse_unit_1_computer_science_secondary_storage_media, exam_specs_gcse_unit_1_computer_science_cloud_storage [EXTRACTED 1.00]
- **Algorithms Topic Family** — exam_specs_gcse_unit_1_computer_science_algorithm_design_constructs, exam_specs_gcse_unit_1_computer_science_search_and_sort_algorithms, exam_specs_gcse_unit_1_computer_science_data_validation_and_verification [EXTRACTED 1.00]
- **Gameplay screen surface** — screenshots_arrival_bay_narrative_panel, screenshots_arrival_bay_status_hud, screenshots_arrival_bay_commands_panel, screenshots_arrival_bay_command_input [EXTRACTED 1.00]
- **CompSciQuest two-column game UI layout** — screenshots_conversation_nia_game_output_pane, screenshots_conversation_nia_conversation_panel, screenshots_conversation_nia_commands_panel, screenshots_conversation_nia_status_panel, screenshots_conversation_nia_input_bar [INFERRED 0.85]
- **Nia conversation and lyrics puzzle flow** — screenshots_conversation_nia_nia, screenshots_conversation_nia_conversation_panel, screenshots_conversation_nia_observe_record, screenshots_conversation_nia_input_bar [INFERRED 0.85]
- **Title Screen Entry Controls** — screenshots_title_screen_game_title_heading, screenshots_title_screen_continue_button, screenshots_title_screen_new_game_button [INFERRED 0.75]

## Communities (102 total, 5 thin omitted)

### Community 0 - "Assistance Ward"
Cohesion: 0.05
Nodes (72): hint-assistance-demonstration, hint-assistance-orientation, actorstate-ai-reluctant-guide, actorstate-kofi-cycling, actorstate-mateo-reading, actorstate-nia-observant, actorstate-priya-reasoning, actorstate-ready (+64 more)

### Community 1 - "Relay Tower"
Cohesion: 0.07
Nodes (57): hazard-bit-rot, hazard-bit-rot-warning, hazard-detention-bell, hazard-relay-overheat, hazard-relay-overheat-warning, hint-bale-archive, hint-climb-ladder, hint-quiz-relay-sound (+49 more)

### Community 2 - "Logical Operators"
Cohesion: 0.10
Nodes (48): hazard-boiler-overheat, hazard-pop-quiz, hazard-rubbish-chute, Telegraphed hazards with close counterplay, hint-and-trial ladder, hint-compound-rows ladder, hint-final-demonstration ladder, hint-not-trial ladder (+40 more)

### Community 3 - "NPCs and Conversation"
Cohesion: 0.05
Nodes (41): ConditionalText, ItemText, Losing a life and winning flow, Session, TextSelection, A1 Tone and identity, A2 Goal and payoff, A3 Relevance (+33 more)

### Community 4 - "Design Principles"
Cohesion: 0.06
Nodes (26): Bootstrap (src/main.ts), Clock, ContentBundle, ConversationPanel, Layer dependency rule, CompSciQuest architecture, EventBus, formatEvent (+18 more)

### Community 5 - "The Market Lane"
Cohesion: 0.11
Nodes (31): Hazard: Duck Demand Loop, Hint Ladder: Bread Early Quiz, Hint Ladder: Bread Peg Order, Hint Ladder: Grape Sample Count, Hint Ladder: Lemonade Variation, Hint Ladder: Market Count Route, Hint Ladder: Rogue Final Quiz, Hint Ladder: Rogue Handover (+23 more)

### Community 6 - "Relay Deck"
Cohesion: 0.18
Nodes (26): hazard-carry-surge, hazard-carry-surge-warning, hint-bin-values, hint-quiz-relay-conversion, hint-shift-the-tally, hint-tally-carries, actorstate-surveyor-ready, actorstate-warden-ready (+18 more)

### Community 7 - "The Boole Study"
Cohesion: 0.12
Nodes (23): actorstate-boole-caught, actorstate-boole-disguise, actorstate-boole-gone, actorstate-boole-unmasked, node-boole-confession, npc-boole (the professor / George Boole persona), topic-boole-coal-fire, topic-boole-confession (+15 more)

### Community 8 - "Network Hardware"
Cohesion: 0.09
Nodes (23): Border Gateway Protocol, Bridge, Bus Topology, Domain Name System, SMTP, POP3 and IMAP, Gateway, HTTP and HTTPS, Hub (+15 more)

### Community 9 - "Character Registrar"
Cohesion: 0.20
Nodes (22): hazard-glyph-flake, hint-frame-mosaic, hint-quiz-relay-graphics, hint-verify-glyphs, actorstate-framer-ready, actorstate-registrar-ready, npc-character-registrar, npc-mosaic-framer (+14 more)

### Community 10 - "The AI"
Cohesion: 0.15
Nodes (21): topic-ai-ward-calibration, topic-ai-ward-default, topic-ai-ward-intake, topic-ai-ward-records, actorstate-ai-cold, actorstate-ai-grudging, ai-ethics-and-implications, node-ai-respectable (+13 more)

### Community 11 - "The House of Wisdom"
Cohesion: 0.11
Nodes (20): node-ai-1-4-concourse-tour, topic-ai-1-4-concourse-archways, topic-ai-1-4-concourse-astrolabe, topic-ai-1-4-concourse-cipher, topic-ai-1-4-concourse-default, topic-ai-1-4-concourse-doors, topic-ai-1-4-concourse-greeting, topic-ai-1-4-concourse-khwarizmi (+12 more)

### Community 12 - "The Study"
Cohesion: 0.13
Nodes (19): topic-boole-ornament-box, Check Dial (compound rows), Check Plate, Lever A, Lever B, Notation Ledger, Ornament Box, Press Plate (FOUR SOCKETS) (+11 more)

### Community 13 - "World Design"
Cohesion: 0.16
Nodes (12): Validation guidance, Authority and rule IDs, Teacher's duck collection, The five forms, Growth rule (zones and routes), The hook test, Key-node spine (N2), Premise (N1) (+4 more)

### Community 14 - "The Network Hub"
Cohesion: 0.15
Nodes (18): actorstate-custodian-ready, npc-custodian, topic-ai-escape, topic-ai-hub-history, topic-ai-hub-spec, topic-custodian-change, topic-custodian-default, topic-custodian-delay (+10 more)

### Community 15 - "Grape Stall"
Cohesion: 0.15
Nodes (17): Grape Seller Ready State, Grape Seller, Grape Seller Count Three, Grape Seller Default, Grape Seller Duck Warning, Grape Seller Give Bunch Refusal, Grape Seller Relief, Grape Seller Sample One (+9 more)

### Community 16 - "Legal and Ethical Considerations"
Cohesion: 0.15
Nodes (17): Automated Systems Structure and Functions, Ethical, Social and Legal Implications of Automated Systems and AI, Opportunities for Embedding Curriculum for Wales, Glossary for Unit 1, Principles of Good Programming, Project Management Principles, SDLC Models, SDLC Phases (+9 more)

### Community 17 - "Program Construction"
Cohesion: 0.12
Nodes (17): Agile Model, Stages of Compilation, High-Level and Low-Level Languages, Intellectual Property Legal and Ethical Considerations, Iterative Model, Principles of Good Programming, Professional Considerations and Industry Standards, 1.5.3 Program Construction (+9 more)

### Community 18 - "NOT Operator"
Cohesion: 0.13
Nodes (16): actorstate-not-before, actorstate-not-recruited, actorstate-not-settled, npc-not-operator (NOT, the porter), topic-not-black-seal, topic-not-black-seal-after, topic-not-default, topic-not-door-closed (+8 more)

### Community 19 - "Assistance Intake"
Cohesion: 0.13
Nodes (16): hint-assistance-intake, topic-ai-ward-answers, topic-ai-ward-conversation, topic-ai-ward-failure, topic-ai-ward-hints, topic-ai-ward-save, q-ao-01, q-ao-03 (+8 more)

### Community 20 - "Narrative Principles"
Cohesion: 0.23
Nodes (3): Narrative principles, Tonal modes, Pattern log

### Community 21 - "Rogue Value"
Cohesion: 0.18
Nodes (15): Rogue Value Ready State, Rogue Value, Grape Seller Sample Complete, Rogue Value Count Lesson, Rogue Value Default, Rogue Value Final Quiz Start, Rogue Value Early Give Refusal (formalisation), Rogue Value Early Give Refusal (quiz) (+7 more)

### Community 22 - "Shared Rule Spine"
Cohesion: 0.24
Nodes (8): hazard-content gate, Hazard palette, Hazards, HazardSystem execution, Condition, Shared rule spine, Trigger, Counters and stuckness

### Community 23 - "Lemonade Seller"
Cohesion: 0.16
Nodes (14): Lemonade Seller Ready State, Crossed Demand Routine, T5 Free Text Topic Overlap Proof, Lemonade Seller, Grape Seller Crossed Duck Pass, Lemonade Seller Count Two, Lemonade Seller Default, Lemonade Seller Give Bunch Refusal (+6 more)

### Community 24 - "Bread Stall"
Cohesion: 0.19
Nodes (14): Bread Seller Sequence Pass, Sequence Programming Construct, Bread Duck Prints, Bread Oven, Cart Ticket, Delivery Cart, Dough Ticket, Dough Trough (+6 more)

### Community 25 - "OR Operator"
Cohesion: 0.15
Nodes (14): actorstate-or-before, actorstate-or-recruited, actorstate-or-settled, npc-or-operator (OR, the cook), topic-or-default, topic-or-quiz, topic-or-quiz-done, topic-or-settled (+6 more)

### Community 26 - "XOR Operator"
Cohesion: 0.15
Nodes (14): actorstate-xor-before, actorstate-xor-recruited, actorstate-xor-settled, npc-xor-operator (XOR, the housekeeper), topic-xor-default, topic-xor-no-dish, topic-xor-one-course, topic-xor-quiz (+6 more)

### Community 27 - "Spec Topics Catalogue"
Cohesion: 0.33
Nodes (14): Algorithms and pseudo-code, Character representation, Data compression, Data storage units, Data types, Graphics representation, Logical operators, Number conversion (+6 more)

### Community 28 - "1.1.1 Components"
Cohesion: 0.18
Nodes (14): Cloud Storage, CPU Performance Factors, Fetch-Decode-Execute Cycle, Legal, Ethical and Social Considerations in Computer Hardware, Historical Development of Computers and Materials, Input and Output Devices, Primary Storage Technologies, RAM and System Buses (+6 more)

### Community 29 - "The Signal Vault"
Cohesion: 0.22
Nodes (11): Relay capacity quiz, Relay sound quiz, Data storage units, Capacity ladder, Capacity rule, Sound bench, Sampling wedge, Capacity auditor (+3 more)

### Community 30 - "Areas Rooms and Items"
Cohesion: 0.19
Nodes (12): Agent acceptance (areas), Plan the area arc (N11), AreaDefinition, Areas, rooms and items, Confirmed patterns, Integration points, ItemDefinition (areas card), Ownership and worlds (+4 more)

### Community 31 - "Validation Gates"
Cohesion: 0.17
Nodes (12): Areas content gates, interactionShapeProblems(), Authoring-only gates, D5 — Validate before review or generation, hazard-content gate, hint-content gate, puzzle-graph gate, quest-content gate (+4 more)

### Community 32 - "Authoring Format"
Cohesion: 0.18
Nodes (11): Authoring format, D1 — YAML cards only, D3 — Runtime data shape, D4 — Authoring metadata is separate, content-ids gate, Lock-field checks, Prose scalars and markers, Review labels (+3 more)

### Community 33 - "Developer Documentation Index"
Cohesion: 0.19
Nodes (7): Devcontainer environment, Formatting and Markdown linting, Graphify and OpenCode integration, Scope of documentation audits, Choose where a doc lives, Documentation style guide, Developer documentation index

### Community 34 - "1.4 Algorithms"
Cohesion: 0.15
Nodes (13): 1.4.1 Algorithms, Binary Search, Bubble Sort, Flowcharts, Insertion Sort, Linear Search, Sequence, Selection and Iteration, Pseudocode (+5 more)

### Community 35 - "Game Window"
Cohesion: 0.18
Nodes (13): Audio and Auto-read controls, The Arrival Bay room introduction, Command text input with Enter button, Commands quick-action panel, CompSciQuest game window, Ducks collected counter, Exits list with padlock icons, Footer links (Licences, Source code) (+5 more)

### Community 36 - "Shady Office"
Cohesion: 0.24
Nodes (12): Duck Give Refusal, Grape Seller Bunch Ready, Rogue Value Accept Bunch Give, Gate 0 Implication Boundary, Market Cabinet, Taxidermy Duck, Vine Bunch, Wax Grapes (+4 more)

### Community 37 - "The Back Stairs"
Cohesion: 0.27
Nodes (12): topic-not-trial-clue, Back Door (bolted door), Boiler, Boiler Gauge, Brass Valve, NOT Frame, XOR Frame, NOT Portrait (+4 more)

### Community 38 - "The Servants' Hall"
Cohesion: 0.27
Nodes (12): Bell Board (ONE BELL RINGS NOTHING), AND Frame, OR Frame, Hand Bell, Left Bell Cord, AND Portrait, OR Portrait, Red Notice (EXAMINATION IN PROGRESS) (+4 more)

### Community 39 - "Difficulty and Fairness"
Cohesion: 0.21
Nodes (3): Acceptance test after failure or hint, Difficulty and fairness, Practical difficulty model for CompSciQuest

### Community 40 - "Canonical Command Union"
Cohesion: 0.18
Nodes (12): Canonical command union and verbs, Display names in generated lines, Door and container verbs, Fixed replies for item verbs, Game facade, Meta actions, Per-item verb aliases, Protected items (+4 more)

### Community 41 - "Content Toolchain"
Cohesion: 0.20
Nodes (12): adapt.ts and normaliseExit(), Content toolchain, Coverage-graph extraction, flag-graph gate, Generation, Interaction graph, Interaction graph condition and effect hubs, Content toolchain ownership (+4 more)

### Community 42 - "1.2.1 Data Representation"
Cohesion: 0.17
Nodes (12): Arithmetic Shift, Binary Addition, Standardised Character Sets, Data Compression, Data Storage Units, 1.2.1 Data Types, Representation, Storage and Compression, Digital Storage of Graphics, Lossless Compression (+4 more)

### Community 43 - "The Switch Gallery"
Cohesion: 0.25
Nodes (11): Relay prologue quiz, The Relay Tower, Interface plaque, Winding key, Operating lever, Paper tape, Training bit switch, Relay engineer (+3 more)

### Community 44 - "The Relay Hall"
Cohesion: 0.24
Nodes (11): Relay types quiz, Data types, Type bins, Coat pocket, Comic Sans cartridge, Compliance notice, QBIT duck, Type legend (+3 more)

### Community 45 - "Walkthrough Trace"
Cohesion: 0.31
Nodes (11): area-1-6-logical-operators (The Boole Study), area-1-4-1-programming-constructs (The Market Lane), Zone B The Boole Study, Gate conditions and their in-world satisfaction, House of Wisdom reachability proof, Lexicon Dome reachability proof, The Market Lane, Reachability tables (+3 more)

### Community 46 - "Player-facing Mode"
Cohesion: 0.27
Nodes (11): Conditional text contract, selectText(), Traced entry-state derivation, Player-facing flag grammar, Player-facing guard rule, Renderer output structure, Player-facing mode, quests content renderer (+3 more)

### Community 47 - "Conversation Screen"
Cohesion: 0.25
Nodes (10): Sound and Auto-read audio controls, Commands sidebar panel, Conversation panel (talking with Nia), Game transcript and output pane, Command input bar with Enter button, Game, Help and Saves navigation tabs, Nia (NPC conversation partner), OBSERVE record and lyrics sheet puzzle (+2 more)

### Community 48 - "The Mark Racks"
Cohesion: 0.31
Nodes (9): Relay characters quiz, Character representation, ASCII sheet, Glyph tile, Mosaic frame, Spare tile, Stamp pad, Character registrar (+1 more)

### Community 49 - "Bread Seller"
Cohesion: 0.20
Nodes (10): Bread Seller Ready State, Bread Seller, Bread Seller Count One, Bread Seller Default, Bread Seller Give Bunch Refusal, Bread Seller Peg Guidance, Bread Seller Early Quiz Start, Bread Seller Quiz Waiting (+2 more)

### Community 50 - "Lemonade Stall"
Cohesion: 0.24
Nodes (10): Duck Show Refusal, Lemonade Seller Sample Reaction, Lemon Crate, Lemonade Counter, Lemonade Duck Prints, Mint Bunch, Mint Jug, Plain Jug (+2 more)

### Community 51 - "AND Operator"
Cohesion: 0.20
Nodes (10): actorstate-and-before, actorstate-and-recruited, actorstate-and-settled, npc-and-operator (AND, the under-butler), topic-and-black-seal, topic-and-default, topic-and-quiz, topic-and-quiz-done (+2 more)

### Community 52 - "Notation Press"
Cohesion: 0.20
Nodes (10): topic-not-compound-quiz, Notation Press, Dot Sigil Case, Negation Sigil Case, Plus Sigil Case, XOR Sigil Case, Dot Sigil (AND mark), Negation Sigil (NOT mark) (+2 more)

### Community 53 - "Ordered Path"
Cohesion: 0.27
Nodes (10): AI ethics and implications, Tutorial mechanics, area-assistance-ward, area-entry-interface, area-network-hub, Assistance Ward checkpoint path, Boot chain, Ordered path from the world start to game-won (+2 more)

### Community 54 - "Area 1.1 Parked Design"
Cohesion: 0.36
Nodes (10): Area 1.1 Computer Architecture (parked), puzzle-audit-hardware, puzzle-decode-fde, puzzle-map-the-bus, puzzle-match-peripheral, puzzle-partition-memory, puzzle-route-the-buses, puzzle-sort-storage (+2 more)

### Community 55 - "Quests Card"
Cohesion: 0.27
Nodes (8): Quest authoring workflow, Quest card envelope, Group, chain and step fields, room and narrativePoint inheritance, Quest model, Quests card (quests.yaml), Root narrative fields, Boole Study worked example

### Community 56 - "Von Neumann Architecture"
Cohesion: 0.29
Nodes (10): Arithmetic and Logic Unit, Cache Memory, Clock Speed, Control Unit, Central Processing Unit, CPU Cores and Threading, Fetch-Decode-Execute Cycle, CPU Registers (+2 more)

### Community 57 - "Primary Storage"
Cohesion: 0.22
Nodes (10): Cloud Storage, Flash Memory, Magnetic Storage, Optical Storage, Primary Storage, Random Access Memory, Read-Only Memory, Secondary Storage (+2 more)

### Community 58 - "The Archive Loft"
Cohesion: 0.36
Nodes (7): Relay compression quiz, Data compression, Baling cord, Bale press, Rejected bales, Archive packer, The Archive Loft

### Community 59 - "The Lexicon Dome"
Cohesion: 0.22
Nodes (9): topic-ai-lexicon-default, topic-ai-lexicon-greeting, item-dark-sockets, item-follow-note, item-learned-link-note, item-neighbour-note, item-section-slate, item-token-note (+1 more)

### Community 60 - "Market Duck"
Cohesion: 0.39
Nodes (9): Market Duck Ready State, Duck Demand Conversation Node, Market Duck, Duck Default, Duck Demand One, Duck Demand Three, Duck Demand Two, Duck Final Frustration (+1 more)

### Community 61 - "Markdown Affordances"
Cohesion: 0.25
Nodes (9): Authored Markdown affordances (N10), Behavioural guarantees, Behavioural signatures, DOM layout, Effect to event mapping, Canonical event union and rendering, formatEvent(), Marked-based Markdown boundary (+1 more)

### Community 62 - "Content Bundle"
Cohesion: 0.33
Nodes (8): Boot, title screen and session start, Catalogue, Content bundle and registration, loadContent() and validateContent, Title screen overlay, Clue route trace, quest-content gate, Step refs slots

### Community 63 - "Condition Entailment"
Cohesion: 0.25
Nodes (9): ConditionContext, ConditionEntailment, ConditionValidation, VariantTextValidation, npc-content gate, literalKey and isExclusive in ConditionEntailment, npc-content gate (NPCs), T5 Topic overlap (+1 more)

### Community 64 - "Room First Writing"
Cohesion: 0.22
Nodes (7): D4 Authoring metadata, N5 Feedback for every act, D2 IDs and aliases, N8 Prose length, N4 Voice, D3 Runtime shape, Scenery

### Community 65 - "Quiz Combat"
Cohesion: 0.36
Nodes (5): Answer command forms, Quiz combat, quiz-content gate, Quiz flow, Quiz attempts record

### Community 66 - "Puzzles and PDG"
Cohesion: 0.33
Nodes (4): flag-graph gate, Puzzle completion detection, puzzle-graph gate, Puzzles

### Community 67 - "Storage Schema"
Cohesion: 0.39
Nodes (5): Storage and SaveManager API contracts, Save, autosave, boot, import, slot flow, GameStateDto persisted shape, SaveDto envelope and storage keys, Storage schema

### Community 68 - "1.7.1 Operating Systems"
Cohesion: 0.28
Nodes (9): Cybersecurity Protection, Laws and Privacy, Cybersecurity Threats, Operating System Functions, Operating System Security, Legal and Privacy Considerations, Spec section 1.3.2 Cybersecurity and personal privacy, Spec section 1.3 How systems communicate, Spec section 1.7.1 Operating systems, Spec section 1.7 Operating systems (+1 more)

### Community 69 - "World Specification"
Cohesion: 0.25
Nodes (8): Area 1.2 Concourse (The Lexicon Dome), Area 1.4 Concourse (The House of Wisdom), Area 1.6 Concourse quests (empty), Area 1.6 Concourse (The Garden Gate), room-1-6-concourse (The Garden Gate), Area entry-interface (The Arrival), world-wjec-gcse-computer-science-2025-spec, Area network-hub (The Network Hub)

### Community 70 - "The Prompt Press"
Cohesion: 0.29
Nodes (8): npc-the-ai (game-wide AI actor, referenced), topic-ai-final-demonstration, Boole System Prompt Sheet, Iron Plate (SYSTEM PROMPT: BOOLE, GEORGE), Press Handle, Press Ledger, Prompt Press Container, The Prompt Press (room-prompt-press)

### Community 71 - "Card Format"
Cohesion: 0.29
Nodes (8): Card format (rooms.yaml), Covered text and variants, Fixture lock fields, targetedPuts, targetedTakes, targetedUses, verbAliases, NPC card format (npcs.yaml)

### Community 72 - "1.4.1 Algorithms Spec"
Cohesion: 0.32
Nodes (8): Algorithm Design and Constructs, Records and Arrays, Data Validation and Verification, Learning Experiences, Search and Sort Algorithms, Spec section 1.2.2 Data and file structures, Spec section 1.2 How systems are structured and function, Spec section 1.4.1 Algorithms

### Community 73 - "Unit 1 Assessment"
Cohesion: 0.25
Nodes (8): Boolean Algebra and Historical Context, Logical Operators and Truth Tables, WJEC GCSE Computer Science Qualification Structure, Spec section 1.4 Algorithms, Spec section 1.6.1 Logical operators, Spec section 1.6 Logical operations, Spec section 1.8 Systems development lifecycle, Unit 1 Understanding Computer Science Assessment

### Community 74 - "1.3.1 Networks and Infrastructure"
Cohesion: 0.39
Nodes (8): Evolution of Communication Networks, Network Characteristics and Types, Network Connectivity Hardware, Network Protocols, Network Topologies, Packet Switching and TCP/IP Packets, Routing Cost Calculation, Spec section 1.3.1 Networks and infrastructure

### Community 75 - "The Counting Deck"
Cohesion: 0.43
Nodes (6): Relay conversion quiz, Carry lamp, Tally rod, Carry surveyor, Number conversion, The Counting Deck

### Community 76 - "The Rule Machine"
Cohesion: 0.52
Nodes (7): item-1-4-sealed-archways, Area 1.4 Algorithms — The Rule Machine, room-1-4-concourse (The House of Wisdom), npc-slop-cousin, Zone B — Searching and sorting, Zone C — Reliable, maintainable programs, Zone D — Validation and verification

### Community 77 - "Agent Config Sync"
Cohesion: 0.52
Nodes (7): Agent and config sync between OpenCode and Vibe, Canonical agent instructions (agents/<name>.md), Canonical shared config (opencode.json), Generated .opencode/agents/<name>.md, Skill frontmatter check, npm run sync:vibe, Generated .vibe/config.toml

### Community 78 - "Exits and Items"
Cohesion: 0.29
Nodes (7): Exit, RuleEngine, World, The duck collectible, Exits and items, N6 Fair gates, Locked-container portable items

### Community 79 - "Hints and Ladders"
Cohesion: 0.52
Nodes (3): Hint context resolution, hint-content gate, Hints

### Community 80 - "Writer Skill"
Cohesion: 0.38
Nodes (4): Contract document template, Ideation briefs, Writer skill and contract document pattern, Writer skill template

### Community 81 - "1.3.2 Cybersecurity"
Cohesion: 0.29
Nodes (7): Brute Force Attacks, 1.3.2 Cybersecurity and Personal Privacy, Data Interception and Theft, Denial of Service Attacks, Malware, Social Engineering, SQL Injection

### Community 82 - "Computer Components"
Cohesion: 0.33
Nodes (7): Computer Components, Connectivity Ports, Cooling Systems, Graphics Processing Unit, Motherboard, Network Interface Card, Power Supply Unit

### Community 83 - "Operating Systems"
Cohesion: 0.29
Nodes (7): Data Protection Laws and Regulations, Firewalls, 1.7 Operating Systems, Operating System Resource Management Functions, Operating System Security, Privacy and Ethics, Utility Software, Virtual Memory

### Community 84 - "Title Screen"
Cohesion: 0.33
Nodes (7): Plain Command Hints Text, Continue Button, CompSciQuest Heading, Classroom and Stolen Duck Collection Intro, New Game Button, Single Centred Card Layout, CompSciQuest Title Screen

### Community 86 - "CI and Pages Deploy"
Cohesion: 0.60
Nodes (3): CI and GitHub Pages deploy workflow, Gate order, Pages deployment staging (/dev and root)

### Community 89 - "1.2.1 Data Types"
Cohesion: 0.60
Nodes (6): Data Compression, Data Storage Units, Data Types and Number Systems, Digital Storage of Graphics, Digital Storage of Sound, Spec section 1.2.1 Data types, including representation, storage and compression

### Community 90 - "1.2.3 Automated Systems"
Cohesion: 0.33
Nodes (6): Actuators, 1.2.3 Automated Systems, Ethical, Social and Legal Implications of Automated Systems, Controllers and Processors, Human-Machine Interface, Sensors

### Community 91 - "Protecting Against Threats"
Cohesion: 0.33
Nodes (6): Encryption, Multifactor Authentication, Network Forensics, Penetration Testing, Secure by Design, Methods of Protecting Against Threats

### Community 92 - "Relay Graphics Quiz"
Cohesion: 0.60
Nodes (3): Relay graphics quiz, Graphics representation, Mosaic framer

### Community 93 - "Compilation Process"
Cohesion: 0.70
Nodes (5): Compilation Process, High-Level and Low-Level Languages, Program Translators, Programming Errors, Spec section 1.5.3 Program construction

### Community 94 - "Computer Architecture"
Cohesion: 0.40
Nodes (5): 1.1 Computer Architecture, Glossary for Unit 1, Hardware Legal, Ethical and Social Considerations, Historical Development of Computers, 1.1.2 Peripheral Devices

### Community 95 - "Area Completion Life Restore"
Cohesion: 0.67
Nodes (4): Area completion life restore, Per-puzzle scoring, ScoreTracker, Session win check

### Community 96 - "NameResolver and Tokenizer"
Cohesion: 0.50
Nodes (4): commandResolution, NameResolver, NameScoping, Tokenizer / Parser

### Community 97 - "1.2.2 Data and File Structures"
Cohesion: 0.67
Nodes (3): One- and Two-Dimensional Arrays, 1.2.2 Data and File Structures, Records

### Community 98 - "Unit 1 Assessment Weightings"
Cohesion: 0.67
Nodes (3): Unit 1 Assessment Objectives and Weightings, Qualification Structure, Unit 1 Assessment

### Community 99 - "1.6 Logical Operations"
Cohesion: 1.00
Nodes (3): Boolean Algebra, 1.6 Logical Operations, Truth Tables

## Knowledge Gaps
- **387 isolated node(s):** `Capacity auditor storage ladder example`, `The five forms`, `Algorithms and pseudo-code`, `room-cpu-lab`, `item-token-note` (+382 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 426 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `npc-the-ai` connect `The AI` to `Assistance Ward`, `The House of Wisdom`, `The Rule Machine`, `The Network Hub`, `Assistance Intake`, `The Lexicon Dome`?**
  _High betweenness centrality (0.010) - this node is a cross-community bridge._
- **What connects `Capacity auditor storage ladder example`, `The five forms`, `Algorithms and pseudo-code` to the rest of the system?**
  _387 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Assistance Ward` be split into smaller, more focused modules?**
  _Cohesion score 0.051929824561403506 - nodes in this community are weakly interconnected._
- **Why does `Areas, rooms and items` connect `Areas Rooms and Items` to `Room First Writing`, `Validation Gates`, `Exits and Items`, `Card Format`?**
  _High betweenness centrality (0.006) - this node is a cross-community bridge._
- **Should `Relay Tower` be split into smaller, more focused modules?**
  _Cohesion score 0.07393483709273183 - nodes in this community are weakly interconnected._
- **Why does `Card format (rooms.yaml)` connect `Card Format` to `Room First Writing`, `Authoring Format`, `Areas Rooms and Items`?**
  _High betweenness centrality (0.005) - this node is a cross-community bridge._
- **Should `Logical Operators` be split into smaller, more focused modules?**
  _Cohesion score 0.09954751131221719 - nodes in this community are weakly interconnected._