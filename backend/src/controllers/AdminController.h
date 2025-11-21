#pragma once
#include <drogon/HttpController.h>

class AdminController : public drogon::HttpController<AdminController> {
public:
    METHOD_LIST_BEGIN
    ADD_METHOD_TO(AdminController::audit, "/api/admin/bio/{1}/audit", drogon::Post);
    METHOD_LIST_END

    void audit(const drogon::HttpRequestPtr& req, std::function<void (const drogon::HttpResponsePtr &)> &&callback, std::string id);
};