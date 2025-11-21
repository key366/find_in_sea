#include "UserController.h"
#include "../utils/Response.h"
#include "../repo/Repositories.h"
#include <nlohmann/json.hpp>

void UserController::favorites(const drogon::HttpRequestPtr& req, std::function<void (const drogon::HttpResponsePtr &)> &&cb) {
    auto userHeader = req->getHeader("X-User");
    if (userHeader.empty()) return cb(errJson(4001, "unauthorized", 401));
    long long userId = 0; try { userId = std::stoll(userHeader); } catch (...) { return cb(errJson(4002, "bad user id", 400)); }
    auto ids = makeFavoriteRepository()->listFavorites(userId);
    nlohmann::json arr = nlohmann::json::array();
    for (auto &id : ids) arr.push_back(id);
    cb(okJson({{"items", arr}}));
}
