#include "BioController.h"
#include "../utils/Response.h"
#include "../repo/Repositories.h"
#include <string>

// Fallback in-memory data removed; now rely solely on repository.
// For empty database scenarios we can choose to seed externally.

// Lazy singleton repository instances (thread-safe init via function-static)
static std::shared_ptr<BioRepository> bioRepo() {
    static auto inst = makeBioRepository();
    return inst;
}
static std::shared_ptr<FavoriteRepository> favRepo() {
    static auto inst = makeFavoriteRepository();
    return inst;
}

void BioController::list(const drogon::HttpRequestPtr& req, std::function<void (const drogon::HttpResponsePtr &)> &&cb) {
    int page = 0, size = 20;
    if (auto p = req->getParameter("page"); !p.empty()) page = std::stoi(p);
    if (auto s = req->getParameter("size"); !s.empty()) size = std::stoi(s);
    int offset = page * size;
    auto rows = bioRepo()->list(offset, size);
    nlohmann::json items = nlohmann::json::array();
    for (auto &b : rows) { nlohmann::json j; to_json(j, b); items.push_back(j); }
    // total count: for simplicity assume pages until empty; can add COUNT(*) later.
    cb(okJson({{"items", items}, {"page", page}, {"size", size}, {"total", items.size()}}));
}

void BioController::detail(const drogon::HttpRequestPtr&, std::function<void (const drogon::HttpResponsePtr &)> &&cb, std::string id) {
    auto row = bioRepo()->getById(id);
    if (!row) return cb(errJson(4040, "bio not found", 404));
    nlohmann::json j; to_json(j, *row); cb(okJson(j));
}

void BioController::search(const drogon::HttpRequestPtr& req, std::function<void (const drogon::HttpResponsePtr &)> &&cb) {
    auto q = req->getParameter("q");
    auto rows = q.empty() ? bioRepo()->list(0, 50) : bioRepo()->search(q);
    nlohmann::json items = nlohmann::json::array();
    for (auto &b : rows) { nlohmann::json j; to_json(j, b); items.push_back(j); }
    cb(okJson({{"items", items}}));
}

void BioController::favorite(const drogon::HttpRequestPtr& req, std::function<void (const drogon::HttpResponsePtr &)> &&cb, std::string id) {
    auto userHeader = req->getHeader("X-User");
    if (userHeader.empty()) return cb(errJson(4001, "unauthorized", 401));
    long long userId = 0;
    try { userId = std::stoll(userHeader); } catch (...) { return cb(errJson(4002, "bad user id", 400)); }
    if (!bioRepo()->exists(id)) return cb(errJson(4040, "bio not found", 404));
    try {
        auto json = nlohmann::json::parse(req->getBody());
        bool fav = json.value("fav", true);
        favRepo()->setFavorite(userId, id, fav);
        cb(okJson({{"status","ok"}}));
    } catch (...) {
        cb(errJson(4000, "bad body"));
    }
}
