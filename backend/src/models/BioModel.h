#pragma once
#include <string>
#include <vector>
#include <optional>
#include <nlohmann/json.hpp>

struct BioModel {
    std::string id;
    std::string cnName;
    std::string enName;
    std::string taxonomy;
    std::string desc;
    std::string imgUrl;
    std::optional<std::string> audioUrl;
    std::vector<std::string> alias;
};

inline void to_json(nlohmann::json& j, const BioModel& b) {
    j = nlohmann::json{
        {"id", b.id},
        {"cnName", b.cnName},
        {"enName", b.enName},
        {"taxonomy", b.taxonomy},
        {"desc", b.desc},
        {"imgUrl", b.imgUrl},
        {"audioUrl", b.audioUrl.has_value() ? nlohmann::json(*b.audioUrl) : nlohmann::json(nullptr)},
        {"alias", b.alias}
    };
}
