#include "AdminController.h"
#include "../utils/Response.h"
#include <nlohmann/json.hpp>
#include <unordered_map>

static std::unordered_map<std::string, std::string> s_audit; // bioId -> status("approved"/"rejected")

void AdminController::audit(const drogon::HttpRequestPtr& req, std::function<void (const drogon::HttpResponsePtr &)> &&cb, std::string id) {
    try {
        auto body = nlohmann::json::parse(req->getBody());
        bool pass = body.value("pass", true);
        std::string reason = body.value("reason", "");
        s_audit[id] = pass ? "approved" : "rejected";
        cb(okJson({{"bioId", id}, {"status", s_audit[id]}, {"reason", reason}}));
    } catch (...) {
        cb(errJson(4000, "bad body"));
    }
}
