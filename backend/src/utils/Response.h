#pragma once
#include <drogon/HttpResponse.h>
#include <nlohmann/json.hpp>

// Helper to return JSON using body string to avoid jsoncpp dependency mismatch
inline drogon::HttpResponsePtr okJson(const nlohmann::json& j) {
    auto resp = drogon::HttpResponse::newHttpResponse();
    resp->setStatusCode(drogon::k200OK);
    resp->setContentTypeCode(drogon::CT_APPLICATION_JSON);
    resp->setBody(j.dump());
    return resp;
}

inline drogon::HttpResponsePtr errJson(int code, const std::string& message, int http = 400) {
    nlohmann::json j{{"error", {{"code", code}, {"message", message}}}};
    auto resp = drogon::HttpResponse::newHttpResponse();
    resp->setStatusCode(static_cast<drogon::HttpStatusCode>(http));
    resp->setContentTypeCode(drogon::CT_APPLICATION_JSON);
    resp->setBody(j.dump());
    return resp;
}
