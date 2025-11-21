#pragma once
#include <drogon/HttpController.h>

class OfflineController : public drogon::HttpController<OfflineController> {
public:
    METHOD_LIST_BEGIN
    ADD_METHOD_TO(OfflineController::bundle, "/api/offline/bundle", drogon::Get);
    METHOD_LIST_END

    void bundle(const drogon::HttpRequestPtr& req, std::function<void (const drogon::HttpResponsePtr &)> &&callback);
};