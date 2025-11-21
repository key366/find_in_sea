#pragma once
#include <drogon/HttpController.h>
#include <nlohmann/json.hpp>
#include "../models/BioModel.h"

class BioController : public drogon::HttpController<BioController> {
public:
    METHOD_LIST_BEGIN
    // 为避免 /api/bio/search 被 /api/bio/{1} 模式抢占，先注册更具体的路径
    ADD_METHOD_TO(BioController::search, "/api/bio/search", drogon::Get);
    ADD_METHOD_TO(BioController::list, "/api/bio", drogon::Get);
    ADD_METHOD_TO(BioController::favorite, "/api/bio/{1}/favorite", drogon::Post);
    ADD_METHOD_TO(BioController::detail, "/api/bio/{1}", drogon::Get);
    METHOD_LIST_END

    void list(const drogon::HttpRequestPtr& req, std::function<void (const drogon::HttpResponsePtr &)> &&callback);
    void detail(const drogon::HttpRequestPtr& req, std::function<void (const drogon::HttpResponsePtr &)> &&callback, std::string id);
    void search(const drogon::HttpRequestPtr& req, std::function<void (const drogon::HttpResponsePtr &)> &&callback);
    void favorite(const drogon::HttpRequestPtr& req, std::function<void (const drogon::HttpResponsePtr &)> &&callback, std::string id);
};
