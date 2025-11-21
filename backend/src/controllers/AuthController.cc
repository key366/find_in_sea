#include "AuthController.h"
#include "../utils/Response.h"
#include <nlohmann/json.hpp>

void AuthController::login(const drogon::HttpRequestPtr& req, std::function<void (const drogon::HttpResponsePtr &)> &&cb) {
    try {
        auto body = nlohmann::json::parse(req->getBody());
        auto account = body.value("account", "");
        auto password = body.value("password", "");
        if (account == "admin" && password == "admin") {
            cb(okJson({{"token","JWT_ADMIN"},{"expire",3600}}));
        } else if (account == "user" && password == "user") {
            cb(okJson({{"token","JWT_USER"},{"expire",3600}}));
        } else {
            cb(errJson(4001, "invalid credentials", 401));
        }
    } catch (...) { cb(errJson(4000, "bad body")); }
}

void AuthController::refresh(const drogon::HttpRequestPtr& req, std::function<void (const drogon::HttpResponsePtr &)> &&cb) {
    cb(okJson({{"token","JWT_REFRESHED"},{"expire",3600}}));
}
