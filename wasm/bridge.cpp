#include <algorithm>
#include <array>
#include <cctype>
#include <cstdint>
#include <cstdlib>
#include <cstring>
#include <string>
#include <vector>

#include <nlohmann/json.hpp>

#include "combat/BattleContext.h"
#include "constants/CardFacts.h"
#include "constants/Cards.h"
#include "constants/CharacterClasses.h"
#include "constants/Events.h"
#include "constants/MonsterEncounters.h"
#include "constants/MonsterIds.h"
#include "constants/MonsterIntents.h"
#include "constants/MonsterStatusEffects.h"
#include "constants/PlayerStatusEffects.h"
#include "constants/Potions.h"
#include "constants/RelicPotionFacts.h"
#include "constants/Relics.h"
#include "constants/Rooms.h"
#include "env/Env.h"
#include "game/Game.h"
#include "game/GameContext.h"
#include "game/Neow.h"
#include "sim/search/GameAction.h"

#ifdef __EMSCRIPTEN__
#include <emscripten/bind.h>
#endif

namespace {

using nlohmann::json;
using namespace sts;
using namespace sts::env;

const char *screenStateName(ScreenState s) {
    switch (s) {
        case ScreenState::EVENT_SCREEN: return "EVENT_SCREEN";
        case ScreenState::REWARDS: return "REWARDS";
        case ScreenState::BOSS_RELIC_REWARDS: return "BOSS_RELIC_REWARDS";
        case ScreenState::CARD_SELECT: return "CARD_SELECT";
        case ScreenState::MAP_SCREEN: return "MAP_SCREEN";
        case ScreenState::TREASURE_ROOM: return "TREASURE_ROOM";
        case ScreenState::REST_ROOM: return "REST_ROOM";
        case ScreenState::SHOP_ROOM: return "SHOP_ROOM";
        case ScreenState::BATTLE: return "BATTLE";
        default: return "INVALID";
    }
}

const char *cardSelectScreenTypeName(CardSelectScreenType t) {
    switch (t) {
        case CardSelectScreenType::TRANSFORM: return "TRANSFORM";
        case CardSelectScreenType::TRANSFORM_UPGRADE: return "TRANSFORM_UPGRADE";
        case CardSelectScreenType::UPGRADE: return "UPGRADE";
        case CardSelectScreenType::REMOVE: return "REMOVE";
        case CardSelectScreenType::DUPLICATE: return "DUPLICATE";
        case CardSelectScreenType::OBTAIN: return "OBTAIN";
        case CardSelectScreenType::BOTTLE: return "BOTTLE";
        case CardSelectScreenType::BONFIRE_SPIRITS: return "BONFIRE_SPIRITS";
        default: return "INVALID";
    }
}

const char *stanceName(Stance st) {
    switch (st) {
        case Stance::CALM: return "CALM";
        case Stance::WRATH: return "WRATH";
        case Stance::DIVINITY: return "DIVINITY";
        default: return "NEUTRAL";
    }
}

const char *orbName(Orb o) {
    switch (o) {
        case Orb::DARK: return "DARK";
        case Orb::FROST: return "FROST";
        case Orb::FUSION: return "PLASMA";
        case Orb::LIGHTNING: return "LIGHTNING";
        default: return "EMPTY";
    }
}

const char *restOptionName(int idx) {
    static constexpr const char *const names[7] = {
        "REST", "SMITH", "RECALL", "LIFT", "TOKE", "DIG", "PROCEED"
    };
    return (idx >= 0 && idx < 7) ? names[idx] : "UNKNOWN";
}

const char *chestSizeName(ChestSize sz) {
    switch (sz) {
        case ChestSize::SMALL: return "SMALL";
        case ChestSize::MEDIUM: return "MEDIUM";
        case ChestSize::LARGE: return "LARGE";
        default: return "INVALID";
    }
}

bool isMultiSelectTask(CardSelectTask t) {
    return t == CardSelectTask::EXHAUST_MANY || t == CardSelectTask::GAMBLE ||
           t == CardSelectTask::DISCARD || t == CardSelectTask::RETAIN ||
           t == CardSelectTask::SCRY || t == CardSelectTask::MEDITATE ||
           t == CardSelectTask::FORETHOUGHT_MANY;
}

std::uint64_t parseSeed(const std::string &seedStr) {
    if (seedStr.empty()) return 1ULL;
    bool allDigits = true;
    size_t start = (seedStr[0] == '-') ? 1 : 0;
    if (start == seedStr.size()) allDigits = false;
    for (size_t i = start; i < seedStr.size(); ++i) {
        if (!std::isdigit(static_cast<unsigned char>(seedStr[i]))) {
            allDigits = false;
            break;
        }
    }
    if (allDigits) {
        try {
            return static_cast<std::uint64_t>(std::stoll(seedStr));
        } catch (...) {
            return static_cast<std::uint64_t>(std::stoull(seedStr));
        }
    }
    return SeedHelper::getLong(seedStr);
}

json cardMetaJson(CardId id, bool upgraded) {
    const int idx = static_cast<int>(id);
    const int u = upgraded ? 1 : 0;
    return {
        {"id", idx},
        {"enumName", cardEnumStrings[idx]},
        {"name", cardNames[idx]},
        {"type", cardTypeStrings[static_cast<int>(cardTypes[idx])]},
        {"rarity", cardRarityStrings[static_cast<int>(cardRarities[idx])]},
        {"color", cardColorStrings[static_cast<int>(cardColors[idx])]},
        {"upgraded", upgraded},
        {"cost", getEnergyCost(id, upgraded)},
        {"xCost", isXCost(id)},
        {"target", cardTargetsEnemy(id, upgraded)},
        {"exhaust", doesCardExhaust(id, upgraded)},
        {"retain", doesCardSelfRetain(id, upgraded)},
        {"ethereal", isCardEthereal(id, upgraded)},
        {"innate", isCardInnate(id, upgraded)},
        {"baseDamage", cardBaseDamage[u][idx]},
        {"baseBlock", cardFacts[u][idx][3]},
        {"hits", cardFacts[u][idx][0]},
        {"aoe", cardFacts[u][idx][1] != 0},
    };
}

}  // namespace

class StsSession {
public:
    StsSession() = default;

    bool reset(const std::string &seedStr, int ascension, bool finalAct, int characterIdx) {
        if (characterIdx < 0 || characterIdx >= static_cast<int>(CharacterClass::INVALID)) {
            return false;
        }
        if (ascension < 0 || ascension > 20) {
            return false;
        }
        const std::uint64_t seed = parseSeed(seedStr);
        env_.record = true;
        env_.reset(seed, ascension, finalAct, static_cast<CharacterClass>(characterIdx));
        initialized_ = true;
        return true;
    }

    bool step(int action) {
        if (!initialized_) return false;
        return env_.step(action);
    }

    bool replay(const std::string &seedStr, int ascension, bool finalAct, int characterIdx,
                const std::string &actionsJson) {
        if (!reset(seedStr, ascension, finalAct, characterIdx)) return false;
        try {
            const auto arr = json::parse(actionsJson);
            if (!arr.is_array()) return false;
            for (const auto &item : arr) {
                if (!env_.step(item.get<int>())) return false;
            }
            return true;
        } catch (...) {
            return false;
        }
    }

    std::string getActionsJson() const {
        if (!initialized_) return "{}";
        json acts = json::array();
        for (const auto a : env_.episode.actions) acts.push_back(static_cast<int>(a));
        json out = {
            {"seed", std::to_string(static_cast<std::int64_t>(env_.episode.seed))},
            {"seedString", SeedHelper::getString(env_.episode.seed)},
            {"character", static_cast<int>(env_.episode.character)},
            {"ascension", env_.episode.ascension},
            {"finalAct", env_.episode.finalAct},
            {"actions", acts},
        };
        return out.dump();
    }

    std::string getStateJson() const {
        if (!initialized_) {
            return json{{"initialized", false}}.dump();
        }
        const auto &gc = env_.gc;
        const auto &bc = env_.bc;
        const bool battle = env_.inBattle;

        std::uint8_t valid[N_ACTIONS];
        env_.mask(valid);

        json validActions = json::array();
        for (int a = 0; a < N_ACTIONS; ++a) {
            if (valid[a]) validActions.push_back(a);
        }

        // Deck (apply Lesson Learned mid-combat upgrades visually, just like Env::observe)
        json deckJson = json::array();
        std::vector<bool> lessonUp(gc.deck.size(), false);
        if (battle) {
            for (const auto idx : bc.watcher.lessonUpgrades) {
                if (idx >= 0 && idx < gc.deck.size()) lessonUp[idx] = true;
            }
        }
        for (int i = 0; i < gc.deck.size(); ++i) {
            const auto &c = gc.deck.cards[i];
            const bool up = c.upgraded || lessonUp[i];
            json cj = cardMetaJson(c.id, up);
            cj["deckIndex"] = i;
            cj["misc"] = c.misc;
            cj["bottled"] = (gc.deck.bottleIdxs[0] == i || gc.deck.bottleIdxs[1] == i || gc.deck.bottleIdxs[2] == i);
            deckJson.push_back(cj);
        }

        // Relics
        json relicsJson = json::array();
        for (const auto &r : gc.relics.relics) {
            const int rid = static_cast<int>(r.id);
            relicsJson.push_back({
                {"id", rid},
                {"enumName", relicEnumNames[rid]},
                {"name", relicNames[rid]},
                {"tier", relicTierStrings[static_cast<int>(getRelicTier(r.id))]},
                {"counter", shownRelicCounter(r, battle, bc, gc)},
            });
        }

        // Potions
        json potionsJson = json::array();
        const int potCap = battle ? bc.potionCapacity : gc.potionCapacity;
        for (int s = 0; s < potCap; ++s) {
            const auto p = battle ? bc.potions[s] : gc.potions[s];
            const bool empty = (p == Potion::EMPTY_POTION_SLOT || p == Potion::INVALID);
            const int pid = static_cast<int>(p);
            json targets = json::array();
            bool canDrink = false;
            if (!empty) {
                for (int t = 0; t < 5; ++t) {
                    if (valid[ACT_POTION + 5 * s + t]) {
                        canDrink = true;
                        targets.push_back(t);
                    }
                }
            }
            potionsJson.push_back({
                {"slot", s},
                {"empty", empty},
                {"id", pid},
                {"name", empty ? "" : potionNames[pid]},
                {"needsTarget", !empty && potionRequiresTarget(p)},
                {"canDrink", canDrink},
                {"canDiscard", valid[ACT_DISCARD + s] != 0},
                {"drinkActionBase", ACT_POTION + 5 * s},
                {"discardActionId", ACT_DISCARD + s},
                {"validTargets", targets},
            });
        }

        // Map
        json mapNodes = json::array();
        if (gc.map) {
            for (int y = 0; y < 15; ++y) {
                for (int x = 0; x < 7; ++x) {
                    const auto &n = gc.map->getNode(x, y);
                    if (n.edgeCount == 0 && n.parentCount == 0) continue;
                    json edges = json::array();
                    for (int e = 0; e < n.edgeCount; ++e) edges.push_back(n.edges[e]);
                    mapNodes.push_back({
                        {"x", x},
                        {"y", y},
                        {"room", roomStrings[static_cast<int>(n.room)]},
                        {"symbol", std::string(1, getRoomSymbol(n.room))},
                        {"edges", edges},
                    });
                }
            }
        }

        // Choices & MultiSelect
        json choicesJson = json::array();
        json multiSelJson = {{"active", false}};

        if (battle && bc.inputState == InputState::CARD_SELECT) {
            const auto task = bc.cardSelectInfo.cardSelectTask;
            const bool isMulti = isMultiSelectTask(task);
            if (isMulti) {
                json pickedArr = json::array();
                for (const auto x : env_.multiSel) pickedArr.push_back(x);
                multiSelJson = {
                    {"active", true},
                    {"task", cardSelectTaskStrings[static_cast<int>(task)]},
                    {"pickCount", task == CardSelectTask::SCRY ? bc.cardSelectInfo.data0 : bc.cardSelectInfo.pickCount},
                    {"picked", pickedArr},
                    {"canConfirm", valid[ACT_CONFIRM] != 0},
                    {"confirmActionId", ACT_CONFIRM},
                };
            }
            auto pushCardChoice = [&](int i, CardId id, bool up, bool picked = false) {
                choicesJson.push_back({
                    {"index", i},
                    {"actionId", ACT_CHOOSE + i},
                    {"kind", "CARD"},
                    {"valid", valid[ACT_CHOOSE + i] != 0},
                    {"picked", picked},
                    {"card", cardMetaJson(id, up)},
                });
            };
            switch (task) {
                case CardSelectTask::CODEX:
                case CardSelectTask::DISCOVERY:
                case CardSelectTask::FOREIGN_INFLUENCE:
                    for (int i = 0; i < 3; ++i) pushCardChoice(i, bc.cardSelectInfo.cards[i], false);
                    if (valid[ACT_CHOOSE + 3]) {
                        choicesJson.push_back({{"index", 3}, {"actionId", ACT_CHOOSE + 3}, {"kind", "SKIP"}, {"valid", true}});
                    }
                    break;
                case CardSelectTask::EXHUME:
                    for (int i = 0; i < bc.cards.exhaustPile.size() && i < N_CHOICES; ++i)
                        pushCardChoice(i, bc.cards.exhaustPile[i].id, bc.cards.exhaustPile[i].upgraded);
                    break;
                case CardSelectTask::HEADBUTT:
                case CardSelectTask::HOLOGRAM:
                case CardSelectTask::LIQUID_MEMORIES_POTION:
                    for (int i = 0; i < bc.cards.discardPile.size() && i < N_CHOICES; ++i)
                        pushCardChoice(i, bc.cards.discardPile[i].id, bc.cards.discardPile[i].upgraded);
                    break;
                case CardSelectTask::SEEK:
                case CardSelectTask::SECRET_TECHNIQUE:
                case CardSelectTask::SECRET_WEAPON:
                case CardSelectTask::OMNISCIENCE: {
                    int order[CardManager::MAX_GROUP_SIZE];
                    const int n = (task == CardSelectTask::SEEK || task == CardSelectTask::OMNISCIENCE)
                                      ? bc.seekGridOrder(order)
                                      : bc.drawGridOrder(order);
                    for (int i = 0; i < n && i < N_CHOICES; ++i)
                        pushCardChoice(i, bc.cards.drawPile[order[i]].id, bc.cards.drawPile[order[i]].upgraded);
                    break;
                }
                case CardSelectTask::SCRY: {
                    const int sz = static_cast<int>(bc.cards.drawPile.size());
                    for (int i = 0; i < bc.cardSelectInfo.data0 && i < N_CHOICES; ++i) {
                        const bool picked = std::find(env_.multiSel.begin(), env_.multiSel.end(), i) != env_.multiSel.end();
                        const auto &c = bc.cards.drawPile[sz - 1 - i];
                        pushCardChoice(i, c.id, c.upgraded, picked);
                    }
                    break;
                }
                case CardSelectTask::MEDITATE:
                    for (int i = 0; i < bc.cards.discardPile.size() && i < N_CHOICES; ++i) {
                        const bool picked = std::find(env_.multiSel.begin(), env_.multiSel.end(), i) != env_.multiSel.end();
                        pushCardChoice(i, bc.cards.discardPile[i].id, bc.cards.discardPile[i].upgraded, picked);
                    }
                    break;
                case CardSelectTask::WISH: {
                    const CardId opts[3] = {CardId::BECOME_ALMIGHTY, CardId::FAME_AND_FORTUNE, CardId::LIVE_FOREVER};
                    for (int i = 0; i < 3; ++i) pushCardChoice(i, opts[i], bc.cardSelectInfo.data0 != 0);
                    break;
                }
                case CardSelectTask::STANCE_CHOICE:
                    choicesJson.push_back({{"index", 0}, {"actionId", ACT_CHOOSE + 0}, {"kind", "STANCE"}, {"stance", "WRATH"}, {"valid", valid[ACT_CHOOSE + 0] != 0}});
                    choicesJson.push_back({{"index", 1}, {"actionId", ACT_CHOOSE + 1}, {"kind", "STANCE"}, {"stance", "CALM"}, {"valid", valid[ACT_CHOOSE + 1] != 0}});
                    break;
                default:
                    for (int i = 0; i < bc.cards.cardsInHand; ++i) {
                        const bool picked = std::find(env_.multiSel.begin(), env_.multiSel.end(), i) != env_.multiSel.end();
                        pushCardChoice(i, bc.cards.hand[i].id, bc.cards.hand[i].upgraded, picked);
                    }
                    break;
            }
        } else if (!battle && gc.outcome == GameOutcome::UNDECIDED) {
            const auto &in = gc.info;
            switch (gc.screenState) {
                case ScreenState::EVENT_SCREEN:
                    if (gc.curEvent == Event::NEOW) {
                        for (int i = 0; i < 4; ++i) {
                            choicesJson.push_back({
                                {"index", i},
                                {"actionId", ACT_CHOOSE + i},
                                {"kind", "NEOW_OPTION"},
                                {"valid", valid[ACT_CHOOSE + i] != 0},
                                {"bonus", Neow::bonusStrings[static_cast<int>(in.neowRewards[i].r)]},
                                {"drawback", Neow::drawbackStrings[static_cast<int>(in.neowRewards[i].d)]},
                                {"bonusId", static_cast<int>(in.neowRewards[i].r)},
                                {"drawbackId", static_cast<int>(in.neowRewards[i].d)},
                            });
                        }
                    } else if (gc.curEvent == Event::MATCH_AND_KEEP) {
                        for (int i = 0; i < 12; ++i) {
                            const bool seen = env_.matchSeen[i] != CardId::INVALID;
                            const bool faceDown = i < in.toSelectCards.size() &&
                                                  in.toSelectCards[i].card.id != CardId::INVALID &&
                                                  in.toSelectCards[i].deckIdx != 0;
                            json item = {
                                {"index", i},
                                {"actionId", ACT_CHOOSE + i},
                                {"kind", "MATCH_CARD"},
                                {"valid", valid[ACT_CHOOSE + i] != 0},
                                {"faceDown", faceDown},
                                {"isFirstPick", i == env_.matchFirst},
                            };
                            if (seen) item["card"] = cardMetaJson(env_.matchSeen[i], false);
                            choicesJson.push_back(item);
                        }
                    } else {
                        for (int i = 0; i < 16; ++i) {
                            if (valid[ACT_CHOOSE + i]) {
                                choicesJson.push_back({
                                    {"index", i},
                                    {"actionId", ACT_CHOOSE + i},
                                    {"kind", "EVENT_OPTION"},
                                    {"valid", true},
                                });
                            }
                        }
                    }
                    break;
                case ScreenState::REWARDS: {
                    using RT = search::GameAction::RewardsActionType;
                    const auto &r = in.rewardsContainer;
                    const auto all = search::GameAction::getAllActionsInState(gc);
                    int goldSeen = 0;
                    for (int i = 0; i < static_cast<int>(all.size()) && i < N_CHOICES; ++i) {
                        const auto &ga = all[i];
                        json item = {{"index", i}, {"actionId", ACT_CHOOSE + i}, {"valid", valid[ACT_CHOOSE + i] != 0}};
                        switch (ga.getRewardsActionType()) {
                            case RT::GOLD:
                                item["kind"] = "GOLD";
                                item["gold"] = r.gold[goldSeen++];
                                break;
                            case RT::CARD:
                                if (ga.getIdx2() == 5) {
                                    item["kind"] = "SINGING_BOWL";
                                    item["rewardGroup"] = ga.getIdx1();
                                } else {
                                    const auto &cd = r.cardRewards[ga.getIdx1()][ga.getIdx2()];
                                    item["kind"] = "CARD";
                                    item["rewardGroup"] = ga.getIdx1();
                                    item["card"] = cardMetaJson(cd.id, cd.upgraded);
                                }
                                break;
                            case RT::RELIC: {
                                const int rid = static_cast<int>(r.relics[ga.getIdx1()]);
                                item["kind"] = "RELIC";
                                item["relic"] = {{"id", rid}, {"enumName", relicEnumNames[rid]}, {"name", relicNames[rid]}};
                                break;
                            }
                            case RT::POTION: {
                                const int pid = static_cast<int>(r.potions[ga.getIdx1()]);
                                item["kind"] = "POTION";
                                item["potion"] = {{"id", pid}, {"name", potionNames[pid]}};
                                break;
                            }
                            case RT::KEY:
                                item["kind"] = "KEY";
                                item["key"] = r.emeraldKey ? "EMERALD" : "SAPPHIRE";
                                break;
                            default:
                                item["kind"] = "SKIP";
                                break;
                        }
                        choicesJson.push_back(item);
                    }
                    break;
                }
                case ScreenState::SHOP_ROOM: {
                    const auto &sh = in.shop;
                    float discountScale = 1.0f;
                    if (gc.ascension >= 16) discountScale *= 1.1f;
                    if (gc.hasRelic(RelicId::THE_COURIER)) discountScale *= 0.80f;
                    if (gc.hasRelic(RelicId::MEMBERSHIP_CARD)) discountScale *= 0.50f;
                    for (int i = 0; i < 7; ++i) {
                        if (sh.cardPrice(i) != -1) {
                            bool onSale = false;
                            if (i < 5) {
                                const auto rarity = cardRarities[static_cast<int>(sh.cards[i].id)];
                                const float expected = static_cast<float>(cardRarityPrices[static_cast<int>(rarity)]) * discountScale;
                                if (sh.cardPrice(i) <= static_cast<int>(expected * 0.68f)) {
                                    onSale = true;
                                }
                            }
                            choicesJson.push_back({
                                {"index", i},
                                {"actionId", ACT_CHOOSE + i},
                                {"kind", "CARD"},
                                {"price", sh.cardPrice(i)},
                                {"onSale", onSale},
                                {"valid", valid[ACT_CHOOSE + i] != 0},
                                {"card", cardMetaJson(sh.cards[i].id, sh.cards[i].upgraded)},
                            });
                        }
                    }
                    for (int i = 0; i < 3; ++i) {
                        if (sh.relicPrice(i) != -1) {
                            const int rid = static_cast<int>(sh.relics[i]);
                            choicesJson.push_back({
                                {"index", 7 + i},
                                {"actionId", ACT_CHOOSE + 7 + i},
                                {"kind", "RELIC"},
                                {"price", sh.relicPrice(i)},
                                {"valid", valid[ACT_CHOOSE + 7 + i] != 0},
                                {"relic", {{"id", rid}, {"enumName", relicEnumNames[rid]}, {"name", relicNames[rid]}}},
                            });
                        }
                    }
                    for (int i = 0; i < 3; ++i) {
                        if (sh.potionPrice(i) != -1) {
                            const int pid = static_cast<int>(sh.potions[i]);
                            choicesJson.push_back({
                                {"index", 10 + i},
                                {"actionId", ACT_CHOOSE + 10 + i},
                                {"kind", "POTION"},
                                {"price", sh.potionPrice(i)},
                                {"valid", valid[ACT_CHOOSE + 10 + i] != 0},
                                {"potion", {{"id", pid}, {"name", potionNames[pid]}}},
                            });
                        }
                    }
                    if (sh.removeCost != -1) {
                        choicesJson.push_back({
                            {"index", 13},
                            {"actionId", ACT_CHOOSE + 13},
                            {"kind", "CARD_REMOVE"},
                            {"price", sh.removeCost},
                            {"valid", valid[ACT_CHOOSE + 13] != 0},
                        });
                    }
                    choicesJson.push_back({
                        {"index", 14},
                        {"actionId", ACT_CHOOSE + 14},
                        {"kind", "SKIP"},
                        {"valid", valid[ACT_CHOOSE + 14] != 0},
                    });
                    break;
                }
                case ScreenState::BOSS_RELIC_REWARDS:
                    for (int i = 0; i < 3; ++i) {
                        const int rid = static_cast<int>(in.bossRelics[i]);
                        choicesJson.push_back({
                            {"index", i},
                            {"actionId", ACT_CHOOSE + i},
                            {"kind", "RELIC"},
                            {"valid", valid[ACT_CHOOSE + i] != 0},
                            {"relic", {{"id", rid}, {"enumName", relicEnumNames[rid]}, {"name", relicNames[rid]}}},
                        });
                    }
                    choicesJson.push_back({{"index", 3}, {"actionId", ACT_CHOOSE + 3}, {"kind", "SKIP"}, {"valid", valid[ACT_CHOOSE + 3] != 0}});
                    break;
                case ScreenState::CARD_SELECT:
                    for (int i = 0; i < in.toSelectCards.size() && i < N_CHOICES; ++i) {
                        const auto &sc = in.toSelectCards[i];
                        json item = {
                            {"index", i},
                            {"actionId", ACT_CHOOSE + i},
                            {"kind", "CARD"},
                            {"deckIdx", sc.deckIdx},
                            {"valid", valid[ACT_CHOOSE + i] != 0},
                            {"card", cardMetaJson(sc.card.id, sc.card.upgraded)},
                        };
                        if (gc.info.selectScreenType == CardSelectScreenType::UPGRADE && !sc.card.upgraded) {
                            item["upgradedCard"] = cardMetaJson(sc.card.id, true);
                        }
                        choicesJson.push_back(item);
                    }
                    break;
                case ScreenState::MAP_SCREEN:
                    if (gc.curMapNodeY == 14) {
                        choicesJson.push_back({
                            {"index", 0},
                            {"actionId", ACT_CHOOSE + 0},
                            {"kind", "MAP_NODE"},
                            {"x", 0},
                            {"y", 15},
                            {"room", "BOSS"},
                            {"valid", valid[ACT_CHOOSE + 0] != 0},
                        });
                    } else {
                        const int y = gc.curMapNodeY + 1;
                        for (int x = 0; x < 7; ++x) {
                            if (valid[ACT_CHOOSE + x]) {
                                choicesJson.push_back({
                                    {"index", x},
                                    {"actionId", ACT_CHOOSE + x},
                                    {"kind", "MAP_NODE"},
                                    {"x", x},
                                    {"y", y},
                                    {"room", roomStrings[static_cast<int>(gc.map->getNode(x, y).room)]},
                                    {"valid", true},
                                });
                            }
                        }
                    }
                    break;
                case ScreenState::TREASURE_ROOM:
                    choicesJson.push_back({{"index", 0}, {"actionId", ACT_CHOOSE + 0}, {"kind", "OPEN_CHEST"}, {"chest", chestSizeName(in.chestSize)}, {"valid", valid[ACT_CHOOSE + 0] != 0}});
                    choicesJson.push_back({{"index", 1}, {"actionId", ACT_CHOOSE + 1}, {"kind", "SKIP"}, {"valid", valid[ACT_CHOOSE + 1] != 0}});
                    break;
                case ScreenState::REST_ROOM:
                    for (int i = 0; i < 7; ++i) {
                        if (valid[ACT_CHOOSE + i]) {
                            choicesJson.push_back({
                                {"index", i},
                                {"actionId", ACT_CHOOSE + i},
                                {"kind", "REST_OPTION"},
                                {"restOption", restOptionName(i)},
                                {"valid", true},
                            });
                        }
                    }
                    break;
                default:
                    break;
            }
        }

        // Extra screen metadata (event dynamic values, card select header, rest heal, etc.)
        json screenMeta = json::object();
        if (!battle && gc.screenState == ScreenState::CARD_SELECT) {
            screenMeta = {
                {"selectType", cardSelectScreenTypeName(gc.info.selectScreenType)},
                {"toSelectCount", gc.info.toSelectCount},
                {"haveSelectedCount", static_cast<int>(gc.info.haveSelectedCards.size())},
            };
        } else if (!battle && gc.screenState == ScreenState::REST_ROOM) {
            int restHeal = static_cast<int>(gc.maxHp * 0.3f);
            if (gc.hasRelic(RelicId::REGAL_PILLOW)) restHeal += 15;
            if (gc.hasRelic(RelicId::MARK_OF_THE_BLOOM)) restHeal = 0;
            screenMeta = {
                {"restHeal", restHeal},
                {"giryaCount", gc.hasRelic(RelicId::GIRYA) ? gc.relics.getRelicValue(RelicId::GIRYA) : 0},
            };
        } else if (!battle && gc.screenState == ScreenState::REWARDS) {
            const auto &r = gc.info.rewardsContainer;
            screenMeta = {
                {"hasSapphireKey", r.sapphireKey},
                {"hasEmeraldKey", r.emeraldKey},
                {"relicCount", r.relicCount},
            };
        } else if (!battle && gc.screenState == ScreenState::EVENT_SCREEN) {
            json falling = json::object();
            if (gc.curEvent == Event::FALLING) {
                if (gc.info.skillCardDeckIdx >= 0 && gc.info.skillCardDeckIdx < gc.deck.size()) {
                    const auto &c = gc.deck.cards[gc.info.skillCardDeckIdx];
                    falling["skill"] = cardMetaJson(c.id, c.upgraded);
                }
                if (gc.info.powerCardDeckIdx >= 0 && gc.info.powerCardDeckIdx < gc.deck.size()) {
                    const auto &c = gc.deck.cards[gc.info.powerCardDeckIdx];
                    falling["power"] = cardMetaJson(c.id, c.upgraded);
                }
                if (gc.info.attackCardDeckIdx >= 0 && gc.info.attackCardDeckIdx < gc.deck.size()) {
                    const auto &c = gc.deck.cards[gc.info.attackCardDeckIdx];
                    falling["attack"] = cardMetaJson(c.id, c.upgraded);
                }
            }
            json nloth = json::array();
            if (gc.curEvent == Event::NLOTH) {
                for (int ridx : {gc.info.relicIdx0, gc.info.relicIdx1}) {
                    if (ridx >= 0 && ridx < gc.relics.size()) {
                        const int rid = static_cast<int>(gc.relics.relics[ridx].id);
                        nloth.push_back({{"id", rid}, {"enumName", relicEnumNames[rid]}, {"name", relicNames[rid]}});
                    } else {
                        nloth.push_back(nullptr);
                    }
                }
            }
            json weMeet = json::object();
            if (gc.curEvent == Event::WE_MEET_AGAIN) {
                if (gc.info.potionIdx >= 0 && gc.info.potionIdx < gc.potionCapacity) {
                    const int pid = static_cast<int>(gc.potions[gc.info.potionIdx]);
                    weMeet["potion"] = {{"id", pid}, {"name", potionNames[pid]}};
                }
                if (gc.info.gold > 0) weMeet["gold"] = gc.info.gold;
                if (gc.info.cardIdx >= 0 && gc.info.cardIdx < gc.deck.size()) {
                    const auto &c = gc.deck.cards[gc.info.cardIdx];
                    weMeet["card"] = cardMetaJson(c.id, c.upgraded);
                }
            }
            screenMeta = {
                {"eventId", static_cast<int>(gc.curEvent)},
                {"phase", gc.info.phase},
                {"eventData", gc.info.eventData},
                {"hpAmounts", {gc.info.hpAmount0, gc.info.hpAmount1, gc.info.hpAmount2}},
                {"goldLoss", gc.info.goldLoss},
                {"upgradeOne", gc.info.upgradeOne},
                {"cleanUpIsRemoveCard", gc.info.cleanUpIsRemoveCard},
                {"mushroomHeal", gc.fractionMaxHp(0.25f)},
                {"noteCard", cardMetaJson(gc.noteForYourselfCard.id, gc.noteForYourselfCard.upgraded)},
                {"falling", falling},
                {"nloth", nloth},
                {"weMeet", weMeet},
                {"hasGoldenIdol", gc.hasRelic(RelicId::GOLDEN_IDOL)},
                {"hasBloodVial", gc.hasRelic(RelicId::BLOOD_VIAL)},
                {"hasRedMask", gc.hasRelic(RelicId::RED_MASK)},
            };
        }

        json out = {
            {"initialized", true},
            {"seed", std::to_string(static_cast<std::int64_t>(gc.seed))},
            {"seedString", SeedHelper::getString(gc.seed)},
            {"character", static_cast<int>(gc.cc)},
            {"characterName", characterClassEnumNames[static_cast<int>(gc.cc)]},
            {"ascension", gc.ascension},
            {"finalAct", gc.finalActAvailable},
            {"steps", env_.steps},
            {"done", env_.done()},
            {"won", env_.won()},
            {"lost", gc.outcome == GameOutcome::PLAYER_LOSS},
            {"hp", battle ? bc.player.curHp : gc.curHp},
            {"maxHp", battle ? bc.player.maxHp : gc.maxHp},
            {"gold", battle ? bc.player.gold : gc.gold},
            {"floor", gc.floorNum},
            {"act", gc.act},
            {"boss", monsterEncounterStrings[static_cast<int>(gc.boss)]},
            {"keys", {{"red", gc.redKey}, {"green", gc.greenKey}, {"blue", gc.blueKey}}},
            {"screen", battle ? "BATTLE" : screenStateName(gc.screenState)},
            {"inBattle", battle},
            {"curRoom", roomStrings[static_cast<int>(gc.curRoom)]},
            {"curEvent", (!battle && gc.screenState == ScreenState::EVENT_SCREEN) ? eventIdStrings[static_cast<int>(gc.curEvent)] : ""},
            {"screenMeta", screenMeta},
            {"map", {
                {"curX", gc.curMapNodeX},
                {"curY", gc.curMapNodeY},
                {"burningEliteX", gc.map ? gc.map->burningEliteX : -1},
                {"burningEliteY", gc.map ? gc.map->burningEliteY : -1},
                {"nodes", mapNodes},
            }},
            {"deck", deckJson},
            {"relics", relicsJson},
            {"potions", potionsJson},
            {"choices", choicesJson},
            {"multiSelect", multiSelJson},
            {"validActions", validActions},
        };

        if (battle) {
            const auto &p = bc.player;
            json pPowers = json::array();
            for (int i = 1; i <= static_cast<int>(PlayerStatus::THE_BOMB); ++i) {
                const auto st = static_cast<PlayerStatus>(i);
                if (!p.hasStatusRuntime(st)) continue;
                const bool flagOnly = st != PlayerStatus::ARTIFACT && st != PlayerStatus::DEXTERITY &&
                                      st != PlayerStatus::FOCUS && st != PlayerStatus::STRENGTH &&
                                      !p.statusMap.count(st);
                pPowers.push_back({
                    {"id", i},
                    {"name", playerStatusStrings[i]},
                    {"amount", flagOnly ? 1 : p.getStatusRuntime(st)},
                    {"flagOnly", flagOnly},
                });
            }

            json orbsJson = json::array();
            for (int o = 0; o < p.orbSlots; ++o) {
                orbsJson.push_back({
                    {"type", orbName(p.orbs[o])},
                    {"passive", p.orbPassive(o)},
                    {"evoke", p.orbEvoke(o)},
                });
            }

            json nightmaresJson = json::array();
            for (const auto &nm : bc.nightmares) {
                nightmaresJson.push_back({
                    {"card", cardMetaJson(nm.first.id, nm.first.upgraded)},
                    {"count", nm.second},
                });
            }

            const bool hasRunicDome = gc.hasRelic(RelicId::RUNIC_DOME);
            json monstersJson = json::array();
            for (int i = 0; i < bc.monsters.monsterCount; ++i) {
                const auto &m = bc.monsters.arr[i];
                json mp = json::array();
                for (int k = static_cast<int>(MonsterStatus::ARTIFACT); k <= static_cast<int>(MonsterStatus::STASIS); ++k) {
                    const auto st = static_cast<MonsterStatus>(k);
                    if (st == MonsterStatus::STRENGTH) {
                        if (m.strength != 0) mp.push_back({{"id", k}, {"name", enemyStatusStrings[k]}, {"amount", m.strength}});
                    } else if (m.hasStatusInternal(st)) {
                        mp.push_back({{"id", k}, {"name", enemyStatusStrings[k]}, {"amount", m.getStatusInternal(st)}});
                    }
                }
                const char *intentStr = "NONE";
                int intentDmg = 0;
                int intentHits = 0;
                if (!m.isDeadOrEscaped()) {
                    if (hasRunicDome) {
                        intentStr = "UNKNOWN";
                    } else {
                        const auto intent = getVisibleIntent(m, bc);
                        intentStr = intentStrings[static_cast<int>(intent)];
                        if (intent <= Intent::ATTACK_DEFEND) {
                            const auto dmg = m.getMoveBaseDamage(bc);
                            intentDmg = m.calculateDamageToPlayer(bc, dmg.damage);
                            intentHits = dmg.attackCount;
                        }
                    }
                }
                monstersJson.push_back({
                    {"slot", i},
                    {"id", static_cast<int>(m.id)},
                    {"enumName", monsterIdStrings[static_cast<int>(m.id)]},
                    {"hp", m.curHp},
                    {"maxHp", m.maxHp},
                    {"block", m.block},
                    {"gone", m.isDeadOrEscaped()},
                    {"halfDead", m.halfDead},
                    {"targetable", m.isTargetable()},
                    {"intent", intentStr},
                    {"intentDamage", intentDmg},
                    {"intentHits", intentHits},
                    {"powers", mp},
                });
            }

            json handJson = json::array();
            for (int h = 0; h < bc.cards.cardsInHand; ++h) {
                const auto &ci = bc.cards.hand[h];
                json cj = cardMetaJson(ci.id, ci.upgraded);
                cj["handIndex"] = h;
                cj["uniqueId"] = ci.uniqueId;
                cj["costForTurn"] = ci.costForTurn;
                cj["specialData"] = ci.specialData;
                cj["retain"] = ci.retain || ci.hasSelfRetain();
                cj["needsTarget"] = ci.requiresTarget();
                cj["picked"] = std::find(env_.multiSel.begin(), env_.multiSel.end(), h) != env_.multiSel.end();

                json validTargets = json::array();
                bool playable = false;
                for (int t = 0; t < 5; ++t) {
                    if (valid[ACT_PLAY + 5 * h + t]) {
                        playable = true;
                        validTargets.push_back(t);
                    }
                }
                cj["playable"] = playable;
                cj["playActionBase"] = ACT_PLAY + 5 * h;
                cj["validTargets"] = validTargets;

                // Dynamic damage & block previews
                const int baseDmg = getBaseDamage(ci.id, ci.upgraded);
                json dmgPreview = json::array();
                if (baseDmg > 0) {
                    for (int t = 0; t < bc.monsters.monsterCount; ++t) {
                        dmgPreview.push_back(bc.monsters.arr[t].isTargetable()
                                                 ? bc.calculateCardDamage(ci, t, baseDmg)
                                                 : baseDmg);
                    }
                }
                cj["previewDamage"] = dmgPreview;
                const int baseBlk = cardFacts[ci.upgraded ? 1 : 0][static_cast<int>(ci.id)][3];
                cj["previewBlock"] = baseBlk > 0 ? bc.calculateCardBlock(baseBlk) : 0;
                handJson.push_back(cj);
            }

            // Draw pile: show true top-to-bottom draw order with Frozen Eye, otherwise sorted so draw order is not leaked
            const bool hasFrozenEye = gc.hasRelic(RelicId::FROZEN_EYE);
            json drawJson = json::array();
            if (hasFrozenEye) {
                for (int di = static_cast<int>(bc.cards.drawPile.size()) - 1; di >= 0; --di) {
                    const auto &ci = bc.cards.drawPile[di];
                    drawJson.push_back(cardMetaJson(ci.id, ci.upgraded));
                }
            } else {
                std::vector<std::uint32_t> drawKeys;
                drawKeys.reserve(bc.cards.drawPile.size());
                for (const auto &ci : bc.cards.drawPile) {
                    drawKeys.push_back((static_cast<std::uint32_t>(ci.id) << 1) | (ci.upgraded ? 1U : 0U));
                }
                std::sort(drawKeys.begin(), drawKeys.end());
                for (const auto k : drawKeys) {
                    drawJson.push_back(cardMetaJson(static_cast<CardId>(k >> 1), (k & 1U) != 0));
                }
            }

            json discardJson = json::array();
            for (const auto &ci : bc.cards.discardPile) discardJson.push_back(cardMetaJson(ci.id, ci.upgraded));

            json exhaustJson = json::array();
            for (const auto &ci : bc.cards.exhaustPile) exhaustJson.push_back(cardMetaJson(ci.id, ci.upgraded));

            out["battle"] = {
                {"turn", bc.turn},
                {"encounter", monsterEncounterStrings[static_cast<int>(bc.encounter)]},
                {"inputState", bc.inputState == InputState::CARD_SELECT ? "CARD_SELECT" : "PLAYER_NORMAL"},
                {"selectTask", cardSelectTaskStrings[static_cast<int>(bc.cardSelectInfo.cardSelectTask)]},
                {"selectPickCount", bc.cardSelectInfo.pickCount},
                {"canEndTurn", valid[ACT_END_TURN] != 0},
                {"endTurnActionId", ACT_END_TURN},
                {"hideIntents", hasRunicDome},
                {"drawPileOrdered", hasFrozenEye},
                {"player", {
                    {"hp", p.curHp},
                    {"maxHp", p.maxHp},
                    {"block", p.block},
                    {"energy", p.energy},
                    {"energyPerTurn", static_cast<int>(p.energyPerTurn)},
                    {"stance", stanceName(p.stance)},
                    {"orbSlots", p.orbSlots},
                    {"orbs", orbsJson},
                    {"powers", pPowers},
                    {"classStats", {
                        {"storm", p.stormAmount},
                        {"heatsinks", p.heatsinkAmount},
                        {"machineLearning", p.machineLearningAmount},
                        {"selfRepair", p.selfRepairAmount},
                        {"lightningChanneled", p.lightningChanneledThisCombat},
                        {"frostChanneled", p.frostChanneledThisCombat},
                        {"mentalFortress", bc.watcher.mentalFortress},
                        {"rushdown", bc.watcher.rushdown},
                        {"retainAmount", p.retainCardsAmount},
                        {"nightmares", nightmaresJson},
                    }},
                }},
                {"monsters", monstersJson},
                {"hand", handJson},
                {"drawPile", drawJson},
                {"discardPile", discardJson},
                {"exhaustPile", exhaustJson},
            };
        }

        return out.dump();
    }

    std::string getCatalogJson() const {
        json cards = json::array();
        for (int i = 1; i <= static_cast<int>(CardId::ZAP); ++i) {
            const auto id = static_cast<CardId>(i);
            cards.push_back({
                {"id", i},
                {"enumName", cardEnumStrings[i]},
                {"name", cardNames[i]},
                {"type", cardTypeStrings[static_cast<int>(cardTypes[i])]},
                {"rarity", cardRarityStrings[static_cast<int>(cardRarities[i])]},
                {"color", cardColorStrings[static_cast<int>(cardColors[i])]},
                {"cost", {getEnergyCost(id, false), getEnergyCost(id, true)}},
                {"baseDamage", {cardBaseDamage[0][i], cardBaseDamage[1][i]}},
                {"baseBlock", {cardFacts[0][i][3], cardFacts[1][i][3]}},
            });
        }
        json relics = json::array();
        for (int i = 0; i < static_cast<int>(RelicId::INVALID); ++i) {
            relics.push_back({
                {"id", i},
                {"enumName", relicEnumNames[i]},
                {"name", relicNames[i]},
                {"tier", relicTierStrings[static_cast<int>(relicTiers[i])]},
            });
        }
        json potions = json::array();
        for (int i = 2; i <= static_cast<int>(Potion::WEAK_POTION); ++i) {
            potions.push_back({
                {"id", i},
                {"name", potionNames[i]},
                {"needsTarget", potionRequiresTarget(static_cast<Potion>(i))},
            });
        }
        return json{{"cards", cards}, {"relics", relics}, {"potions", potions}}.dump();
    }

private:
    sts::env::Env env_;
    bool initialized_ = false;
};

#ifdef __EMSCRIPTEN__
EMSCRIPTEN_BINDINGS(sts_wasm) {
    emscripten::class_<StsSession>("StsSession")
        .constructor<>()
        .function("reset", &StsSession::reset)
        .function("step", &StsSession::step)
        .function("replay", &StsSession::replay)
        .function("getStateJson", &StsSession::getStateJson)
        .function("getActionsJson", &StsSession::getActionsJson)
        .function("getCatalogJson", &StsSession::getCatalogJson);
}
#endif

#ifdef STS_BRIDGE_NATIVE_TEST
#include <iostream>
int main() {
    StsSession sess;
    const char *chars[4] = {"IRONCLAD", "SILENT", "DEFECT", "WATCHER"};
    for (int c = 0; c < 4; ++c) {
        if (!sess.reset("42", 0, true, c)) {
            std::cerr << "reset failed for " << chars[c] << "\n";
            return 1;
        }
        int steps = 0;
        bool sawBattle = false;
        bool playedCard = false;
        while (steps < 80) {
            auto st = nlohmann::json::parse(sess.getStateJson());
            if (st["done"].get<bool>()) break;
            if (st["inBattle"].get<bool>()) sawBattle = true;
            const auto &va = st["validActions"];
            if (va.empty()) break;
            int act = va[0].get<int>();
            if (st["inBattle"].get<bool>() && act < 50) playedCard = true;
            if (!sess.step(act)) {
                std::cerr << "step failed for " << chars[c] << "\n";
                return 1;
            }
            ++steps;
        }
        auto finalState = nlohmann::json::parse(sess.getStateJson());
        auto saved = nlohmann::json::parse(sess.getActionsJson());

        // Determinism replay check
        StsSession replaySess;
        if (!replaySess.replay(saved["seed"].get<std::string>(), saved["ascension"].get<int>(),
                               saved["finalAct"].get<bool>(), saved["character"].get<int>(),
                               saved["actions"].dump())) {
            std::cerr << "replay failed for " << chars[c] << "\n";
            return 1;
        }
        if (replaySess.getStateJson() != sess.getStateJson()) {
            std::cerr << "replay state mismatch for " << chars[c] << "\n";
            return 1;
        }
        std::cout << "[" << chars[c] << "] OK: steps=" << steps
                  << " floor=" << finalState["floor"]
                  << " hp=" << finalState["hp"] << "/" << finalState["maxHp"]
                  << " screen=" << finalState["screen"]
                  << " sawBattle=" << sawBattle
                  << " playedCard=" << playedCard
                  << " replayMatch=true\n";
    }
    auto cat = nlohmann::json::parse(sess.getCatalogJson());
    std::cout << "Catalog: cards=" << cat["cards"].size()
              << " relics=" << cat["relics"].size()
              << " potions=" << cat["potions"].size() << "\n";
    return 0;
}
#endif
